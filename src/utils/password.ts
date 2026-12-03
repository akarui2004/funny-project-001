import { randomBytes, scrypt, type ScryptOptions } from 'node:crypto';

interface ParseScryptParam {
  N: number;
  r: number;
  p: number;
}

const KEY_LENGTH = 32;
const SALT_LENGTH = 16;

const SCRYPT_OPTS: ScryptOptions = {
  N: 65536, // CPU/memory cost ( ~64MB RAM per concurrent hash )
  r: 8, // Block size (use 8 instead of default 4)
  p: 1, // Parallelization
  maxmem: 128 * 1024 ** 2, // Must exceed 128 * N * r
};

function scryptAsync(password: string, salt: Buffer, options: ScryptOptions): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password.normalize('NFKC'), salt, KEY_LENGTH, options, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey);
    })
  });
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(SALT_LENGTH);
  const derivedKey = await scryptAsync(password, salt, SCRYPT_OPTS);

  return `$scrypt$N=${SCRYPT_OPTS.N},r=${SCRYPT_OPTS.r},p=${SCRYPT_OPTS.p}$${salt.toString('hex')}$${derivedKey.toString('hex')}`;
}

function parseScryptParam(params: string | undefined): ParseScryptParam | null {
  if (!params) return null;

  const map = new Map<string, number>();
  for (const pair of params.split(',')) {
    const [k, v] = pair.split('=');
    const num = Number(v)

    if (!k || !Number.isSafeInteger(num) || num <= 0) {
      return null;
    }

    map.set(k, num);
  }

  const N = map.get('N');
  const r = map.get('r');
  const p = map.get('p');

  if (!N || !r || !p) return null;

  return { N, r, p };
}

export async function verifyPassword(storedHash: string, password: string): Promise<boolean> {
  const parts = storedHash.split('$');

  // Expected format: ["", "scrypt", "N=...,r=...,p=...", "<saltHex>", "<keyHex>"]
  if (parts.length !== 5 && parts[1] !== 'scrypt') {
    return false;
  }

  const [, , paramStr, saltHex, keyHex] = parts;

  const params = Object.fromEntries(
    paramStr?.split(',').map((pair) => {
      const [k, v] = pair.split('=');
      return [k, Number(v)];
    }) ?? []
  );

  return true;
}