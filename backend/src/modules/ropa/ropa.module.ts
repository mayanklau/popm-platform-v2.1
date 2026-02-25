import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RopaRecord } from './entities/ropa.entity';
import { RopaController } from './ropa.controller';
import { RopaService } from './ropa.service';
@Module({ imports: [TypeOrmModule.forFeature([RopaRecord])], controllers: [RopaController], providers: [RopaService], exports: [RopaService] })
export class RopaModule {}
