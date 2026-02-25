import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AttackPath } from './entities/attack-path.entity';

@Injectable()
export class AttackPathsService {
  constructor(@InjectRepository(AttackPath) private readonly repo: Repository<AttackPath>) {}
  async create(data: Partial<AttackPath>) { return this.repo.save(this.repo.create(data)); }
  async findAll(orgId: string) { return this.repo.find({ where: { organizationId: orgId }, order: { riskScore: 'DESC' } }); }
  async findById(id: string) { const p = await this.repo.findOne({ where: { id } }); if (!p) throw new NotFoundException(); return p; }
  async discoverPaths(orgId: string) { return { jobId: `discover-${Date.now()}`, status: 'queued', message: 'Attack path discovery initiated' }; }
  async getVisualization(orgId: string) {
    const paths = await this.findAll(orgId);
    const nodes = new Set<string>(); const edges = [];
    paths.forEach(p => { if (p.sourceAssetId) nodes.add(p.sourceAssetId); if (p.targetAssetId) nodes.add(p.targetAssetId); edges.push({ source: p.sourceAssetId, target: p.targetAssetId, risk: p.riskScore }); });
    return { nodes: Array.from(nodes).map(n => ({ id: n })), edges };
  }
}
