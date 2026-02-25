import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('privacy_alerts')
export class PrivacyAlert {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() title: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'varchar', default: 'medium' }) severity: string;
  @Column({ type: 'varchar', default: 'privacy_violation' }) type: string;
  @Column({ type: 'varchar', default: 'open' }) status: string;
  @Column({ name: 'source_module', nullable: true }) sourceModule: string;
  @Column({ name: 'asset_id', nullable: true }) assetId: string;
  @Column({ type: 'jsonb', nullable: true }) details: Record<string, any>;
  @Column({ nullable: true }) assignee: string;
  @Column({ nullable: true, name: 'resolved_at' }) resolvedAt: Date;
  @Column({ nullable: true, name: 'resolved_by' }) resolvedBy: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
