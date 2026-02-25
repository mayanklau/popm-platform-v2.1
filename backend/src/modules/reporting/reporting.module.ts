import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Report } from './entities/report.entity';
import { ReportingController } from './reporting.controller';
import { ReportingService } from './reporting.service';
@Module({ imports: [TypeOrmModule.forFeature([Report])], controllers: [ReportingController], providers: [ReportingService], exports: [ReportingService] })
export class ReportingModule {}
