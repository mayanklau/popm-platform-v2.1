import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'user_id', nullable: true }) userId: string;
  @Column({ name: 'organization_id', nullable: true }) organizationId: string;
  @Column() action: string;
  @Column({ nullable: true }) resource: string;
  @Column({ name: 'resource_id', nullable: true }) resourceId: string;
  @Column({ type: 'jsonb', nullable: true }) details: Record<string, any>;
  @Column({ nullable: true, name: 'ip_address' }) ipAddress: string;
  @Column({ nullable: true, name: 'user_agent' }) userAgent: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
