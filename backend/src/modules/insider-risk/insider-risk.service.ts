import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InsiderRiskAlert } from './entities/insider-alert.entity';

@Injectable()
export class InsiderRiskService {
  constructor(@InjectRepository(InsiderRiskAlert) private readonly repo: Repository<InsiderRiskAlert>) {}

  async detectAnomalies(orgId: string, userId: string, activities: any[]) {
    // Simplified anomaly detection using statistical thresholds
    const anomalies = [];
    const accessCount = activities.filter(a => a.type === 'access').length;
    const downloadCount = activities.filter(a => a.type === 'download').length;
    
    if (accessCount > 100) anomalies.push({ type: 'anomalous_access', score: 0.8, detail: `${accessCount} accesses in period (baseline: 50)` });
    if (downloadCount > 20) anomalies.push({ type: 'data_exfiltration', score: 0.9, detail: `${downloadCount} downloads detected` });

    if (anomalies.length > 0) {
      const alert = this.repo.create({
        organizationId: orgId, userId, alertType: anomalies[0].type,
        severity: anomalies[0].score > 0.8 ? 'high' : 'medium',
        riskScore: anomalies[0].score, indicators: anomalies,
        anomalyDetails: { activities: activities.length, period: '24h' },
        description: `Anomalous behavior detected for user ${userId}`,
      });
      return this.repo.save(alert);
    }
    return { status: 'normal', message: 'No anomalies detected' };
  }

  async findAll(orgId: string, filters: any = {}) {
    const { severity, status, page = 1, limit = 50 } = filters;
    const qb = this.repo.createQueryBuilder('a').where('a.organizationId = :orgId', { orgId });
    if (severity) qb.andWhere('a.severity = :severity', { severity });
    if (status) qb.andWhere('a.status = :status', { status });
    const [data, total] = await qb.skip((page - 1) * limit).take(limit).orderBy('a.createdAt', 'DESC').getManyAndCount();
    return { data, total, page, limit };
  }

  async getUserRiskProfile(orgId: string, userId: string) {
    const alerts = await this.repo.find({ where: { organizationId: orgId, userId }, order: { createdAt: 'DESC' } });
    return { userId, totalAlerts: alerts.length, averageRiskScore: alerts.reduce((s, a) => s + a.riskScore, 0) / (alerts.length || 1), recentAlerts: alerts.slice(0, 5) };
  }

  async getDashboard(orgId: string) {
    const alerts = await this.repo.find({ where: { organizationId: orgId } });
    return {
      totalAlerts: alerts.length, openAlerts: alerts.filter(a => a.status === 'open').length,
      bySeverity: alerts.reduce((a, al) => { a[al.severity] = (a[al.severity] || 0) + 1; return a; }, {}),
      byType: alerts.reduce((a, al) => { a[al.alertType] = (a[al.alertType] || 0) + 1; return a; }, {}),
      highRiskUsers: [...new Set(alerts.filter(a => a.riskScore > 0.7).map(a => a.userId))],
    };
  }
}
