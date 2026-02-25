import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsentRecord, CookieScan } from './entities/consent-record.entity';
import { CookieConsentController } from './cookie-consent.controller';
import { CookieConsentService } from './cookie-consent.service';
@Module({ imports: [TypeOrmModule.forFeature([ConsentRecord, CookieScan])], controllers: [CookieConsentController], providers: [CookieConsentService], exports: [CookieConsentService] })
export class CookieConsentModule {}
