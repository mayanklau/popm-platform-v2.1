import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('consent_records')
export class ConsentRecord {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column({ name: 'domain' }) domain: string;
  @Column({ name: 'visitor_id', nullable: true }) visitorId: string;
  @Column({ type: 'jsonb', nullable: true }) preferences: Record<string, boolean>;
  @Column({ type: 'varchar', default: 'active' }) status: string;
  @Column({ nullable: true }) jurisdiction: string;
  @Column({ nullable: true, name: 'ip_country' }) ipCountry: string;
  @Column({ nullable: true, name: 'consent_version' }) consentVersion: string;
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
}

@Entity('cookie_scans')
export class CookieScan {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ name: 'organization_id' }) organizationId: string;
  @Column() domain: string;
  @Column({ type: 'jsonb', nullable: true }) cookies: any[];
  @Column({ type: 'int', default: 0, name: 'total_cookies' }) totalCookies: number;
  @Column({ type: 'jsonb', nullable: true, name: 'by_category' }) byCategory: Record<string, number>;
  @Column({ type: 'jsonb', nullable: true, name: 'third_party_cookies' }) thirdPartyCookies: any[];
  @CreateDateColumn({ name: 'scanned_at' }) scannedAt: Date;
}
