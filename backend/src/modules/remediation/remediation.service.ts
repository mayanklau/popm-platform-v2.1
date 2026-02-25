import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RemediationTask } from './entities/remediation-task.entity';

@Injectable()
export class RemediationService {
  constructor(@InjectRepository(RemediationTask) private readonly repo: Repository<RemediationTask>) {}
  async create(data: Partial<RemediationTask>) { return this.repo.save(this.repo.create(data)); }
  async findAll(orgId: string, filters: any = {}) {
    const { status, priority, assignee, page = 1, limit = 20 } = filters;
    const qb = this.repo.createQueryBuilder('t').where('t.organizationId = :orgId', { orgId });
    if (status) qb.andWhere('t.status = :status', { status });
    if (priority) qb.andWhere('t.priority = :priority', { priority });
    if (assignee) qb.andWhere('t.assignee = :assignee', { assignee });
    const [data, total] = await qb.skip((page - 1) * limit).take(limit).orderBy('t.createdAt', 'DESC').getManyAndCount();
    return { data, total, page, limit };
  }
  async findById(id: string) { const t = await this.repo.findOne({ where: { id } }); if (!t) throw new NotFoundException(); return t; }
  async update(id: string, data: Partial<RemediationTask>) { await this.repo.update(id, data); return this.findById(id); }
  async complete(id: string) { return this.update(id, { status: 'completed', completedAt: new Date() }); }
  async getStats(orgId: string) {
    const tasks = await this.repo.find({ where: { organizationId: orgId } });
    return { total: tasks.length, byStatus: tasks.reduce((a, t) => { a[t.status] = (a[t.status] || 0) + 1; return a; }, {}), overdue: tasks.filter(t => t.dueDate && t.dueDate < new Date() && t.status !== 'completed').length };
  }
}
