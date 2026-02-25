import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RiskAssessment } from './entities/risk.entity';

@Injectable()
export class RisksService {
  private readonly logger = new Logger(RisksService.name);

  constructor(@InjectRepository(RiskAssessment) private readonly repo: Repository<RiskAssessment>) {}

  async create(data: Partial<RiskAssessment>) {
    const riskLevel = this.calculateRiskLevel(data.likelihoodScore || 0, data.impactScore || 0);
    const assessment = this.repo.create({ ...data, riskLevel, inherentRiskScore: (data.likelihoodScore || 0) * (data.impactScore || 0) });
    return this.repo.save(assessment);
  }

  async findAll(orgId: string, filters: any = {}) {
    const { page = 1, limit = 20, status, assessmentType } = filters;
    const qb = this.repo.createQueryBuilder('r').where('r.organizationId = :orgId', { orgId });
    if (status) qb.andWhere('r.status = :status', { status });
    if (assessmentType) qb.andWhere('r.assessmentType = :type', { type: assessmentType });
    const [data, total] = await qb.skip((page - 1) * limit).take(limit).orderBy('r.createdAt', 'DESC').getManyAndCount();
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string) {
    const item = await this.repo.findOne({ where: { id } });
    if (!item) throw new NotFoundException(`Risk assessment ${id} not found`);
    return item;
  }

  async update(id: string, data: Partial<RiskAssessment>) {
    await this.findById(id);
    if (data.likelihoodScore !== undefined || data.impactScore !== undefined) {
      const existing = await this.findById(id);
      const likelihood = data.likelihoodScore ?? existing.likelihoodScore;
      const impact = data.impactScore ?? existing.impactScore;
      data.riskLevel = this.calculateRiskLevel(likelihood, impact);
      data.inherentRiskScore = likelihood * impact;
    }
    await this.repo.update(id, data);
    return this.findById(id);
  }

  async delete(id: string) { await this.findById(id); await this.repo.delete(id); }

  async getRiskMatrix(orgId: string) {
    const assessments = await this.repo.find({ where: { organizationId: orgId } });
    const matrix = { critical: 0, high: 0, medium: 0, low: 0 };
    assessments.forEach(a => { matrix[a.riskLevel] = (matrix[a.riskLevel] || 0) + 1; });
    return { matrix, total: assessments.length, averageScore: assessments.reduce((s, a) => s + a.inherentRiskScore, 0) / (assessments.length || 1) };
  }

  async getStats(orgId: string) {
    const total = await this.repo.count({ where: { organizationId: orgId } });
    const byStatus = await this.repo.createQueryBuilder('r').select('r.status, COUNT(*) as count').where('r.organizationId = :orgId', { orgId }).groupBy('r.status').getRawMany();
    const byLevel = await this.repo.createQueryBuilder('r').select('r.risk_level as level, COUNT(*) as count').where('r.organizationId = :orgId', { orgId }).groupBy('r.risk_level').getRawMany();
    return { total, byStatus, byLevel };
  }

  private calculateRiskLevel(likelihood: number, impact: number): string {
    const score = likelihood * impact;
    if (score >= 20) return 'critical';
    if (score >= 12) return 'high';
    if (score >= 6) return 'medium';
    return 'low';
  }
}
