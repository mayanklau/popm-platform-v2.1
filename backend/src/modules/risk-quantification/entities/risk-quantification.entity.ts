import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('risk_quantifications')
export class RiskQuantification {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column({ name: 'risk_assessment_id', nullable: true }) riskAssessmentId: string;
  @Column() name: string;
  @Column({ type: 'varchar', default: 'monte_carlo' }) method: string;
  @Column({ type: 'jsonb', nullable: true, name: 'input_parameters' }) inputParameters: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true }) results: Record<string, any>;
  @Column({ type: 'float', default: 0, name: 'expected_loss' }) expectedLoss: number;
  @Column({ type: 'float', default: 0, name: 'var_95' }) var95: number;
  @Column({ type: 'float', default: 0, name: 'var_99' }) var99: number;
  @Column({ type: 'jsonb', nullable: true, name: 'loss_distribution' }) lossDistribution: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'bayesian_network' }) bayesianNetwork: Record<string, any>;
  @Column({ type: 'int', default: 10000 }) simulations: number;
  @Column({ type: 'varchar', default: 'completed' }) status: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
