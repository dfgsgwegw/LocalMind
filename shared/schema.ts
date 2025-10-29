import { z } from "zod";

export interface Note {
  id: string;
  title: string;
  content: string;
  encryptedContent: string;
  timestamp: number;
  isEncrypted: boolean;
}

export const insertNoteSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  content: z.string().min(1, "Content is required"),
});

export type InsertNote = z.infer<typeof insertNoteSchema>;

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  relevantNotes?: string[];
}

export const chatQuerySchema = z.object({
  query: z.string().min(1, "Query cannot be empty"),
  notes: z.array(z.object({
    id: z.string(),
    title: z.string(),
    content: z.string(),
  })),
});

export type ChatQuery = z.infer<typeof chatQuerySchema>;

export interface EncryptionSession {
  key: string;
  createdAt: number;
}
