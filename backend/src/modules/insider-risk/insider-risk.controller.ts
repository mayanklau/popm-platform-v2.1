import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { InsiderRiskService } from './insider-risk.service';

@ApiTags('Insider Risk Detection') @ApiBearerAuth() @Controller('api/v1/insider-risk')
export class InsiderRiskController {
  constructor(private readonly service: InsiderRiskService) {}
  @Post('detect') detect(@Body() dto: { organizationId: string; userId: string; activities: any[] }) { return this.service.detectAnomalies(dto.organizationId, dto.userId, dto.activities); }
  @Get('alerts/:orgId') findAll(@Param('orgId') orgId: string, @Query() filters: any) { return this.service.findAll(orgId, filters); }
  @Get('user-profile/:orgId/:userId') userProfile(@Param('orgId') orgId: string, @Param('userId') userId: string) { return this.service.getUserRiskProfile(orgId, userId); }
  @Get('dashboard/:orgId') dashboard(@Param('orgId') orgId: string) { return this.service.getDashboard(orgId); }
}
