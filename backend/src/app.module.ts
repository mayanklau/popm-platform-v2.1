import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';

// Config
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import redisConfig from './config/redis.config';

// TIER 1: Foundation
import { AuthModule } from './modules/auth/auth.module';

// TIER 2: Discovery & Mapping
import { AssetsModule } from './modules/assets/assets.module';
import { ClassificationsModule } from './modules/classifications/classifications.module';
import { DfdModule } from './modules/dfd/dfd.module';
import { RopaModule } from './modules/ropa/ropa.module';

// TIER 3: Analysis & Assessment
import { ThreatsModule } from './modules/threats/threats.module';
import { RisksModule } from './modules/risks/risks.module';
import { RiskQuantificationModule } from './modules/risk-quantification/risk-quantification.module';
import { AttackPathsModule } from './modules/attack-paths/attack-paths.module';
import { DpiaModule } from './modules/dpia/dpia.module';

// TIER 3.5: AI & Privacy Enhancement
import { AiGovernanceModule } from './modules/ai-governance/ai-governance.module';
import { PetsModule } from './modules/pets/pets.module';

// TIER 4: Governance & Compliance
import { PoliciesModule } from './modules/policies/policies.module';
import { ComplianceModule } from './modules/compliance/compliance.module';
import { RegionalComplianceModule } from './modules/regional-compliance/regional-compliance.module';

// TIER 4.5: Risk & Consent Management
import { VendorsModule } from './modules/vendors/vendors.module';
import { DsarsModule } from './modules/dsars/dsars.module';
import { CookieConsentModule } from './modules/cookie-consent/cookie-consent.module';

// TIER 5: Operations
import { MonitoringModule } from './modules/monitoring/monitoring.module';
import { RemediationModule } from './modules/remediation/remediation.module';
import { ReportingModule } from './modules/reporting/reporting.module';

// TIER 5.5: Threat Detection
import { InsiderRiskModule } from './modules/insider-risk/insider-risk.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, redisConfig],
      envFilePath: ['.env.local', '.env'],
    }),

    // Database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('database.host'),
        port: configService.get('database.port'),
        username: configService.get('database.username'),
        password: configService.get('database.password'),
        database: configService.get('database.database'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: configService.get('app.nodeEnv') !== 'production',
        logging: configService.get('app.nodeEnv') === 'development',
      }),
      inject: [ConfigService],
    }),

    // Rate limiting
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),

    // Scheduled tasks
    ScheduleModule.forRoot(),

    // ===== APPLICATION MODULES (23 Total) =====
    // TIER 1: Foundation
    AuthModule,
    // TIER 2: Discovery & Mapping
    AssetsModule,
    ClassificationsModule,
    DfdModule,
    RopaModule,
    // TIER 3: Analysis & Assessment
    ThreatsModule,
    RisksModule,
    RiskQuantificationModule,
    AttackPathsModule,
    DpiaModule,
    // TIER 3.5: AI & Privacy Enhancement
    AiGovernanceModule,
    PetsModule,
    // TIER 4: Governance & Compliance
    PoliciesModule,
    ComplianceModule,
    RegionalComplianceModule,
    // TIER 4.5: Risk & Consent Management
    VendorsModule,
    DsarsModule,
    CookieConsentModule,
    // TIER 5: Operations
    MonitoringModule,
    RemediationModule,
    ReportingModule,
    // TIER 5.5: Threat Detection
    InsiderRiskModule,
  ],
})
export class AppModule {}
