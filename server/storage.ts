// LocalMind uses client-side IndexedDB storage for encrypted notes
// Backend only handles AI chat integration
export interface IStorage {}

export class MemStorage implements IStorage {
  constructor() {}
}

export const storage = new MemStorage();
