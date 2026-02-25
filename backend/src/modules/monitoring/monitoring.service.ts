import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PrivacyAlert } from './entities/alert.entity';

@Injectable()
export class MonitoringService {
  constructor(@InjectRepository(PrivacyAlert) private readonly repo: Repository<PrivacyAlert>) {}

  async createAlert(data: Partial<PrivacyAlert>) { return this.repo.save(this.repo.create(data)); }
  
  async findAll(orgId: string, filters: any = {}) {
    const { severity, status, type, page = 1, limit = 50 } = filters;
    const qb = this.repo.createQueryBuilder('a').where('a.organizationId = :orgId', { orgId });
    if (severity) qb.andWhere('a.severity = :severity', { severity });
    if (status) qb.andWhere('a.status = :status', { status });
    if (type) qb.andWhere('a.type = :type', { type });
    const [data, total] = await qb.skip((page - 1) * limit).take(limit).orderBy('a.createdAt', 'DESC').getManyAndCount();
    return { data, total, page, limit };
  }

  async resolveAlert(id: string, userId: string) {
    await this.repo.update(id, { status: 'resolved', resolvedAt: new Date(), resolvedBy: userId });
    return this.repo.findOne({ where: { id } });
  }

  async getDashboard(orgId: string) {
    const alerts = await this.repo.find({ where: { organizationId: orgId } });
    return {
      total: alerts.length,
      open: alerts.filter(a => a.status === 'open').length,
      bySeverity: alerts.reduce((a, al) => { a[al.severity] = (a[al.severity] || 0) + 1; return a; }, {}),
      byType: alerts.reduce((a, al) => { a[al.type] = (a[al.type] || 0) + 1; return a; }, {}),
      recentAlerts: alerts.slice(0, 10),
    };
  }
}
