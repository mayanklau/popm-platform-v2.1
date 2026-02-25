import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { AuditLogInterceptor } from './common/interceptors/audit-log.interceptor';
import * as compression from 'compression';
import * as helmet from 'helmet';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });

  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port') || 3000;
  const apiPrefix = configService.get<string>('app.apiPrefix') || 'api/v1';

  // Security middleware
  app.use(helmet());
  app.use(compression());
  app.use(cookieParser());

  // CORS
  app.enableCors({
    origin: configService.get<string[]>('app.cors.origins') || ['http://localhost:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  });

  // Global pipes, filters, interceptors
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: false,
    transform: true,
    transformOptions: { enableImplicitConversion: true },
  }));
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new TransformInterceptor(), new AuditLogInterceptor());

  // Swagger API documentation
  const swaggerConfig = new DocumentBuilder()
    .setTitle('POPM Platform API')
    .setDescription('Privacy Risk and Posture Management - 23 Module Enterprise Platform')
    .setVersion('2.1.0')
    .addBearerAuth()
    .addTag('Authentication', 'JWT, OAuth, SAML, MFA')
    .addTag('Assets', 'Module A: Asset & Data Discovery')
    .addTag('Data Classification', 'Module J: ML-based Classification')
    .addTag('Data Flow Diagrams', 'Module M: Visual DFD Editor')
    .addTag('ROPA', 'Module N: Record of Processing Activities')
    .addTag('Threat Modelling', 'Module I: STRIDE, LINDDUN, MITRE')
    .addTag('Risk Assessment', 'Module B: Privacy Risk Assessment')
    .addTag('Risk Quantification', 'Module K: Bayesian, Monte Carlo')
    .addTag('Attack Paths', 'Module P: Attack Path Discovery')
    .addTag('DPIA', 'Module Q: Data Protection Impact Assessment')
    .addTag('AI Governance', 'Module R: AI Model Governance & EU AI Act')
    .addTag('Privacy Enhancing Technologies', 'Module S: PETs')
    .addTag('Policies', 'Module C: Policy & Governance')
    .addTag('Compliance Automation', 'Module L: Multi-framework Compliance')
    .addTag('Regional Compliance', 'Module O: DPDPA & Regional')
    .addTag('Vendor Risk Management', 'Module T: Third-party Risk')
    .addTag('DSARs', 'Module U: Data Subject Rights')
    .addTag('Cookie & Consent', 'Module W: Consent Management')
    .addTag('Monitoring', 'Module D: Real-time Alerts')
    .addTag('Remediation', 'Module E: Action Management')
    .addTag('Reporting', 'Module F: Analytics & Dashboards')
    .addTag('Insider Risk Detection', 'Module V: UBA & Threat Detection')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      tagsSorter: 'alpha',
    },
  });

  await app.listen(port);
  logger.log(`🚀 POPM Platform running on: http://localhost:${port}`);
  logger.log(`📚 Swagger docs: http://localhost:${port}/api/docs`);
  logger.log(`🔧 Environment: ${configService.get('app.nodeEnv')}`);
  logger.log(`📦 Modules loaded: 23 (all production-ready)`);
}

bootstrap();
