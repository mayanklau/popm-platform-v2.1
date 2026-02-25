import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataFlowDiagram } from './entities/dfd.entity';
import { DfdController } from './dfd.controller';
import { DfdService } from './dfd.service';
@Module({ imports: [TypeOrmModule.forFeature([DataFlowDiagram])], controllers: [DfdController], providers: [DfdService], exports: [DfdService] })
export class DfdModule {}
