import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  scryptSync,
} from "node:crypto";

const FORMAT = "kepler-backup";
const VERSION = 1;

function checksum(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

/**
 * Encrypt a JavaScript value as an authenticated JSON envelope.
 * AES-256-GCM with a scrypt-derived key. The passphrase is never stored.
 */
export function encryptJson(value, passphrase) {
  if (!passphrase || passphrase.length < 16) {
    throw new Error("KEPLER_BACKUP_KEY must be at least 16 characters.");
  }
  const plaintext = Buffer.from(JSON.stringify(value), "utf8");
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = scryptSync(passphrase, salt, 32);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  return {
    format: FORMAT,
    version: VERSION,
    algorithm: "aes-256-gcm",
    kdf: "scrypt",
    createdAt: new Date().toISOString(),
    salt: salt.toString("base64"),
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
    checksum: checksum(plaintext),
    data: ciphertext.toString("base64"),
  };
}

export function decryptEnvelope(envelope, passphrase) {
  if (!envelope || envelope.format !== FORMAT || envelope.version !== VERSION) {
    throw new Error("This is not a Kepler backup envelope.");
  }
  if (!passphrase) throw new Error("KEPLER_BACKUP_KEY is required.");
  const salt = Buffer.from(envelope.salt ?? "", "base64");
  const iv = Buffer.from(envelope.iv ?? "", "base64");
  const tag = Buffer.from(envelope.tag ?? "", "base64");
  const data = Buffer.from(envelope.data ?? "", "base64");
  if (!salt.length || !iv.length || !tag.length || !data.length) {
    throw new Error("The backup envelope is incomplete.");
  }
  const key = scryptSync(passphrase, salt, 32);
  const decipher = createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(tag);
  const plaintext = Buffer.concat([decipher.update(data), decipher.final()]);
  if (envelope.checksum && checksum(plaintext) !== envelope.checksum) {
    throw new Error("The backup checksum does not match. The file may be damaged.");
  }
  return JSON.parse(plaintext.toString("utf8"));
}
