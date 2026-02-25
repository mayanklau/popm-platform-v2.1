import { Controller, Get, Post, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ReportingService } from './reporting.service';

@ApiTags('Reporting') @ApiBearerAuth() @Controller('api/v1/reports')
export class ReportingController {
  constructor(private readonly service: ReportingService) {}
  @Post('executive-summary/:orgId') execSummary(@Param('orgId') orgId: string) { return this.service.generateExecutiveSummary(orgId); }
  @Post('compliance/:orgId') compliance(@Param('orgId') orgId: string, @Query('framework') fw: string) { return this.service.generateComplianceReport(orgId, fw); }
  @Get(':orgId') findAll(@Param('orgId') orgId: string) { return this.service.findAll(orgId); }
  @Get('detail/:id') findOne(@Param('id') id: string) { return this.service.findById(id); }
}
