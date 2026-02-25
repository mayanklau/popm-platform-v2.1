import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('risk_assessments')
export class RiskAssessment {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ name: 'asset_id', nullable: true }) assetId: string;
  @Column({ type: 'varchar', default: 'draft' }) status: string; // draft, in_progress, completed, approved
  @Column({ type: 'varchar', default: 'pia' }) assessmentType: string; // pia, dpia, risk_analysis, gap_analysis
  @Column({ nullable: true }) framework: string;
  @Column({ type: 'float', default: 0, name: 'inherent_risk_score' }) inherentRiskScore: number;
  @Column({ type: 'float', default: 0, name: 'residual_risk_score' }) residualRiskScore: number;
  @Column({ type: 'float', default: 0, name: 'likelihood_score' }) likelihoodScore: number;
  @Column({ type: 'float', default: 0, name: 'impact_score' }) impactScore: number;
  @Column({ type: 'varchar', default: 'medium', name: 'risk_level' }) riskLevel: string;
  @Column({ type: 'jsonb', nullable: true }) controls: any[];
  @Column({ type: 'jsonb', nullable: true }) findings: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'gap_analysis' }) gapAnalysis: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'risk_matrix' }) riskMatrix: Record<string, any>;
  @Column({ nullable: true }) reviewer: string;
  @Column({ nullable: true }) approver: string;
  @Column({ nullable: true, name: 'approved_at' }) approvedAt: Date;
  @Column({ nullable: true, name: 'next_review_date' }) nextReviewDate: Date;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
