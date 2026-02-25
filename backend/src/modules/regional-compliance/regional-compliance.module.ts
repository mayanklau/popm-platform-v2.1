import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegionalRequirement } from './entities/regional-requirement.entity';
import { RegionalComplianceController } from './regional-compliance.controller';
import { RegionalComplianceService } from './regional-compliance.service';
@Module({ imports: [TypeOrmModule.forFeature([RegionalRequirement])], controllers: [RegionalComplianceController], providers: [RegionalComplianceService], exports: [RegionalComplianceService] })
export class RegionalComplianceModule {}
