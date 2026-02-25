import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('ropa_records')
export class RopaRecord {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column({ name: 'processing_activity' }) processingActivity: string;
  @Column({ nullable: true }) purpose: string;
  @Column({ type: 'jsonb', nullable: true, name: 'legal_basis' }) legalBasis: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'data_categories' }) dataCategories: string[];
  @Column({ type: 'jsonb', nullable: true, name: 'data_subjects' }) dataSubjects: string[];
  @Column({ type: 'jsonb', nullable: true }) recipients: string[];
  @Column({ type: 'jsonb', nullable: true, name: 'third_country_transfers' }) thirdCountryTransfers: any[];
  @Column({ nullable: true, name: 'retention_period' }) retentionPeriod: string;
  @Column({ type: 'jsonb', nullable: true, name: 'technical_measures' }) technicalMeasures: string[];
  @Column({ type: 'jsonb', nullable: true, name: 'organizational_measures' }) organizationalMeasures: string[];
  @Column({ nullable: true, name: 'dpo_contact' }) dpoContact: string;
  @Column({ nullable: true, name: 'controller_name' }) controllerName: string;
  @Column({ type: 'varchar', default: 'active' }) status: string;
  @Column({ name: 'dfd_id', nullable: true }) dfdId: string;
  @Column({ name: 'last_review_date', nullable: true }) lastReviewDate: Date;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
