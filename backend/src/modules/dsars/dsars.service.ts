import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Dsar } from './entities/dsar.entity';

@Injectable()
export class DsarsService {
  constructor(@InjectRepository(Dsar) private readonly repo: Repository<Dsar>) {}

  async create(data: Partial<Dsar>) {
    const sla = data.jurisdiction === 'EU' ? 30 : data.jurisdiction === 'US-CA' ? 45 : 30;
    const dueDate = new Date(); dueDate.setDate(dueDate.getDate() + sla);
    return this.repo.save(this.repo.create({ ...data, slaDays: sla, dueDate, status: 'received' }));
  }

  async findAll(orgId: string, filters: any = {}) {
    const { status, requestType, page = 1, limit = 20 } = filters;
    const qb = this.repo.createQueryBuilder('d').where('d.organizationId = :orgId', { orgId });
    if (status) qb.andWhere('d.status = :status', { status });
    if (requestType) qb.andWhere('d.requestType = :type', { type: requestType });
    const [data, total] = await qb.skip((page - 1) * limit).take(limit).orderBy('d.dueDate', 'ASC').getManyAndCount();
    return { data, total, page, limit };
  }

  async findById(id: string) { const d = await this.repo.findOne({ where: { id } }); if (!d) throw new NotFoundException(); return d; }
  
  async updateStatus(id: string, status: string, notes?: string) {
    const dsar = await this.findById(id);
    const log = dsar.fulfillmentLog || [];
    log.push({ status, notes, timestamp: new Date() });
    const update: any = { status, fulfillmentLog: log };
    if (status === 'completed') update.completedAt = new Date();
    await this.repo.update(id, update);
    return this.findById(id);
  }

  async getOverdueRequests(orgId: string) {
    return this.repo.find({ where: { organizationId: orgId, dueDate: LessThan(new Date()), status: 'in_progress' } });
  }

  async getStats(orgId: string) {
    const all = await this.repo.find({ where: { organizationId: orgId } });
    return {
      total: all.length,
      byStatus: all.reduce((a, d) => { a[d.status] = (a[d.status] || 0) + 1; return a; }, {}),
      byType: all.reduce((a, d) => { a[d.requestType] = (a[d.requestType] || 0) + 1; return a; }, {}),
      overdue: all.filter(d => d.dueDate < new Date() && !['completed', 'rejected'].includes(d.status)).length,
      avgCompletionDays: Math.round(all.filter(d => d.completedAt).reduce((s, d) => s + (d.completedAt.getTime() - d.createdAt.getTime()) / 86400000, 0) / (all.filter(d => d.completedAt).length || 1)),
    };
  }
}
