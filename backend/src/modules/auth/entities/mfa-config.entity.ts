import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('mfa_configurations')
export class MfaConfiguration {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'user_id' }) userId: string;
  @Column({ type: 'varchar', default: 'totp' }) method: string;
  @Column({ name: 'secret_key', nullable: true }) secretKey: string;
  @Column({ default: false }) isVerified: boolean;
  @Column({ default: true }) isEnabled: boolean;
  @Column('simple-array', { nullable: true }) backupCodes: string[];
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
