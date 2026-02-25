import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
@Entity('organizations')
export class Organization {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ nullable: true }) industry: string;
  @Column({ nullable: true }) size: string;
  @Column({ nullable: true }) country: string;
  @Column({ type: 'jsonb', nullable: true }) jurisdictions: string[];
  @Column({ type: 'jsonb', nullable: true }) frameworks: string[];
  @Column({ type: 'jsonb', nullable: true }) settings: Record<string, any>;
  @Column({ type: 'varchar', default: 'active' }) status: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
