import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('vendors')
export class Vendor {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ nullable: true }) category: string;
  @Column({ type: 'varchar', default: 'active' }) status: string;
  @Column({ type: 'float', default: 0, name: 'risk_score' }) riskScore: number;
  @Column({ type: 'varchar', default: 'low', name: 'risk_tier' }) riskTier: string;
  @Column({ type: 'jsonb', nullable: true, name: 'data_shared' }) dataShared: string[];
  @Column({ type: 'jsonb', nullable: true }) certifications: string[];
  @Column({ type: 'jsonb', nullable: true, name: 'contract_details' }) contractDetails: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'privacy_assessment' }) privacyAssessment: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'security_assessment' }) securityAssessment: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'sub_processors' }) subProcessors: any[];
  @Column({ nullable: true }) country: string;
  @Column({ nullable: true, name: 'dpa_status' }) dpaStatus: string;
  @Column({ name: 'last_assessment_date', nullable: true }) lastAssessmentDate: Date;
  @Column({ name: 'next_review_date', nullable: true }) nextReviewDate: Date;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
