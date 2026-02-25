import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { RegionalComplianceService } from './regional-compliance.service';

@ApiTags('Regional Compliance') @ApiBearerAuth() @Controller('api/v1/regional-compliance')
export class RegionalComplianceController {
  constructor(private readonly service: RegionalComplianceService) {}
  @Post('initialize/dpdpa') initDpdpa(@Body('organizationId') orgId: string) { return this.service.initializeDPDPA(orgId); }
  @Get(':orgId') findAll(@Param('orgId') orgId: string, @Query('jurisdiction') j: string) { return this.service.findAll(orgId, j); }
  @Get('dashboard/:orgId') dashboard(@Param('orgId') orgId: string) { return this.service.getJurisdictionDashboard(orgId); }
}
