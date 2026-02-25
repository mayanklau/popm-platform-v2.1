import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3000,
  apiPrefix: process.env.API_PREFIX || 'api/v1',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || 'popm-secret-change-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  encryption: {
    key: process.env.ENCRYPTION_KEY || crypto.randomBytes(32).toString('hex'),
  },
  cors: {
    enabled: true,
    origins: (process.env.CORS_ORIGINS || 'http://localhost:5173').split(','),
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100,
  },
}));
