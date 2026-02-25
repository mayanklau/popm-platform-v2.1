import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { MonitoringService } from './monitoring.service';

@ApiTags('Monitoring') @ApiBearerAuth() @Controller('api/v1/monitoring')
export class MonitoringController {
  constructor(private readonly service: MonitoringService) {}
  @Post('alerts') create(@Body() dto: any) { return this.service.createAlert(dto); }
  @Get('alerts/:orgId') findAll(@Param('orgId') orgId: string, @Query() filters: any) { return this.service.findAll(orgId, filters); }
  @Put('alerts/:id/resolve') resolve(@Param('id') id: string, @Body('userId') userId: string) { return this.service.resolveAlert(id, userId); }
  @Get('dashboard/:orgId') dashboard(@Param('orgId') orgId: string) { return this.service.getDashboard(orgId); }
}
