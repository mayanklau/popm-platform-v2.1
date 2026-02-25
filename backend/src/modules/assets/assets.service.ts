import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, In } from 'typeorm';
import { Asset } from './entities/asset.entity';
import { CreateAssetDto, UpdateAssetDto, AssetFilterDto, ScanAssetsDto } from './dto/asset.dto';

@Injectable()
export class AssetsService {
  private readonly logger = new Logger(AssetsService.name);

  constructor(@InjectRepository(Asset) private readonly assetRepo: Repository<Asset>) {}

  async create(dto: CreateAssetDto): Promise<Asset> {
    const asset = this.assetRepo.create(dto);
    const saved = await this.assetRepo.save(asset);
    this.logger.log(`Asset created: ${saved.name} (${saved.id})`);
    return saved;
  }

  async findAll(filter: AssetFilterDto) {
    const { page = 1, limit = 20, search, ...where } = filter;
    const qb = this.assetRepo.createQueryBuilder('asset');
    
    if (search) qb.andWhere('(asset.name ILIKE :search OR asset.description ILIKE :search)', { search: `%${search}%` });
    if (where.type) qb.andWhere('asset.type = :type', { type: where.type });
    if (where.environment) qb.andWhere('asset.environment = :env', { env: where.environment });
    if (where.classification) qb.andWhere('asset.classification = :cls', { cls: where.classification });
    if (where.cloudProvider) qb.andWhere('asset.cloudProvider = :cp', { cp: where.cloudProvider });
    if (where.status) qb.andWhere('asset.status = :status', { status: where.status });

    const [data, total] = await qb.skip((page - 1) * limit).take(limit).orderBy('asset.createdAt', 'DESC').getManyAndCount();
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string): Promise<Asset> {
    const asset = await this.assetRepo.findOne({ where: { id } });
    if (!asset) throw new NotFoundException(`Asset ${id} not found`);
    return asset;
  }

  async update(id: string, dto: UpdateAssetDto): Promise<Asset> {
    await this.findById(id);
    await this.assetRepo.update(id, dto);
    return this.findById(id);
  }

  async remove(id: string): Promise<void> {
    await this.findById(id);
    await this.assetRepo.delete(id);
  }

  async scanAssets(dto: ScanAssetsDto): Promise<{ jobId: string; status: string }> {
    this.logger.log(`Starting asset scan for provider: ${dto.provider}`);
    // In production, this would enqueue a Bull job for async scanning
    return { jobId: `scan-${Date.now()}`, status: 'queued' };
  }

  async getAssetStats(organizationId: string) {
    const total = await this.assetRepo.count({ where: { organizationId } });
    const byType = await this.assetRepo.createQueryBuilder('a')
      .select('a.type, COUNT(*) as count').where('a.organizationId = :orgId', { orgId: organizationId })
      .groupBy('a.type').getRawMany();
    const byRisk = await this.assetRepo.createQueryBuilder('a')
      .select(`CASE WHEN a.risk_score >= 8 THEN 'critical' WHEN a.risk_score >= 6 THEN 'high' WHEN a.risk_score >= 4 THEN 'medium' ELSE 'low' END as level, COUNT(*) as count`)
      .where('a.organizationId = :orgId', { orgId: organizationId })
      .groupBy('level').getRawMany();
    return { total, byType, byRisk };
  }
}
