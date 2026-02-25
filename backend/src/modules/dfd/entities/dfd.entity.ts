import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('data_flow_diagrams')
export class DataFlowDiagram {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ type: 'int', default: 1 }) version: number;
  @Column({ type: 'varchar', default: 'draft' }) status: string;
  @Column({ type: 'jsonb', nullable: true }) nodes: any[];
  @Column({ type: 'jsonb', nullable: true }) edges: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'trust_boundaries' }) trustBoundaries: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'external_entities' }) externalEntities: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'data_stores' }) dataStores: any[];
  @Column({ type: 'jsonb', nullable: true }) processes: any[];
  @Column({ type: 'jsonb', nullable: true, name: 'canvas_state' }) canvasState: Record<string, any>;
  @Column({ nullable: true, name: 'parent_id' }) parentId: string;
  @Column({ type: 'jsonb', nullable: true }) collaborators: string[];
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
