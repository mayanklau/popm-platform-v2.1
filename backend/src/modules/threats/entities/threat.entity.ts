import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('threat_models')
export class ThreatModel {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ name: 'asset_id', nullable: true }) assetId: string;
  @Column({ type: 'varchar', default: 'STRIDE' }) framework: string; // STRIDE, LINDDUN, MITRE_PANOPTIC, PAF, MITRE_ATLAS
  @Column({ type: 'varchar', default: 'draft' }) status: string;
  @Column({ type: 'jsonb', nullable: true }) threats: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'attack_surface' }) attackSurface: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'trust_boundaries' }) trustBoundaries: any[];
  @Column({ type: 'jsonb', nullable: true }) mitigations: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'data_flows' }) dataFlows: any[];
  @Column({ type: 'float', default: 0, name: 'overall_risk_score' }) overallRiskScore: number;
  @Column({ type: 'int', default: 0, name: 'threat_count' }) threatCount: number;
  @Column({ type: 'int', default: 0, name: 'mitigated_count' }) mitigatedCount: number;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
