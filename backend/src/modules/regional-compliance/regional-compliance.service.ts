import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegionalRequirement } from './entities/regional-requirement.entity';

const DPDPA_REQUIREMENTS = [
  'Consent Management', 'Purpose Limitation', 'Data Minimization', 'Storage Limitation',
  'Data Principal Rights', 'Data Fiduciary Obligations', 'Cross-border Transfer', 'Breach Notification',
  'Significant Data Fiduciary Obligations', 'Children Data Protection', 'Grievance Redressal',
];

@Injectable()
export class RegionalComplianceService {
  constructor(@InjectRepository(RegionalRequirement) private readonly repo: Repository<RegionalRequirement>) {}

  async initializeDPDPA(orgId: string) {
    const reqs = DPDPA_REQUIREMENTS.map((name, i) => this.repo.create({
      organizationId: orgId, jurisdiction: 'IN', regulation: 'DPDPA',
      requirementId: `DPDPA-${String(i + 1).padStart(3, '0')}`, name, status: 'unknown',
    }));
    return this.repo.save(reqs);
  }

  async findAll(orgId: string, jurisdiction?: string) {
    const where: any = { organizationId: orgId };
    if (jurisdiction) where.jurisdiction = jurisdiction;
    return this.repo.find({ where, order: { regulation: 'ASC' } });
  }

  async getJurisdictionDashboard(orgId: string) {
    const reqs = await this.repo.find({ where: { organizationId: orgId } });
    const byJurisdiction = {};
    reqs.forEach(r => {
      if (!byJurisdiction[r.jurisdiction]) byJurisdiction[r.jurisdiction] = { total: 0, compliant: 0 };
      byJurisdiction[r.jurisdiction].total++;
      if (r.status === 'compliant') byJurisdiction[r.jurisdiction].compliant++;
    });
    return byJurisdiction;
  }
}
