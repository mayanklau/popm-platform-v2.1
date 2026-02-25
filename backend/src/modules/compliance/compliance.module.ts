import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ComplianceRule } from './entities/compliance-rule.entity';
import { ComplianceController } from './compliance.controller';
import { ComplianceService } from './compliance.service';
@Module({ imports: [TypeOrmModule.forFeature([ComplianceRule])], controllers: [ComplianceController], providers: [ComplianceService], exports: [ComplianceService] })
export class ComplianceModule {}
