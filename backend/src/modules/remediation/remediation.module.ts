import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RemediationTask } from './entities/remediation-task.entity';
import { RemediationController } from './remediation.controller';
import { RemediationService } from './remediation.service';
@Module({ imports: [TypeOrmModule.forFeature([RemediationTask])], controllers: [RemediationController], providers: [RemediationService], exports: [RemediationService] })
export class RemediationModule {}
