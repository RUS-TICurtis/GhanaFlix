import { Injectable } from '@nestjs/common';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

/**
 * Zero-native-dependency password hasher using Node.js built-in scrypt.
 * Interface allows swapping to Argon2id in production without touching callers.
 */
@Injectable()
export class PasswordService {
  hash(password: string): string {
    const salt = randomBytes(16).toString('hex');
    const derived = scryptSync(password, salt, 64).toString('hex');
    return `scrypt:${salt}:${derived}`;
  }

  verify(password: string, storedHash: string): boolean {
    const [algo, salt, hex] = storedHash.split(':');
    if (algo !== 'scrypt' || !salt || !hex) return false;
    const expected = Buffer.from(hex, 'hex');
    const actual = scryptSync(password, salt, expected.length);
    return timingSafeEqual(expected, actual);
  }
}
