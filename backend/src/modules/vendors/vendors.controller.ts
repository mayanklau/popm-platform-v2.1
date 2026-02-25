import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { VendorsService } from './vendors.service';

@ApiTags('Vendor Risk Management') @ApiBearerAuth() @Controller('api/v1/vendors')
export class VendorsController {
  constructor(private readonly service: VendorsService) {}
  @Post() create(@Body() dto: any) { return this.service.create(dto); }
  @Get('org/:orgId') findAll(@Param('orgId') orgId: string) { return this.service.findAll(orgId); }
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findById(id); }
  @Put(':id') update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.service.delete(id); }
  @Post('assess/:id') assess(@Param('id') id: string) { return this.service.assessVendor(id); }
  @Get('stats/:orgId') stats(@Param('orgId') orgId: string) { return this.service.getStats(orgId); }
}
