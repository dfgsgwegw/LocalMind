# LocalMind

Privacy-first encrypted notes with AI search for DAWN Black Box.

## What is this?

LocalMind is a note-taking app that encrypts everything locally. Your notes stay on your Black Box, encrypted with AES-256. The AI search is optional and uses Fireworks API.

Think of it as your personal second brain that nobody else can read.

## Why use it?

**Privacy by design**
- All notes encrypted in your browser before saving
- Encryption keys only exist in session memory
- No cloud sync, no tracking, no data collection
- Server never sees your plaintext notes

**Works on Black Box**
- Runs in a Docker container
- Minimal resources (512MB RAM)
- Access from any device on your network
- Always-on, always available

**AI search (optional)**
- Ask questions about your notes in natural language
- AI only sees decrypted notes during your query
- Works with Fireworks API (or configure your own endpoint)
- Core features work perfectly without AI

## Features

- Create and edit encrypted notes
- All data stored in browser IndexedDB
- Session-based encryption keys
- Optional AI-powered search
- Clean, simple interface
- Dark mode support

## Quick Start

```bash
# Clone and run
git clone https://github.com/yourusername/localmind.git
cd localmind
docker-compose up -d

# Access at http://localhost:5000
```

That's it. Start taking encrypted notes immediately.

## AI Setup (Optional)

Want AI search? Add your Fireworks API key:

```bash
cp .env.example .env
# Edit .env and add:
DOBBY_API_KEY=your_api_key_here
```

Restart the container and AI features will work.

## How it works

1. You write a note in the browser
2. CryptoJS encrypts it with AES-256
3. Encrypted blob saves to IndexedDB
4. When you open the note, it decrypts in memory only
5. Close browser = keys are gone

For AI queries, notes are decrypted temporarily and sent to the API endpoint. The API never stores them.

## Architecture

```
Browser                 Express Server         Fireworks API
┌─────────┐            ┌──────────┐           ┌──────────┐
│ Notes   │───────────▶│ Stateless│──────────▶│ Llama    │
│ Editor  │            │ Proxy    │           │ 3.3 70B  │
└─────────┘            └──────────┘           └──────────┘
    │
    ▼
┌─────────┐
│IndexedDB│
│Encrypted│
└─────────┘
```

## Security

**What's protected:**
- Server breaches (no plaintext data on server)
- Database dumps (only encrypted blobs)
- Network sniffing (data encrypted at rest)

**What's NOT protected:**
- Browser memory dumps while running
- Physical access to unlocked device
- Keyloggers or screen capture malware

This is client-side encryption. It's good, but not perfect. Close your browser when done to clear keys.

## Use Cases

- Personal journal
- Meeting notes
- Recipe collection
- Research notes
- Goal tracking
- Anything you want private

## Tech Stack

- Frontend: React, TypeScript, Tailwind CSS
- Backend: Express, Node.js
- Encryption: CryptoJS (AES-256)
- Storage: IndexedDB
- Build: Vite
- AI: Fireworks API (optional)

## Development

```bash
npm install
npm run dev
```

For AI features during development:
```bash
# Add to .env
DOBBY_API_KEY=your_key
DOBBY_API_URL=https://api.fireworks.ai/inference/v1
```

## Black Box Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## Why DAWN Black Box?

The Black Box gives you a personal, always-on server that you control. Perfect for running LocalMind 24/7 without relying on cloud providers.

Your hardware. Your data. Your privacy.

## License

MIT - do whatever you want with this code.

## Contributing

Found a bug? Have an idea? Open an issue or submit a PR.

This is open source because privacy tools should be auditable.
