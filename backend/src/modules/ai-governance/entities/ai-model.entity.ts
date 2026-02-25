import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('ai_models')
export class AiModel {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ nullable: true, name: 'model_type' }) modelType: string;
  @Column({ nullable: true }) version: string;
  @Column({ type: 'varchar', default: 'minimal' }) riskCategory: string; // minimal, limited, high, unacceptable (EU AI Act)
  @Column({ type: 'varchar', default: 'registered' }) status: string;
  @Column({ type: 'jsonb', nullable: true, name: 'training_data_info' }) trainingDataInfo: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'bias_metrics' }) biasMetrics: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'fairness_scores' }) fairnessScores: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'explainability_report' }) explainabilityReport: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'performance_metrics' }) performanceMetrics: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'compliance_checks' }) complianceChecks: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'data_privacy_impact' }) dataPrivacyImpact: Record<string, any>;
  @Column({ nullable: true }) owner: string;
  @Column({ nullable: true }) department: string;
  @Column({ nullable: true, name: 'deployment_env' }) deploymentEnv: string;
  @Column({ name: 'last_audit_date', nullable: true }) lastAuditDate: Date;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
