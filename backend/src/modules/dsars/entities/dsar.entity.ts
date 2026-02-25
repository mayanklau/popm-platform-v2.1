import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('dsars')
export class Dsar {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column({ name: 'request_type' }) requestType: string; // access, deletion, rectification, portability, objection, restriction
  @Column({ name: 'subject_name' }) subjectName: string;
  @Column({ name: 'subject_email' }) subjectEmail: string;
  @Column({ nullable: true, name: 'subject_id' }) subjectId: string;
  @Column({ type: 'varchar', default: 'received' }) status: string; // received, verified, in_progress, completed, rejected, overdue
  @Column({ type: 'varchar', default: 'normal' }) priority: string;
  @Column({ type: 'text', nullable: true }) description: string;
  @Column({ type: 'jsonb', nullable: true, name: 'affected_systems' }) affectedSystems: string[];
  @Column({ type: 'jsonb', nullable: true, name: 'verification_details' }) verificationDetails: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true, name: 'fulfillment_log' }) fulfillmentLog: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'response_data' }) responseData: Record<string, any>;
  @Column({ nullable: true }) assignee: string;
  @Column({ name: 'due_date' }) dueDate: Date;
  @Column({ name: 'completed_at', nullable: true }) completedAt: Date;
  @Column({ type: 'int', default: 30, name: 'sla_days' }) slaDays: number;
  @Column({ nullable: true }) jurisdiction: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
