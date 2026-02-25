import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RopaRecord } from './entities/ropa.entity';

@Injectable()
export class RopaService {
  constructor(@InjectRepository(RopaRecord) private readonly repo: Repository<RopaRecord>) {}
  async create(data: Partial<RopaRecord>) { return this.repo.save(this.repo.create(data)); }
  async findAll(orgId: string) { return this.repo.find({ where: { organizationId: orgId }, order: { updatedAt: 'DESC' } }); }
  async findById(id: string) { const r = await this.repo.findOne({ where: { id } }); if (!r) throw new NotFoundException(); return r; }
  async update(id: string, data: Partial<RopaRecord>) { await this.repo.update(id, data); return this.findById(id); }
  async delete(id: string) { await this.repo.delete(id); }
  async generateFromDfd(dfdId: string, orgId: string) {
    const record = this.repo.create({ organizationId: orgId, dfdId, processingActivity: `Auto-generated from DFD ${dfdId}`, status: 'draft' });
    return this.repo.save(record);
  }
  async exportRopa(orgId: string) {
    const records = await this.findAll(orgId);
    return { format: 'json', exportedAt: new Date(), recordCount: records.length, records };
  }
}
