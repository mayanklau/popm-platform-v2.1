import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dsar } from './entities/dsar.entity';
import { DsarsController } from './dsars.controller';
import { DsarsService } from './dsars.service';
@Module({ imports: [TypeOrmModule.forFeature([Dsar])], controllers: [DsarsController], providers: [DsarsService], exports: [DsarsService] })
export class DsarsModule {}
