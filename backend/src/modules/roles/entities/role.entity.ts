import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) name: string;
  @Column({ nullable: true }) description: string;
  @Column('simple-array', { nullable: true }) permissions: string[];
  @Column({ default: true, name: 'is_active' }) isActive: boolean;
  @Column({ default: false, name: 'is_system' }) isSystem: boolean;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
