import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AttackPathsService } from './attack-paths.service';

@ApiTags('Attack Paths') @ApiBearerAuth() @Controller('api/v1/attack-paths')
export class AttackPathsController {
  constructor(private readonly service: AttackPathsService) {}
  @Post() create(@Body() dto: any) { return this.service.create(dto); }
  @Get('org/:orgId') findAll(@Param('orgId') orgId: string) { return this.service.findAll(orgId); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findById(id); }
  @Post('discover/:orgId') discover(@Param('orgId') orgId: string) { return this.service.discoverPaths(orgId); }
  @Get('visualization/:orgId') visualize(@Param('orgId') orgId: string) { return this.service.getVisualization(orgId); }
}
