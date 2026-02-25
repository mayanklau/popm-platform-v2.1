import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('dpias')
export class Dpia {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'varchar', default: 'draft' }) status: string;
  @Column({ name: 'processing_activity', nullable: true }) processingActivity: string;
  @Column({ type: 'jsonb', nullable: true }) necessity: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'risk_assessment' }) riskAssessment: any[];
  @Column({ type: 'jsonb', nullable: true }) measures: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'stakeholder_consultation' }) stakeholderConsultation: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'dpo_opinion' }) dpoOpinion: Record<string, any>;
  @Column({ nullable: true }) outcome: string;
  @Column({ name: 'risk_assessment_id', nullable: true }) riskAssessmentId: string;
  @Column({ name: 'ropa_id', nullable: true }) ropaId: string;
  @Column({ nullable: true }) reviewer: string;
  @Column({ nullable: true, name: 'approved_at' }) approvedAt: Date;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
