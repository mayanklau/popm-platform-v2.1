import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ThreatsService } from './threats.service';

@ApiTags('Threat Modelling')
@ApiBearerAuth()
@Controller('api/v1/threats')
export class ThreatsController {
  constructor(private readonly service: ThreatsService) {}

  @Post('models') @ApiOperation({ summary: 'Create threat model' })
  createModel(@Body() dto: any) { return this.service.createModel(dto); }

  @Get('models/:orgId') @ApiOperation({ summary: 'List threat models' })
  findAll(@Param('orgId') orgId: string, @Query('page') p: number, @Query('limit') l: number) { return this.service.findAllModels(orgId, p, l); }

  @Get('model/:id') @ApiOperation({ summary: 'Get threat model' })
  findOne(@Param('id') id: string) { return this.service.findModelById(id); }

  @Put('model/:id') @ApiOperation({ summary: 'Update threat model' })
  update(@Param('id') id: string, @Body() dto: any) { return this.service.updateModel(id, dto); }

  @Post('generate/:modelId') @ApiOperation({ summary: 'Auto-generate threats for model' })
  generate(@Param('modelId') id: string, @Body('framework') fw: string) { return this.service.generateThreats(id, fw); }

  @Get('library') @ApiOperation({ summary: 'Get threat library' })
  getLibrary(@Query('framework') fw: string) { return this.service.getLibrary(fw); }

  @Get('stats/:orgId') @ApiOperation({ summary: 'Threat statistics' })
  getStats(@Param('orgId') orgId: string) { return this.service.getStats(orgId); }
}
