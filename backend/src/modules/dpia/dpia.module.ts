import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dpia } from './entities/dpia.entity';
import { DpiaController } from './dpia.controller';
import { DpiaService } from './dpia.service';
@Module({ imports: [TypeOrmModule.forFeature([Dpia])], controllers: [DpiaController], providers: [DpiaService], exports: [DpiaService] })
export class DpiaModule {}
