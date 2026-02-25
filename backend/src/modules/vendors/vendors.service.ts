import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vendor } from './entities/vendor.entity';

@Injectable()
export class VendorsService {
  constructor(@InjectRepository(Vendor) private readonly repo: Repository<Vendor>) {}
  async create(data: Partial<Vendor>) { return this.repo.save(this.repo.create(data)); }
  async findAll(orgId: string) { return this.repo.find({ where: { organizationId: orgId }, order: { riskScore: 'DESC' } }); }
  async findById(id: string) { const v = await this.repo.findOne({ where: { id } }); if (!v) throw new NotFoundException(); return v; }
  async update(id: string, data: Partial<Vendor>) { await this.repo.update(id, data); return this.findById(id); }
  async delete(id: string) { await this.repo.delete(id); }
  async assessVendor(id: string) {
    const vendor = await this.findById(id);
    const score = Math.random() * 10;
    vendor.riskScore = Math.round(score * 100) / 100;
    vendor.riskTier = score >= 7 ? 'critical' : score >= 5 ? 'high' : score >= 3 ? 'medium' : 'low';
    vendor.lastAssessmentDate = new Date();
    vendor.privacyAssessment = { dataMinimization: 'pass', encryption: 'pass', breachNotification: Math.random() > 0.3 ? 'pass' : 'fail', assessedAt: new Date() };
    return this.repo.save(vendor);
  }
  async getStats(orgId: string) {
    const vendors = await this.findAll(orgId);
    return { total: vendors.length, byTier: vendors.reduce((acc, v) => { acc[v.riskTier] = (acc[v.riskTier] || 0) + 1; return acc; }, {}), avgRisk: vendors.reduce((s, v) => s + v.riskScore, 0) / (vendors.length || 1) };
  }
}
