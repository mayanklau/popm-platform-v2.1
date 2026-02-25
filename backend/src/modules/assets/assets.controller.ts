import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AssetsService } from './assets.service';
import { CreateAssetDto, UpdateAssetDto, AssetFilterDto, ScanAssetsDto } from './dto/asset.dto';

@ApiTags('Assets')
@ApiBearerAuth()
@Controller('api/v1/assets')
export class AssetsController {
  constructor(private readonly service: AssetsService) {}

  @Post() @ApiOperation({ summary: 'Create asset' })
  create(@Body() dto: CreateAssetDto) { return this.service.create(dto); }

  @Get() @ApiOperation({ summary: 'List assets with filters' })
  findAll(@Query() filter: AssetFilterDto) { return this.service.findAll(filter); }

  @Get('stats/:orgId') @ApiOperation({ summary: 'Get asset statistics' })
  getStats(@Param('orgId') orgId: string) { return this.service.getAssetStats(orgId); }

  @Get(':id') @ApiOperation({ summary: 'Get asset by ID' })
  findOne(@Param('id') id: string) { return this.service.findById(id); }

  @Put(':id') @ApiOperation({ summary: 'Update asset' })
  update(@Param('id') id: string, @Body() dto: UpdateAssetDto) { return this.service.update(id, dto); }

  @Delete(':id') @ApiOperation({ summary: 'Delete asset' })
  remove(@Param('id') id: string) { return this.service.remove(id); }

  @Post('scan') @ApiOperation({ summary: 'Initiate asset discovery scan' })
  scan(@Body() dto: ScanAssetsDto) { return this.service.scanAssets(dto); }
}
