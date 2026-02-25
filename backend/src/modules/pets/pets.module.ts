import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PetOperation } from './entities/pet-operation.entity';
import { PetsController } from './pets.controller';
import { PetsService } from './pets.service';
@Module({ imports: [TypeOrmModule.forFeature([PetOperation])], controllers: [PetsController], providers: [PetsService], exports: [PetsService] })
export class PetsModule {}
