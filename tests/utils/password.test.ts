import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { scryptSync } from 'node:crypto';
import { hashPassword, verifyPassword } from 'src/utils/password';

describe('Password Hashing & Verification', () => {
  describe('hashPassword', () => {
    it('returns a properly formatted $scrypt$ PHC string', async () => {
      const hash = await hashPassword('CorrectHorseBatteryStaple!');
      const parts = hash.split('$');

      assert.equal(parts.length, 5);
      assert.equal(parts[0], '');
      assert.equal(parts[1], 'scrypt');
      assert.equal(parts[2], 'N=65536,r=8,p=1');
      assert.match(parts[3]!, /^[0-9a-f]{32}$/); // 16 bytes = 32 hex chars
      assert.match(parts[4]!, /^[0-9a-f]{64}$/); // 32 bytes = 64 hex chars
    });

    it('generates unique salts and hashes for identical passwords', async () => {
      const password = 'SamePassword123!';
      const hash1 = await hashPassword(password);
      const hash2 = await hashPassword(password);

      assert.notEqual(hash1, hash2);
      assert.equal(await verifyPassword(hash1, password), true);
      assert.equal(await verifyPassword(hash2, password), true);
    });
  });

  describe('verifyPassword - valid cases', () => {
    it('returns true for a matching password and false for a wrong password', async () => {
      const hash = await hashPassword('MySecretPassword#2026');

      assert.equal(await verifyPassword(hash, 'MySecretPassword#2026'), true);
      assert.equal(await verifyPassword(hash, 'mysecretpassword#2026'), false);
      assert.equal(await verifyPassword(hash, 'MySecretPassword#2025'), false);
      assert.equal(await verifyPassword(hash, ''), false);
    });

    it('handles empty password string if hashed', async () => {
      const hash = await hashPassword('');

      assert.equal(await verifyPassword(hash, ''), true);
      assert.equal(await verifyPassword(hash, ' '), false);
    });

    it('normalizes Unicode passwords consistently (NFC vs NFD)', async () => {
      const nfcPassword = 'caf\u00e9'; // "café" single code point
      const nfdPassword = 'cafe\u0301'; // "cafe" + combining acute accent

      const hash = await hashPassword(nfcPassword);
      assert.equal(await verifyPassword(hash, nfdPassword), true);
    });

    it('handles long passwords, emojis, and special characters', async () => {
      const longPassword = '🔐'.repeat(50) + 'aB3$!@#%^&*()_+-=[]{}|;:,.<>?';
      const hash = await hashPassword(longPassword);

      assert.equal(await verifyPassword(hash, longPassword), true);
      assert.equal(await verifyPassword(hash, longPassword + 'x'), false);
    });

    it('verifies hashes created with different historical scrypt cost parameters', async () => {
      const saltHex = '0123456789abcdef0123456789abcdef';
      const derived = scryptSync('legacy-pass', Buffer.from(saltHex, 'hex'), 32, {
        N: 1024,
        r: 8,
        p: 1,
      });
      const legacyHash = `$scrypt$N=1024,r=8,p=1$${saltHex}$${derived.toString('hex')}`;

      assert.equal(await verifyPassword(legacyHash, 'legacy-pass'), true);
      assert.equal(await verifyPassword(legacyHash, 'wrong-pass'), false);
    });
  });

  describe('verifyPassword - malformed & edge-case storedHash inputs', () => {
    const validSalt = 'bdf31120a0916322c6235b5732ea2b81';
    const validKey = 'd8ffdd222bed8b13ce41d6a5daf9519de9d0db46cfbc8d14f0d5cf47b185c89c';

    it('returns false when storedHash is empty or missing segments', async () => {
      assert.equal(await verifyPassword('', 'password'), false);
      assert.equal(await verifyPassword('invalid-hash', 'password'), false);
      assert.equal(await verifyPassword(`$scrypt$N=1024,r=8,p=1$${validSalt}`, 'password'), false);
      assert.equal(await verifyPassword(`$scrypt$N=1024,r=8,p=1$${validSalt}$${validKey}$extra`, 'password'), false);
    });

    it('returns false when algorithm identifier is not scrypt', async () => {
      // Remember to fix `&&` -> `||` on line 66 of password.ts so this passes!
      const wrongAlgo = `$argon2id$N=1024,r=8,p=1$${validSalt}$${validKey}`;
      assert.equal(await verifyPassword(wrongAlgo, 'password'), false);
    });

    it('returns false when parameters are missing or malformed', async () => {
      assert.equal(await verifyPassword(`$scrypt$$${validSalt}$${validKey}`, 'password'), false);
      assert.equal(await verifyPassword(`$scrypt$N=1024,r=8$${validSalt}$${validKey}`, 'password'), false);
      assert.equal(await verifyPassword(`$scrypt$N=abc,r=8,p=1$${validSalt}$${validKey}`, 'password'), false);
      assert.equal(await verifyPassword(`$scrypt$N=0,r=8,p=1$${validSalt}$${validKey}`, 'password'), false);
      assert.equal(await verifyPassword(`$scrypt$N=-1024,r=8,p=1$${validSalt}$${validKey}`, 'password'), false);
      assert.equal(await verifyPassword(`$scrypt$N=1024.5,r=8,p=1$${validSalt}$${validKey}`, 'password'), false);
      assert.equal(await verifyPassword(`$scrypt$=1024,r=8,p=1$${validSalt}$${validKey}`, 'password'), false);
    });

    it('returns false when salt or key hex is empty or truncated', async () => {
      assert.equal(await verifyPassword(`$scrypt$N=1024,r=8,p=1$$${validKey}`, 'password'), false);
      assert.equal(await verifyPassword(`$scrypt$N=1024,r=8,p=1$${validSalt}$`, 'password'), false);

      // Truncated key (30 bytes instead of 32 bytes)
      const shortKey = validKey.slice(0, 60);
      assert.equal(await verifyPassword(`$scrypt$N=1024,r=8,p=1$${validSalt}$${shortKey}`, 'password'), false);
    });

    it('rejects when scrypt receives invalid parameters like non-power-of-2 N', async () => {
      // Covers the `if (error) reject(error)` branch in scryptAsync
      const invalidNHash = `$scrypt$N=1000,r=8,p=1$${validSalt}$${validKey}`;
      await assert.rejects(
        () => verifyPassword(invalidNHash, 'password'),
        /Invalid scrypt param/i
      );
    });
  });
});
