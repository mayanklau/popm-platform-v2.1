import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { DsarsService } from './dsars.service';

@ApiTags('DSARs') @ApiBearerAuth() @Controller('api/v1/dsars')
export class DsarsController {
  constructor(private readonly service: DsarsService) {}
  @Post() create(@Body() dto: any) { return this.service.create(dto); }
  @Get('org/:orgId') findAll(@Param('orgId') orgId: string, @Query() filters: any) { return this.service.findAll(orgId, filters); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findById(id); }
  @Put(':id/status') updateStatus(@Param('id') id: string, @Body() body: { status: string; notes?: string }) { return this.service.updateStatus(id, body.status, body.notes); }
  @Get('overdue/:orgId') overdue(@Param('orgId') orgId: string) { return this.service.getOverdueRequests(orgId); }
  @Get('stats/:orgId') stats(@Param('orgId') orgId: string) { return this.service.getStats(orgId); }
}
