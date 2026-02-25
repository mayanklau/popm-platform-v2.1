import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('pet_operations')
export class PetOperation {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column({ name: 'asset_id', nullable: true }) assetId: string;
  @Column() technique: string; // k_anonymity, l_diversity, t_closeness, differential_privacy, synthetic_data, encryption, tokenization
  @Column({ type: 'jsonb', nullable: true }) parameters: Record<string, any>;
  @Column({ type: 'jsonb', nullable: true }) results: Record<string, any>;
  @Column({ type: 'float', default: 0, name: 'privacy_score' }) privacyScore: number;
  @Column({ type: 'float', default: 0, name: 'utility_score' }) utilityScore: number;
  @Column({ type: 'int', default: 0, name: 'records_processed' }) recordsProcessed: number;
  @Column({ type: 'varchar', default: 'completed' }) status: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}
