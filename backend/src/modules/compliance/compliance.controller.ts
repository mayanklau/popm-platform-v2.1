import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ComplianceService } from './compliance.service';

@ApiTags('Compliance Automation') @ApiBearerAuth() @Controller('api/v1/compliance')
export class ComplianceController {
  constructor(private readonly service: ComplianceService) {}
  @Post('initialize') init(@Body() body: { organizationId: string; framework: string }) { return this.service.initializeFramework(body.organizationId, body.framework); }
  @Post('check') check(@Body() body: { organizationId: string; framework: string }) { return this.service.runComplianceCheck(body.organizationId, body.framework); }
  @Get('dashboard/:orgId') dashboard(@Param('orgId') orgId: string) { return this.service.getComplianceDashboard(orgId); }
  @Get('rules/:orgId') rules(@Param('orgId') orgId: string, @Query('framework') fw: string) { return this.service.findAll(orgId, fw); }
  @Post('evidence/:ruleId') evidence(@Param('ruleId') id: string, @Body() evidence: any) { return this.service.addEvidence(id, evidence); }
}
