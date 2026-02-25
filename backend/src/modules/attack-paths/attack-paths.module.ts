import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttackPath } from './entities/attack-path.entity';
import { AttackPathsController } from './attack-paths.controller';
import { AttackPathsService } from './attack-paths.service';
@Module({ imports: [TypeOrmModule.forFeature([AttackPath])], controllers: [AttackPathsController], providers: [AttackPathsService], exports: [AttackPathsService] })
export class AttackPathsModule {}
