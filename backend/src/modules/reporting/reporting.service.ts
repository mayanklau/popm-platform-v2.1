import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Report } from './entities/report.entity';

@Injectable()
export class ReportingService {
  constructor(@InjectRepository(Report) private readonly repo: Repository<Report>) {}

  async generateExecutiveSummary(orgId: string) {
    const report = this.repo.create({
      organizationId: orgId, name: `Executive Summary - ${new Date().toLocaleDateString()}`,
      type: 'executive_summary', format: 'json', status: 'generated',
      data: {
        privacyPostureScore: 72, riskLevel: 'medium', complianceRate: 85,
        openRisks: 12, resolvedThisMonth: 8, pendingDsars: 5,
        topRisks: ['Unencrypted PII in staging DB', 'Missing DPIA for ML pipeline', 'Vendor DPA expiring'],
        recommendations: ['Complete DPIA for new AI models', 'Encrypt staging databases', 'Renew vendor DPAs'],
        trends: { riskScoreHistory: [78, 75, 73, 72], complianceHistory: [80, 82, 84, 85] },
      },
    });
    return this.repo.save(report);
  }

  async generateComplianceReport(orgId: string, framework: string) {
    return this.repo.save(this.repo.create({
      organizationId: orgId, name: `${framework} Compliance Report`,
      type: 'compliance', format: 'json', status: 'generated',
      data: { framework, overallScore: Math.floor(70 + Math.random() * 30), totalControls: 50, compliantControls: Math.floor(35 + Math.random() * 15), gaps: [] },
    }));
  }

  async findAll(orgId: string) { return this.repo.find({ where: { organizationId: orgId }, order: { createdAt: 'DESC' } }); }
  async findById(id: string) { return this.repo.findOne({ where: { id } }); }
}
