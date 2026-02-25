import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';

@Entity('assets')
export class Asset {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ type: 'varchar', default: 'database' }) type: string; // database, server, application, cloud_service, endpoint, api, file_storage
  @Column({ nullable: true }) description: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column({ nullable: true }) owner: string;
  @Column({ nullable: true }) department: string;
  @Column({ type: 'varchar', default: 'unknown' }) environment: string; // production, staging, development
  @Column({ type: 'varchar', default: 'unknown' }) classification: string; // public, internal, confidential, restricted
  @Column({ type: 'varchar', default: 'active' }) status: string;
  @Column({ type: 'jsonb', nullable: true }) metadata: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'network_info' }) networkInfo: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'data_types' }) dataTypes: string[];
  @Column({ type: 'jsonb', nullable: true, name: 'pii_types' }) piiTypes: string[];
  @Column({ nullable: true, name: 'cloud_provider' }) cloudProvider: string; // aws, azure, gcp
  @Column({ nullable: true }) region: string;
  @Column({ type: 'float', default: 0, name: 'risk_score' }) riskScore: number;
  @Column({ type: 'jsonb', nullable: true }) tags: string[];
  @Column({ name: 'last_scanned_at', nullable: true }) lastScannedAt: Date;
  @Column({ name: 'discovery_method', nullable: true }) discoveryMethod: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
