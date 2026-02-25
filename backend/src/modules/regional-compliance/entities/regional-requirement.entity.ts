import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('regional_requirements')
export class RegionalRequirement {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() jurisdiction: string;
  @Column() regulation: string;
  @Column({ name: 'requirement_id' }) requirementId: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'varchar', default: 'unknown' }) status: string;
  @Column({ type: 'jsonb', nullable: true }) evidence: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'specific_requirements' }) specificRequirements: any[];
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
