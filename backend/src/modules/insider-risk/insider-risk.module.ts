import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InsiderRiskAlert } from './entities/insider-alert.entity';
import { InsiderRiskController } from './insider-risk.controller';
import { InsiderRiskService } from './insider-risk.service';
@Module({ imports: [TypeOrmModule.forFeature([InsiderRiskAlert])], controllers: [InsiderRiskController], providers: [InsiderRiskService], exports: [InsiderRiskService] })
export class InsiderRiskModule {}
