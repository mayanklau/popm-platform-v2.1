import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('data_classifications')
export class DataClassification {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'asset_id' }) assetId: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column({ name: 'data_source' }) dataSource: string;
  @Column({ type: 'varchar', default: 'unclassified' }) level: string; // public, internal, confidential, restricted, top_secret
  @Column({ type: 'jsonb', nullable: true, name: 'pii_findings' }) piiFindings: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'sensitive_patterns' }) sensitivePatterns: any[];
  @Column({ type: 'float', default: 0, name: 'confidence_score' }) confidenceScore: number;
  @Column({ type: 'varchar', default: 'ml' }) method: string; // ml, regex, manual, hybrid
  @Column({ type: 'int', default: 0, name: 'records_scanned' }) recordsScanned: number;
  @Column({ type: 'int', default: 0, name: 'pii_count' }) piiCount: number;
  @Column({ type: 'jsonb', nullable: true, name: 'data_categories' }) dataCategories: string[];
  @Column({ type: 'jsonb', nullable: true }) jurisdictions: string[];
  @Column({ type: 'varchar', default: 'pending' }) status: string;
  @Column({ name: 'scan_job_id', nullable: true }) scanJobId: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
