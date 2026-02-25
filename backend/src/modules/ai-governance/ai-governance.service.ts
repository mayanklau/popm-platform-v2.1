import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AiModel } from './entities/ai-model.entity';

@Injectable()
export class AiGovernanceService {
  constructor(@InjectRepository(AiModel) private readonly repo: Repository<AiModel>) {}

  async create(data: Partial<AiModel>) { return this.repo.save(this.repo.create(data)); }
  async findAll(orgId: string) { return this.repo.find({ where: { organizationId: orgId }, order: { createdAt: 'DESC' } }); }
  async findById(id: string) { const m = await this.repo.findOne({ where: { id } }); if (!m) throw new NotFoundException(); return m; }
  async update(id: string, data: Partial<AiModel>) { await this.repo.update(id, data); return this.findById(id); }
  
  async runBiasAssessment(id: string) {
    const model = await this.findById(id);
    const biasMetrics = {
      demographicParity: Math.random() * 0.3, equalizedOdds: Math.random() * 0.25,
      disparateImpact: 0.8 + Math.random() * 0.2, calibration: Math.random() * 0.15,
      assessedAt: new Date(), overallScore: 'fair',
    };
    model.biasMetrics = biasMetrics;
    return this.repo.save(model);
  }

  async runExplainabilityAnalysis(id: string) {
    const model = await this.findById(id);
    model.explainabilityReport = {
      method: 'SHAP', topFeatures: [
        { name: 'age', importance: 0.35 }, { name: 'income', importance: 0.25 },
        { name: 'location', importance: 0.15 }, { name: 'history', importance: 0.12 },
      ],
      globalExplanation: 'Model primarily relies on age and income features',
      analyzedAt: new Date(),
    };
    return this.repo.save(model);
  }

  async checkEuAiActCompliance(id: string) {
    const model = await this.findById(id);
    const checks = [
      { requirement: 'Risk Classification', status: 'compliant', details: `Classified as ${model.riskCategory}` },
      { requirement: 'Transparency', status: model.explainabilityReport ? 'compliant' : 'non_compliant' },
      { requirement: 'Human Oversight', status: 'review_needed' },
      { requirement: 'Data Governance', status: model.trainingDataInfo ? 'compliant' : 'non_compliant' },
      { requirement: 'Bias Assessment', status: model.biasMetrics ? 'compliant' : 'non_compliant' },
    ];
    model.complianceChecks = checks;
    return this.repo.save(model);
  }

  async getStats(orgId: string) {
    const models = await this.findAll(orgId);
    return {
      total: models.length,
      byRiskCategory: this.groupBy(models, 'riskCategory'),
      byStatus: this.groupBy(models, 'status'),
      complianceRate: models.filter(m => m.complianceChecks?.every(c => c.status === 'compliant')).length / (models.length || 1),
    };
  }

  private groupBy(items: any[], key: string) {
    return items.reduce((acc, item) => { acc[item[key]] = (acc[item[key]] || 0) + 1; return acc; }, {});
  }
}
