import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiModel } from './entities/ai-model.entity';
import { AiGovernanceController } from './ai-governance.controller';
import { AiGovernanceService } from './ai-governance.service';
@Module({ imports: [TypeOrmModule.forFeature([AiModel])], controllers: [AiGovernanceController], providers: [AiGovernanceService], exports: [AiGovernanceService] })
export class AiGovernanceModule {}
