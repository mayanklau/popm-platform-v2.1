import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RiskQuantification } from './entities/risk-quantification.entity';
import { RiskQuantificationController } from './risk-quantification.controller';
import { RiskQuantificationService } from './risk-quantification.service';
@Module({
  imports: [TypeOrmModule.forFeature([RiskQuantification])],
  controllers: [RiskQuantificationController],
  providers: [RiskQuantificationService],
  exports: [RiskQuantificationService],
})
export class RiskQuantificationModule {}
