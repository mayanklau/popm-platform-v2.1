import * as crypto from 'crypto';

export class CryptoUtil {
  static generateId(): string {
    return crypto.randomUUID();
  }

  static hashData(data: string, algorithm = 'sha256'): string {
    return crypto.createHash(algorithm).update(data).digest('hex');
  }

  static encrypt(text: string, key: string): { iv: string; encrypted: string } {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv('aes-256-gcm', Buffer.from(key, 'hex'), iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return { iv: iv.toString('hex'), encrypted };
  }

  static decrypt(encrypted: string, key: string, iv: string): string {
    const decipher = crypto.createDecipheriv('aes-256-gcm', Buffer.from(key, 'hex'), Buffer.from(iv, 'hex'));
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  }

  static generateApiKey(): string {
    return `popm_${crypto.randomBytes(32).toString('hex')}`;
  }
}
