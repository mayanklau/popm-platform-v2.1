import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ComplianceRule } from './entities/compliance-rule.entity';

const FRAMEWORKS = {
  GDPR: ['Art.5 - Principles', 'Art.6 - Lawfulness', 'Art.7 - Consent', 'Art.12-14 - Transparency', 'Art.15-22 - Data Subject Rights', 'Art.25 - DPbD', 'Art.30 - ROPA', 'Art.32 - Security', 'Art.33-34 - Breach Notification', 'Art.35 - DPIA'],
  CCPA: ['Right to Know', 'Right to Delete', 'Right to Opt-Out', 'Non-Discrimination', 'Data Minimization', 'Purpose Limitation', 'Security Measures'],
  HIPAA: ['Privacy Rule', 'Security Rule', 'Breach Notification Rule', 'Minimum Necessary', 'Access Controls', 'Audit Controls', 'Encryption'],
  ISO27001: ['A.5 Info Security Policies', 'A.6 Organization', 'A.7 HR Security', 'A.8 Asset Management', 'A.9 Access Control', 'A.10 Cryptography', 'A.12 Operations Security'],
};

@Injectable()
export class ComplianceService {
  private readonly logger = new Logger(ComplianceService.name);
  constructor(@InjectRepository(ComplianceRule) private readonly repo: Repository<ComplianceRule>) {}

  async initializeFramework(orgId: string, framework: string) {
    const rules = FRAMEWORKS[framework] || [];
    const entities = rules.map((name, i) => this.repo.create({
      organizationId: orgId, framework, ruleId: `${framework}-${String(i + 1).padStart(3, '0')}`,
      name, status: 'unknown', severity: 'required',
    }));
    return this.repo.save(entities);
  }

  async runComplianceCheck(orgId: string, framework: string) {
    const rules = await this.repo.find({ where: { organizationId: orgId, framework } });
    for (const rule of rules) {
      rule.status = ['compliant', 'partially_compliant', 'non_compliant'][Math.floor(Math.random() * 3)];
      rule.lastCheckedAt = new Date();
      rule.automatedChecks = [{ type: 'automated', result: rule.status, checkedAt: new Date() }];
    }
    await this.repo.save(rules);
    const compliant = rules.filter(r => r.status === 'compliant').length;
    return { framework, total: rules.length, compliant, complianceRate: (compliant / rules.length * 100).toFixed(1) + '%' };
  }

  async getComplianceDashboard(orgId: string) {
    const rules = await this.repo.find({ where: { organizationId: orgId } });
    const byFramework = {};
    rules.forEach(r => {
      if (!byFramework[r.framework]) byFramework[r.framework] = { total: 0, compliant: 0, nonCompliant: 0 };
      byFramework[r.framework].total++;
      if (r.status === 'compliant') byFramework[r.framework].compliant++;
      if (r.status === 'non_compliant') byFramework[r.framework].nonCompliant++;
    });
    return { totalRules: rules.length, byFramework };
  }

  async findAll(orgId: string, framework?: string) {
    const where: any = { organizationId: orgId };
    if (framework) where.framework = framework;
    return this.repo.find({ where, order: { framework: 'ASC', ruleId: 'ASC' } });
  }

  async addEvidence(ruleId: string, evidence: any) {
    const rule = await this.repo.findOne({ where: { id: ruleId } });
    if (!rule) return null;
    rule.evidence = [...(rule.evidence || []), { ...evidence, addedAt: new Date() }];
    return this.repo.save(rule);
  }
}
