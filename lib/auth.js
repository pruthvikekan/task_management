import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'df7a28cfd84d6b63d76e48ab8d5a1b5c';

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function base64url(arr) {
  const binary = String.fromCharCode(...arr);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function debase64url(str) {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  const binary = atob(base64);
  const arr = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    arr[i] = binary.charCodeAt(i);
  }
  return arr;
}

/**
 * Generate a JWT token (HS256) using Web Crypto API.
 * @param {object} payload - The token payload.
 * @param {number} expiryInSeconds - Token lifespan. Defaults to 24h.
 * @returns {Promise<string>} The JWT string.
 */
export async function generateToken(payload, expiryInSeconds = 86400) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const fullPayload = {
    ...payload,
    iat: now,
    exp: now + expiryInSeconds
  };

  const headerStr = base64url(textEncoder.encode(JSON.stringify(header)));
  const payloadStr = base64url(textEncoder.encode(JSON.stringify(fullPayload)));
  const data = textEncoder.encode(`${headerStr}.${payloadStr}`);

  const key = await crypto.subtle.importKey(
    'raw',
    textEncoder.encode(JWT_SECRET),
    { name: 'HMAC', hash: { name: 'SHA-256' } },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign('HMAC', key, data);
  const signatureStr = base64url(new Uint8Array(signature));

  return `${headerStr}.${payloadStr}.${signatureStr}`;
}

/**
 * Verifies and decodes a JWT token using Web Crypto API.
 * @param {string} token - The JWT token to verify.
 * @returns {Promise<object|null>} The decoded payload or null if invalid/expired.
 */
export async function verifyToken(token) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [headerStr, payloadStr, signatureStr] = parts;

  try {
    const data = textEncoder.encode(`${headerStr}.${payloadStr}`);
    const signature = debase64url(signatureStr);

    const key = await crypto.subtle.importKey(
      'raw',
      textEncoder.encode(JWT_SECRET),
      { name: 'HMAC', hash: { name: 'SHA-256' } },
      false,
      ['verify']
    );

    const isValid = await crypto.subtle.verify('HMAC', key, signature, data);
    if (!isValid) return null;

    const payload = JSON.parse(textDecoder.decode(debase64url(payloadStr)));
    
    // Check if token has expired
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      return null;
    }

    return payload;
  } catch (error) {
    return null;
  }
}

/**
 * Hash a plain text password.
 * @param {string} password - Plain text password.
 * @returns {Promise<string>} The hashed password.
 */
export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Compare plain text password with hash.
 * @param {string} password - Plain text password.
 * @param {string} hash - Hashed password.
 * @returns {Promise<boolean>} Match result.
 */
export async function comparePassword(password, hash) {
  return bcrypt.compare(password, hash);
}
