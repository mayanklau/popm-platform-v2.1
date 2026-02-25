import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { RemediationService } from './remediation.service';

@ApiTags('Remediation') @ApiBearerAuth() @Controller('api/v1/remediation')
export class RemediationController {
  constructor(private readonly service: RemediationService) {}
  @Post() create(@Body() dto: any) { return this.service.create(dto); }
  @Get('org/:orgId') findAll(@Param('orgId') orgId: string, @Query() filters: any) { return this.service.findAll(orgId, filters); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findById(id); }
  @Put(':id') update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }
  @Put(':id/complete') complete(@Param('id') id: string) { return this.service.complete(id); }
  @Get('stats/:orgId') stats(@Param('orgId') orgId: string) { return this.service.getStats(orgId); }
}
