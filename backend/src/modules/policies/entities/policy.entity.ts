import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('policies')
export class Policy {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() name: string;
  @Column({ type: 'text', nullable: true }) content: string;
  @Column({ type: 'varchar', default: 'privacy' }) category: string;
  @Column({ type: 'varchar', default: 'draft' }) status: string;
  @Column({ type: 'int', default: 1 }) version: number;
  @Column({ type: 'jsonb', nullable: true, name: 'framework_mappings' }) frameworkMappings: any[];
  @Column({ type: 'jsonb', nullable: true }) controls: any[];
  @Column({ nullable: true }) owner: string;
  @Column({ nullable: true }) approver: string;
  @Column({ nullable: true, name: 'effective_date' }) effectiveDate: Date;
  @Column({ nullable: true, name: 'review_date' }) reviewDate: Date;
  @Column({ type: 'jsonb', nullable: true }) tags: string[];
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
