import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RiskQuantificationService } from './risk-quantification.service';

@ApiTags('Risk Quantification')
@ApiBearerAuth()
@Controller('api/v1/risk-quantification')
export class RiskQuantificationController {
  constructor(private readonly service: RiskQuantificationService) {}

  @Post('monte-carlo') @ApiOperation({ summary: 'Run Monte Carlo simulation' })
  runMonteCarlo(@Body() dto: any) { return this.service.runMonteCarloSimulation(dto); }

  @Post('bayesian') @ApiOperation({ summary: 'Run Bayesian network analysis' })
  runBayesian(@Body() dto: any) { return this.service.runBayesianAnalysis(dto); }

  @Get(':orgId') @ApiOperation({ summary: 'List quantifications' })
  findAll(@Param('orgId') orgId: string) { return this.service.findAll(orgId); }

  @Get('detail/:id') @ApiOperation({ summary: 'Get quantification result' })
  findOne(@Param('id') id: string) { return this.service.findById(id); }
}
