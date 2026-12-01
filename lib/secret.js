import crypto from 'crypto';

// Cifrado AES-256-GCM para que el administrador pueda ver las contraseñas de los profesores.
// La clave sale de PASS_KEY (opcional) o, si no existe, de JWT_SECRET. Si cambias esa variable, las claves guardadas ya no se podrán ver.
const key = () => crypto.createHash('sha256').update(process.env.PASS_KEY || process.env.JWT_SECRET || 'dev-secret-change-me-please-32chars').digest();

export function enc(text) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key(), iv);
  const e = Buffer.concat([c.update(String(text), 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), e]).toString('base64');
}
export function dec(s) {
  try {
    const b = Buffer.from(s, 'base64');
    const d = crypto.createDecipheriv('aes-256-gcm', key(), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
  } catch { return null; }
}
