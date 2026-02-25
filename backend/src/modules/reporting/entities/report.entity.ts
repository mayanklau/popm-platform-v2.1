import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('reports')
export class Report {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() name: string;
  @Column({ type: 'varchar', default: 'executive_summary' }) type: string;
  @Column({ type: 'varchar', default: 'generated' }) status: string;
  @Column({ type: 'jsonb', nullable: true }) data: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true }) filters: Record<string, any>;
  @Column({ nullable: true, name: 'generated_by' }) generatedBy: string;
  @Column({ nullable: true }) format: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
