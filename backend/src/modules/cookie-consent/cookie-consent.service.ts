import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConsentRecord, CookieScan } from './entities/consent-record.entity';

@Injectable()
export class CookieConsentService {
  constructor(
    @InjectRepository(ConsentRecord) private readonly consentRepo: Repository<ConsentRecord>,
    @InjectRepository(CookieScan) private readonly scanRepo: Repository<CookieScan>,
  ) {}

  async recordConsent(data: Partial<ConsentRecord>) { return this.consentRepo.save(this.consentRepo.create(data)); }
  async getConsents(orgId: string, domain?: string) {
    const where: any = { organizationId: orgId };
    if (domain) where.domain = domain;
    return this.consentRepo.find({ where, order: { createdAt: 'DESC' }, take: 100 });
  }

  async scanDomain(orgId: string, domain: string) {
    const mockCookies = [
      { name: '_ga', category: 'analytics', thirdParty: true, domain: '.google-analytics.com', expiry: '2 years' },
      { name: '_fbp', category: 'marketing', thirdParty: true, domain: '.facebook.com', expiry: '3 months' },
      { name: 'session_id', category: 'necessary', thirdParty: false, domain, expiry: 'session' },
      { name: 'preferences', category: 'functional', thirdParty: false, domain, expiry: '1 year' },
    ];
    return this.scanRepo.save(this.scanRepo.create({
      organizationId: orgId, domain, cookies: mockCookies, totalCookies: mockCookies.length,
      byCategory: mockCookies.reduce((a, c) => { a[c.category] = (a[c.category] || 0) + 1; return a; }, {}),
      thirdPartyCookies: mockCookies.filter(c => c.thirdParty),
    }));
  }

  async getConsentStats(orgId: string) {
    const consents = await this.consentRepo.find({ where: { organizationId: orgId } });
    return {
      total: consents.length,
      acceptAll: consents.filter(c => Object.values(c.preferences || {}).every(v => v)).length,
      rejectAll: consents.filter(c => Object.values(c.preferences || {}).every(v => !v)).length,
      partial: consents.filter(c => { const vals = Object.values(c.preferences || {}); return vals.some(v => v) && vals.some(v => !v); }).length,
    };
  }

  async getBannerConfig(orgId: string, jurisdiction: string) {
    const configs = {
      EU: { showBanner: true, preChecked: false, rejectAllButton: true, granularOptions: true },
      US: { showBanner: true, preChecked: true, rejectAllButton: false, granularOptions: false },
      BR: { showBanner: true, preChecked: false, rejectAllButton: true, granularOptions: true },
    };
    return configs[jurisdiction] || configs.US;
  }
}
