import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Policy } from './entities/policy.entity';

@Injectable()
export class PoliciesService {
  constructor(@InjectRepository(Policy) private readonly repo: Repository<Policy>) {}
  async create(data: Partial<Policy>) { return this.repo.save(this.repo.create(data)); }
  async findAll(orgId: string) { return this.repo.find({ where: { organizationId: orgId }, order: { updatedAt: 'DESC' } }); }
  async findById(id: string) { const p = await this.repo.findOne({ where: { id } }); if (!p) throw new NotFoundException(); return p; }
  async update(id: string, data: Partial<Policy>) { await this.repo.update(id, data); return this.findById(id); }
  async delete(id: string) { await this.repo.delete(id); }
  async mapToFramework(id: string, framework: string, controls: any[]) {
    const policy = await this.findById(id);
    const mappings = policy.frameworkMappings || [];
    mappings.push({ framework, controls, mappedAt: new Date() });
    return this.update(id, { frameworkMappings: mappings });
  }
}
