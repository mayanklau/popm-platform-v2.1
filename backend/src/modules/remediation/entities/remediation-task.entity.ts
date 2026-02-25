import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('remediation_tasks')
export class RemediationTask {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() title: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'varchar', default: 'open' }) status: string; // open, in_progress, completed, overdue, cancelled
  @Column({ type: 'varchar', default: 'medium' }) priority: string;
  @Column({ nullable: true }) assignee: string;
  @Column({ name: 'source_module', nullable: true }) sourceModule: string;
  @Column({ name: 'source_id', nullable: true }) sourceId: string;
  @Column({ nullable: true, name: 'due_date' }) dueDate: Date;
  @Column({ nullable: true, name: 'completed_at' }) completedAt: Date;
  @Column({ type: 'jsonb', nullable: true }) actions: any[];
  @Column({ type: 'jsonb', nullable: true }) comments: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'ai_recommendations' }) aiRecommendations: string[];
  @Column({ type: 'int', default: 0, name: 'sla_hours' }) slaHours: number;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
