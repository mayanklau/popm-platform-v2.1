import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinTable, OneToMany } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) email: string;
  @Column({ name: 'password_hash' }) passwordHash: string;
  @Column({ name: 'first_name' }) firstName: string;
  @Column({ name: 'last_name' }) lastName: string;
  @Column({ nullable: true }) phone: string;
  @Column({ nullable: true }) avatar: string;
  @Column({ name: 'organization_id', nullable: true }) organizationId: string;
  @Column({ default: 'active' }) status: string;
  @Column({ default: false, name: 'mfa_enabled' }) mfaEnabled: boolean;
  @Column({ name: 'last_login_at', nullable: true }) lastLoginAt: Date;
  @Column({ default: 0, name: 'failed_login_attempts' }) failedLoginAttempts: number;
  @Column({ name: 'locked_until', nullable: true }) lockedUntil: Date;
  @Column('simple-array', { nullable: true }) roles: string[];
  @Column('simple-array', { nullable: true }) permissions: string[];
  @Column({ type: 'jsonb', nullable: true }) preferences: Record<string, any>;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
