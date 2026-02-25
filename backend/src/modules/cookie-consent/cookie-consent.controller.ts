import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { CookieConsentService } from './cookie-consent.service';

@ApiTags('Cookie & Consent') @ApiBearerAuth() @Controller('api/v1/cookie-consent')
export class CookieConsentController {
  constructor(private readonly service: CookieConsentService) {}
  @Post('record') record(@Body() dto: any) { return this.service.recordConsent(dto); }
  @Get('consents/:orgId') consents(@Param('orgId') orgId: string, @Query('domain') d: string) { return this.service.getConsents(orgId, d); }
  @Post('scan') scan(@Body() body: { organizationId: string; domain: string }) { return this.service.scanDomain(body.organizationId, body.domain); }
  @Get('stats/:orgId') stats(@Param('orgId') orgId: string) { return this.service.getConsentStats(orgId); }
  @Get('banner-config/:orgId') banner(@Param('orgId') orgId: string, @Query('jurisdiction') j: string) { return this.service.getBannerConfig(orgId, j); }
}
