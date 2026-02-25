import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ThreatModel } from './entities/threat.entity';
import { ThreatLibraryItem } from './entities/threat-library.entity';

const STRIDE_CATEGORIES = ['Spoofing', 'Tampering', 'Repudiation', 'Information Disclosure', 'Denial of Service', 'Elevation of Privilege'];
const LINDDUN_CATEGORIES = ['Linkability', 'Identifiability', 'Non-repudiation', 'Detectability', 'Disclosure', 'Unawareness', 'Non-compliance'];

@Injectable()
export class ThreatsService {
  private readonly logger = new Logger(ThreatsService.name);

  constructor(
    @InjectRepository(ThreatModel) private readonly modelRepo: Repository<ThreatModel>,
    @InjectRepository(ThreatLibraryItem) private readonly libraryRepo: Repository<ThreatLibraryItem>,
  ) {}

  async createModel(data: Partial<ThreatModel>) {
    const model = this.modelRepo.create(data);
    return this.modelRepo.save(model);
  }

  async findAllModels(orgId: string, page = 1, limit = 20) {
    const [data, total] = await this.modelRepo.findAndCount({
      where: { organizationId: orgId }, skip: (page - 1) * limit, take: limit, order: { createdAt: 'DESC' },
    });
    return { data, total, page, limit };
  }

  async findModelById(id: string) {
    const model = await this.modelRepo.findOne({ where: { id } });
    if (!model) throw new NotFoundException(`Threat model ${id} not found`);
    return model;
  }

  async updateModel(id: string, data: Partial<ThreatModel>) {
    await this.findModelById(id);
    await this.modelRepo.update(id, data);
    return this.findModelById(id);
  }

  async generateThreats(modelId: string, framework: string) {
    const model = await this.findModelById(modelId);
    const categories = framework === 'LINDDUN' ? LINDDUN_CATEGORIES : STRIDE_CATEGORIES;
    const threats = categories.map((cat, i) => ({
      id: `threat-${Date.now()}-${i}`,
      category: cat,
      name: `${cat} threat for ${model.name}`,
      severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
      likelihood: Math.floor(Math.random() * 5) + 1,
      impact: Math.floor(Math.random() * 5) + 1,
      status: 'identified',
      mitigations: [],
    }));
    model.threats = threats;
    model.threatCount = threats.length;
    model.framework = framework;
    return this.modelRepo.save(model);
  }

  async getLibrary(framework?: string) {
    const where = framework ? { framework } : {};
    return this.libraryRepo.find({ where });
  }

  async getStats(orgId: string) {
    const total = await this.modelRepo.count({ where: { organizationId: orgId } });
    const byFramework = await this.modelRepo.createQueryBuilder('t').select('t.framework, COUNT(*) as count')
      .where('t.organizationId = :orgId', { orgId }).groupBy('t.framework').getRawMany();
    return { total, byFramework };
  }
}
