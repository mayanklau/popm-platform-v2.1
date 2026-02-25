import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PetsService } from './pets.service';

@ApiTags('Privacy Enhancing Technologies') @ApiBearerAuth() @Controller('api/v1/pets')
export class PetsController {
  constructor(private readonly service: PetsService) {}
  @Post('k-anonymity') applyKAnon(@Body() dto: { organizationId: string; assetId: string; k?: number }) { return this.service.applyKAnonymity(dto.organizationId, dto.assetId, dto.k); }
  @Post('differential-privacy') applyDP(@Body() dto: { organizationId: string; assetId: string; epsilon?: number }) { return this.service.applyDifferentialPrivacy(dto.organizationId, dto.assetId, dto.epsilon); }
  @Post('synthetic-data') genSynthetic(@Body() dto: { organizationId: string; assetId: string; count?: number }) { return this.service.generateSyntheticData(dto.organizationId, dto.assetId, dto.count); }
  @Get(':orgId') findAll(@Param('orgId') orgId: string) { return this.service.findAll(orgId); }
  @Get('detail/:id') findOne(@Param('id') id: string) { return this.service.findById(id); }
}
