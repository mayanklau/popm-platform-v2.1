import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dpia } from './entities/dpia.entity';

@Injectable()
export class DpiaService {
  constructor(@InjectRepository(Dpia) private readonly repo: Repository<Dpia>) {}
  async create(data: Partial<Dpia>) { return this.repo.save(this.repo.create(data)); }
  async findAll(orgId: string) { return this.repo.find({ where: { organizationId: orgId }, order: { createdAt: 'DESC' } }); }
  async findById(id: string) { const d = await this.repo.findOne({ where: { id } }); if (!d) throw new NotFoundException(); return d; }
  async update(id: string, data: Partial<Dpia>) { await this.repo.update(id, data); return this.findById(id); }
  async autoGenerate(orgId: string, ropaId: string) {
    return this.create({ organizationId: orgId, ropaId, name: `Auto-DPIA from ROPA ${ropaId}`, status: 'draft', necessity: { proportionality: 'pending', legitimacy: 'pending' } });
  }
}
