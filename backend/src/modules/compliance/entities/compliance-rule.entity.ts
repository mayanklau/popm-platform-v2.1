import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('compliance_rules')
export class ComplianceRule {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() framework: string;
  @Column({ name: 'rule_id' }) ruleId: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'varchar', default: 'required' }) severity: string;
  @Column({ type: 'varchar', default: 'unknown' }) status: string; // compliant, non_compliant, partially_compliant, not_applicable
  @Column({ type: 'jsonb', nullable: true }) evidence: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'automated_checks' }) automatedChecks: any[];
  @Column({ nullable: true, name: 'last_checked_at' }) lastCheckedAt: Date;
  @Column({ nullable: true, name: 'remediation_steps' }) remediationSteps: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
