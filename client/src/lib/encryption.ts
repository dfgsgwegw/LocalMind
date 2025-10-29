import CryptoJS from 'crypto-js';
import { EncryptionSession } from '@shared/schema';

const SESSION_KEY_STORAGE = 'localmind_session_key';

export function generateSessionKey(): string {
  return CryptoJS.lib.WordArray.random(256 / 8).toString();
}

export function getOrCreateSessionKey(): EncryptionSession {
  const stored = sessionStorage.getItem(SESSION_KEY_STORAGE);
  
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // Invalid stored key, create new one
    }
  }
  
  const session: EncryptionSession = {
    key: generateSessionKey(),
    createdAt: Date.now(),
  };
  
  sessionStorage.setItem(SESSION_KEY_STORAGE, JSON.stringify(session));
  return session;
}

export function encryptText(text: string, key: string): string {
  return CryptoJS.AES.encrypt(text, key).toString();
}

export function decryptText(encryptedText: string, key: string): string {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedText, key);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    return '';
  }
}

export function clearSessionKey(): void {
  sessionStorage.removeItem(SESSION_KEY_STORAGE);
}
