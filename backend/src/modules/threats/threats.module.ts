import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThreatModel } from './entities/threat.entity';
import { ThreatLibraryItem } from './entities/threat-library.entity';
import { ThreatsController } from './threats.controller';
import { ThreatsService } from './threats.service';
@Module({
  imports: [TypeOrmModule.forFeature([ThreatModel, ThreatLibraryItem])],
  controllers: [ThreatsController],
  providers: [ThreatsService],
  exports: [ThreatsService],
})
export class ThreatsModule {}
