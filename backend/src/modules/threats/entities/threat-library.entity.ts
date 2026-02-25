import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('threat_library')
export class ThreatLibraryItem {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column() category: string; // spoofing, tampering, repudiation, info_disclosure, denial_of_service, elevation_of_privilege
  @Column() framework: string;
  @Column({ type: 'varchar', default: 'medium' }) severity: string;
  @Column({ type: 'jsonb', nullable: true }) mitigations: string[];
  @Column({ type: 'jsonb', nullable: true }) indicators: string[];
  @Column({ type: 'jsonb', nullable: true, name: 'applicable_asset_types' }) applicableAssetTypes: string[];
  @Column({ nullable: true }) industry: string;
  @Column({ type: 'jsonb', nullable: true, name: 'compliance_references' }) complianceReferences: string[];
}
