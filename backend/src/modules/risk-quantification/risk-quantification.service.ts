import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RiskQuantification } from './entities/risk-quantification.entity';

@Injectable()
export class RiskQuantificationService {
  private readonly logger = new Logger(RiskQuantificationService.name);
  constructor(@InjectRepository(RiskQuantification) private readonly repo: Repository<RiskQuantification>) {}

  async runMonteCarloSimulation(data: { organizationId: string; name: string; riskAssessmentId?: string; parameters: any }) {
    const { minLoss = 10000, maxLoss = 5000000, probability = 0.3, simulations = 10000 } = data.parameters || {};
    const results = [];
    for (let i = 0; i < simulations; i++) {
      const occurs = Math.random() < probability;
      results.push(occurs ? minLoss + Math.random() * (maxLoss - minLoss) : 0);
    }
    results.sort((a, b) => a - b);
    const expectedLoss = results.reduce((s, v) => s + v, 0) / simulations;
    const var95 = results[Math.floor(simulations * 0.95)];
    const var99 = results[Math.floor(simulations * 0.99)];
    const histogram = this.buildHistogram(results, 20);

    const quant = this.repo.create({
      organizationId: data.organizationId, name: data.name, riskAssessmentId: data.riskAssessmentId,
      method: 'monte_carlo', inputParameters: data.parameters, simulations,
      expectedLoss, var95, var99, lossDistribution: histogram,
      results: { mean: expectedLoss, median: results[Math.floor(simulations / 2)], var95, var99, min: results[0], max: results[simulations - 1] },
      status: 'completed',
    });
    return this.repo.save(quant);
  }

  async runBayesianAnalysis(data: { organizationId: string; name: string; network: any }) {
    const quant = this.repo.create({
      organizationId: data.organizationId, name: data.name, method: 'bayesian',
      bayesianNetwork: data.network, status: 'completed',
      results: { posteriorProbabilities: {}, conditionalRisks: {} },
    });
    return this.repo.save(quant);
  }

  async findAll(orgId: string) { return this.repo.find({ where: { organizationId: orgId }, order: { createdAt: 'DESC' } }); }
  async findById(id: string) { return this.repo.findOne({ where: { id } }); }

  private buildHistogram(data: number[], bins: number) {
    const min = data[0]; const max = data[data.length - 1]; const binWidth = (max - min) / bins;
    const histogram = Array.from({ length: bins }, (_, i) => ({ range: `${Math.round(min + i * binWidth)}-${Math.round(min + (i + 1) * binWidth)}`, count: 0 }));
    data.forEach(v => { const idx = Math.min(Math.floor((v - min) / binWidth), bins - 1); if (idx >= 0) histogram[idx].count++; });
    return histogram;
  }
}
