import { openDB, type IDBPDatabase } from 'idb';
import type { Note } from '@shared/schema';

const DB_NAME = 'localmind_notes';
const STORE_NAME = 'notes';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase> | null = null;

async function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('timestamp', 'timestamp');
        }
      },
    });
  }
  return dbPromise;
}

export async function saveNote(note: Note): Promise<void> {
  const db = await getDB();
  // Strip plaintext content before saving - store only encrypted data
  const noteToStore: Note = {
    ...note,
    content: '', // Never store plaintext in IndexedDB
  };
  await db.put(STORE_NAME, noteToStore);
}

export async function getAllNotes(): Promise<Note[]> {
  const db = await getDB();
  const notes = await db.getAll(STORE_NAME);
  return notes.sort((a, b) => b.timestamp - a.timestamp);
}

export async function getNote(id: string): Promise<Note | undefined> {
  const db = await getDB();
  return db.get(STORE_NAME, id);
}

export async function deleteNote(id: string): Promise<void> {
  const db = await getDB();
  await db.delete(STORE_NAME, id);
}

export async function clearAllNotes(): Promise<void> {
  const db = await getDB();
  await db.clear(STORE_NAME);
}
