import type { Express } from "express";
import { createServer, type Server } from "http";
import { chatQuerySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.post("/api/chat", async (req, res) => {
    console.log("[Chat API] Received request");
    try {
      const validatedData = chatQuerySchema.parse(req.body);
      const { query, notes } = validatedData;
      console.log(`[Chat API] Query: "${query}", Notes count: ${notes.length}`);

      if (notes.length === 0) {
        console.log("[Chat API] No notes available, returning early");
        return res.json({
          answer: "You don't have any notes yet. Create some notes first, and then I can help you search through them!",
        });
      }

      const DOBBY_API_KEY = process.env.DOBBY_API_KEY;
      const DOBBY_API_URL = process.env.DOBBY_API_URL || "https://api.fireworks.ai/inference/v1";

      console.log(`[Chat API] Using Dobby API URL: ${DOBBY_API_URL}`);
      console.log(`[Chat API] API Key configured: ${DOBBY_API_KEY ? 'Yes' : 'No'}`);

      if (!DOBBY_API_KEY) {
        console.error("[Chat API] DOBBY_API_KEY not configured!");
        return res.status(500).json({
          error: "AI service not configured. Please set DOBBY_API_KEY.",
        });
      }

      const notesContext = notes
        .map((note, idx) => `[Note ${idx + 1}: "${note.title}"]\n${note.content}`)
        .join("\n\n---\n\n");

      const systemPrompt = `You are Dobby, a helpful AI assistant that helps users search and understand their private encrypted notes. 

The user has the following notes in their local encrypted database:

${notesContext}

Your task is to:
1. Find relevant notes that answer the user's question
2. Provide a helpful, concise answer based ONLY on the notes above
3. Reference specific note titles when applicable (e.g., "According to your note on...")
4. If the notes don't contain the answer, politely say you don't have that information in their notes

Be conversational, friendly, and respect the user's privacy. Never make up information that isn't in their notes.`;

      console.log("[Chat API] Calling Dobby 70B API...");
      const startTime = Date.now();

      const response = await fetch(`${DOBBY_API_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${DOBBY_API_KEY}`,
        },
        body: JSON.stringify({
          model: "accounts/sentientfoundation/models/dobby-unhinged-llama-3-3-70b-new",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: query },
          ],
          max_tokens: 1024,
          temperature: 0.7,
          top_p: 1,
        }),
      });

      const elapsed = Date.now() - startTime;
      console.log(`[Chat API] Dobby API responded in ${elapsed}ms with status ${response.status}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("[Chat API] Dobby API error:", errorText);
        return res.status(500).json({
          error: "Failed to get response from AI service",
        });
      }

      const data = await response.json();
      const answer = data.choices?.[0]?.message?.content || "I couldn't generate a response. Please try again.";
      
      console.log(`[Chat API] Got answer from Dobby (${answer.length} chars)`);
      res.json({ answer });
    } catch (error) {
      console.error("[Chat API] Error:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "An error occurred",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
