import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AiGovernanceService } from './ai-governance.service';

@ApiTags('AI Governance') @ApiBearerAuth() @Controller('api/v1/ai-governance')
export class AiGovernanceController {
  constructor(private readonly service: AiGovernanceService) {}
  @Post('models') create(@Body() dto: any) { return this.service.create(dto); }
  @Get('models/:orgId') findAll(@Param('orgId') orgId: string) { return this.service.findAll(orgId); }
  @Get('model/:id') findOne(@Param('id') id: string) { return this.service.findById(id); }
  @Put('model/:id') update(@Param('id') id: string, @Body() dto: any) { return this.service.update(id, dto); }
  @Post('bias-assessment/:id') biasAssessment(@Param('id') id: string) { return this.service.runBiasAssessment(id); }
  @Post('explainability/:id') explainability(@Param('id') id: string) { return this.service.runExplainabilityAnalysis(id); }
  @Post('eu-ai-act/:id') euAiAct(@Param('id') id: string) { return this.service.checkEuAiActCompliance(id); }
  @Get('stats/:orgId') stats(@Param('orgId') orgId: string) { return this.service.getStats(orgId); }
}
