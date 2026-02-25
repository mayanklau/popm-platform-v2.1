import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RisksService } from './risks.service';

@ApiTags('Risk Assessment')
@ApiBearerAuth()
@Controller('api/v1/risks')
export class RisksController {
  constructor(private readonly service: RisksService) {}

  @Post() @ApiOperation({ summary: 'Create risk assessment' })
  create(@Body() dto: any) { return this.service.create(dto); }

  @Get('org/:orgId') @ApiOperation({ summary: 'List risk assessments' })
  findAll(@Param('orgId') orgId: string, @Query() filters: any) { return this.service.findAll(orgId, filters); }

  @Get('matrix/:orgId') @ApiOperation({ summary: 'Get risk matrix' })
  getMatrix(@Param('orgId') orgId: string) { return this.service.getRiskMatrix(orgId); }

  @Get('stats/:orgId') @ApiOperation({ summary: 'Risk statistics' })
  getStats(@Param('orgId') orgId: string) { return this.service.getStats(orgId); }

  @Get(':id') @ApiOperation({ summary: 'Get risk assessment' })
  findOne(@Param('id') id: string) { return this.service.findById(id); }

  @Put(':id') @ApiOperation({ summary: 'Update risk assessment' })
  update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }

  @Delete(':id') @ApiOperation({ summary: 'Delete risk assessment' })
  remove(@Param('id') id: string) { return this.service.delete(id); }
}
