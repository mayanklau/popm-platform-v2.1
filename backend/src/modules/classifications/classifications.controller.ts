import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ClassificationsService } from './classifications.service';

@ApiTags('Data Classification')
@ApiBearerAuth()
@Controller('api/v1/classifications')
export class ClassificationsController {
  constructor(private readonly service: ClassificationsService) {}

  @Post('classify') @ApiOperation({ summary: 'Classify data for an asset' })
  classify(@Body() body: { assetId: string; organizationId: string; sampleData?: string }) {
    return this.service.classifyData(body.assetId, body.organizationId, body.sampleData);
  }

  @Get(':orgId') @ApiOperation({ summary: 'List classifications' })
  findAll(@Param('orgId') orgId: string, @Query('page') page: number, @Query('limit') limit: number) {
    return this.service.findAll(orgId, page, limit);
  }

  @Get('detail/:id') @ApiOperation({ summary: 'Get classification detail' })
  findOne(@Param('id') id: string) { return this.service.findById(id); }

  @Get('stats/:orgId') @ApiOperation({ summary: 'Classification statistics' })
  getStats(@Param('orgId') orgId: string) { return this.service.getStats(orgId); }
}
