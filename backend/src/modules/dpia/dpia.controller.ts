import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { DpiaService } from './dpia.service';

@ApiTags('DPIA') @ApiBearerAuth() @Controller('api/v1/dpia')
export class DpiaController {
  constructor(private readonly service: DpiaService) {}
  @Post() create(@Body() dto: any) { return this.service.create(dto); }
  @Get('org/:orgId') findAll(@Param('orgId') orgId: string) { return this.service.findAll(orgId); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findById(id); }
  @Put(':id') update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }
  @Post('auto-generate') generate(@Body() body: { organizationId: string; ropaId: string }) { return this.service.autoGenerate(body.organizationId, body.ropaId); }
}
