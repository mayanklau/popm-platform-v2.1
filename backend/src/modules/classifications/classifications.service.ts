import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DataClassification } from './entities/classification.entity';

const PII_PATTERNS = [
  { name: 'email', pattern: /[\w.-]+@[\w.-]+\.\w+/g, category: 'contact' },
  { name: 'phone', pattern: /\+?\d{1,3}[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g, category: 'contact' },
  { name: 'ssn', pattern: /\d{3}-\d{2}-\d{4}/g, category: 'government_id' },
  { name: 'credit_card', pattern: /\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}/g, category: 'financial' },
  { name: 'ip_address', pattern: /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/g, category: 'technical' },
  { name: 'passport', pattern: /[A-Z]{1,2}\d{6,9}/g, category: 'government_id' },
  { name: 'date_of_birth', pattern: /\d{4}[-/]\d{2}[-/]\d{2}/g, category: 'personal' },
  { name: 'iban', pattern: /[A-Z]{2}\d{2}[A-Z0-9]{4,30}/g, category: 'financial' },
];

@Injectable()
export class ClassificationsService {
  private readonly logger = new Logger(ClassificationsService.name);

  constructor(@InjectRepository(DataClassification) private readonly repo: Repository<DataClassification>) {}

  async classifyData(assetId: string, organizationId: string, sampleData?: string) {
    const findings = [];
    if (sampleData) {
      for (const pattern of PII_PATTERNS) {
        const matches = sampleData.match(pattern.pattern);
        if (matches) findings.push({ type: pattern.name, count: matches.length, category: pattern.category, confidence: 0.85 });
      }
    }
    
    const level = findings.length > 5 ? 'restricted' : findings.length > 2 ? 'confidential' : findings.length > 0 ? 'internal' : 'public';
    
    const classification = this.repo.create({
      assetId, organizationId, dataSource: 'scan', level, piiFindings: findings,
      piiCount: findings.reduce((sum, f) => sum + f.count, 0),
      confidenceScore: findings.length > 0 ? 0.85 : 0.95,
      method: 'hybrid', status: 'completed',
      dataCategories: [...new Set(findings.map(f => f.category))],
    });
    return this.repo.save(classification);
  }

  async findAll(orgId: string, page = 1, limit = 20) {
    const [data, total] = await this.repo.findAndCount({
      where: { organizationId: orgId }, skip: (page - 1) * limit, take: limit, order: { createdAt: 'DESC' },
    });
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string) {
    const item = await this.repo.findOne({ where: { id } });
    if (!item) throw new NotFoundException(`Classification ${id} not found`);
    return item;
  }

  async getStats(orgId: string) {
    const total = await this.repo.count({ where: { organizationId: orgId } });
    const byLevel = await this.repo.createQueryBuilder('c')
      .select('c.level, COUNT(*) as count').where('c.organizationId = :orgId', { orgId })
      .groupBy('c.level').getRawMany();
    return { total, byLevel };
  }
}
