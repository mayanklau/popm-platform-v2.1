import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PrivacyAlert } from './entities/alert.entity';
import { MonitoringController } from './monitoring.controller';
import { MonitoringService } from './monitoring.service';
@Module({ imports: [TypeOrmModule.forFeature([PrivacyAlert])], controllers: [MonitoringController], providers: [MonitoringService], exports: [MonitoringService] })
export class MonitoringModule {}
