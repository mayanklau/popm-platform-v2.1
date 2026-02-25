import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { DfdService } from './dfd.service';

@ApiTags('Data Flow Diagrams')
@ApiBearerAuth()
@Controller('api/v1/dfd')
export class DfdController {
  constructor(private readonly service: DfdService) {}
  @Post() create(@Body() dto: any) { return this.service.create(dto); }
  @Get('org/:orgId') findAll(@Param('orgId') orgId: string) { return this.service.findAll(orgId); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findById(id); }
  @Put(':id') update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.delete(id); }
  @Post(':id/version') createVersion(@Param('id') id: string) { return this.service.createVersion(id); }
}
