import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { RopaService } from './ropa.service';

@ApiTags('ROPA') @ApiBearerAuth() @Controller('api/v1/ropa')
export class RopaController {
  constructor(private readonly service: RopaService) {}
  @Post() create(@Body() dto: any) { return this.service.create(dto); }
  @Get('org/:orgId') findAll(@Param('orgId') orgId: string) { return this.service.findAll(orgId); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findById(id); }
  @Put(':id') update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.delete(id); }
  @Post('generate-from-dfd') generate(@Body() body: { dfdId: string; organizationId: string }) { return this.service.generateFromDfd(body.dfdId, body.organizationId); }
  @Get('export/:orgId') exportRopa(@Param('orgId') orgId: string) { return this.service.exportRopa(orgId); }
}
