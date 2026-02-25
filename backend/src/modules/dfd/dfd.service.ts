import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DataFlowDiagram } from './entities/dfd.entity';

@Injectable()
export class DfdService {
  constructor(@InjectRepository(DataFlowDiagram) private readonly repo: Repository<DataFlowDiagram>) {}

  async create(data: Partial<DataFlowDiagram>) { return this.repo.save(this.repo.create(data)); }
  async findAll(orgId: string) { return this.repo.find({ where: { organizationId: orgId }, order: { updatedAt: 'DESC' } }); }
  async findById(id: string) { const d = await this.repo.findOne({ where: { id } }); if (!d) throw new NotFoundException(); return d; }
  async update(id: string, data: Partial<DataFlowDiagram>) { await this.repo.update(id, data); return this.findById(id); }
  async delete(id: string) { await this.repo.delete(id); }
  async createVersion(id: string) {
    const original = await this.findById(id);
    const newVersion = this.repo.create({ ...original, id: undefined, version: original.version + 1, parentId: original.id, status: 'draft' });
    return this.repo.save(newVersion);
  }
}
