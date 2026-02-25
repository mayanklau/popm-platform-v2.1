import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('insider_risk_alerts')
export class InsiderRiskAlert {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column({ name: 'user_id' }) userId: string;
  @Column({ type: 'varchar' }) alertType: string; // anomalous_access, data_exfiltration, policy_violation, unusual_behavior, privilege_escalation
  @Column({ type: 'varchar', default: 'medium' }) severity: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'jsonb', nullable: true }) indicators: any[];
  @Column({ type: 'float', default: 0, name: 'risk_score' }) riskScore: number;
  @Column({ type: 'varchar', default: 'open' }) status: string;
  @Column({ type: 'jsonb', nullable: true, name: 'behavior_baseline' }) behaviorBaseline: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'anomaly_details' }) anomalyDetails: Record<string, any>;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
