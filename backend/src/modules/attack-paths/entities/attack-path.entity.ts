import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('attack_paths')
export class AttackPath {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ name: 'source_asset_id', nullable: true }) sourceAssetId: string;
  @Column({ name: 'target_asset_id', nullable: true }) targetAssetId: string;
  @Column({ type: 'jsonb', nullable: true }) steps: any[];
  @Column({ type: 'jsonb', nullable: true }) vulnerabilities: any[];
  @Column({ type: 'float', default: 0, name: 'risk_score' }) riskScore: number;
  @Column({ type: 'float', default: 0, name: 'exploitability_score' }) exploitabilityScore: number;
  @Column({ type: 'varchar', default: 'active' }) status: string;
  @Column({ type: 'jsonb', nullable: true, name: 'affected_data_types' }) affectedDataTypes: string[];
  @Column({ type: 'jsonb', nullable: true }) mitigations: any[];
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
