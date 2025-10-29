# DAWN Black Box Hackathon - LocalMind Submission

## Project Info

**Name:** LocalMind
**Track:** Privacy + AI
**GitHub:** [your-repo-link]
**Contact:** doug@dawninternet.com

## What is LocalMind?

A privacy-first note-taking app that runs on the DAWN Black Box. All notes are encrypted client-side using AES-256. Optional AI search powered by Llama 3.3 70B.

Your notes never leave your Black Box in plaintext. The server can't read them. AI queries are processed on-demand and never stored.

## Why This Belongs on Every Black Box

### 1. It actually works out of the box

Most privacy tools are hard to set up. LocalMind runs with one command:

```bash
docker-compose up -d
```

No config files. No API keys (unless you want AI). Just encrypted notes that work immediately.

### 2. Real-world use case for normal people

Black Box needs apps that non-technical users want. LocalMind makes sense to anyone who takes notes:

"My recipes, goals, and meeting notes are encrypted on hardware I control. No company can read them."

That's tangible value, not just networking infrastructure.

### 3. Privacy that actually matters

- Meeting notes with confidential business info
- Personal journals nobody should read
- Research notes and ideas
- Family information and plans
- Health tracking and notes

All encrypted. All local. All private.

### 4. Built for DAWN's vision

- Runs on user-owned edge hardware
- Shows why decentralized computing matters
- Works 24/7 without cloud services
- Perfect for edge computing use cases

## How It Aligns with Hackathon Tracks

### Privacy (Cypherpunk)

**Real privacy through encryption:**
- AES-256 encryption in browser
- Session-based keys (cleared on close)
- Zero-knowledge architecture
- Open source, auditable code

**Cypherpunk principles:**
- Cryptography over trust
- Code over policy
- You own the hardware
- No terms of service needed

### AI

**Privacy-preserving AI:**
- Search your encrypted notes using natural language
- AI only sees decrypted data during your query
- No training on your data
- Optional feature (works without AI)

**Innovation:**
- Combine encryption with AI search
- Query encrypted data safely
- Run on edge hardware, not cloud

## Technical Details

**Clean architecture:**
- TypeScript frontend and backend
- Client-side encryption with CryptoJS
- Stateless Express server
- IndexedDB for encrypted storage
- Docker containerized

**Security design:**
- Encryption in browser before storage
- Server never sees plaintext
- Session keys in memory only
- No persistence of decrypted data

**Black Box ready:**
- Docker and docker-compose setup
- Binds to 0.0.0.0:5000
- Resource limits configured
- Health checks implemented
- Non-root container user

## Innovation

**What's new:**
- Encrypted notes with AI search in one app
- Zero-knowledge architecture for AI queries
- Built specifically for edge hardware
- Session-based encryption (no password management)

**vs existing solutions:**
- Notion AI: Not encrypted, cloud-based
- Standard Notes: No AI search
- Obsidian: Not encrypted, local files
- LocalMind: Encrypted + AI + Black Box native

## Impact

**Immediate:**
- Anyone with a Black Box can use it
- No technical knowledge required
- Valuable from day one

**Long-term:**
- Shows what's possible with privacy-first design
- Example for other Black Box apps
- Foundation for encrypted collaboration features

## Why It Should Win

1. **Works now**: Not a concept, it's running code
2. **Actually useful**: Real problem, real solution
3. **Privacy first**: Built for cypherpunks, usable by anyone
4. **Black Box perfect**: Shows the platform's value
5. **Open source**: Others can learn from it

## Demo

```bash
# Quick demo on Black Box
git clone https://github.com/yourusername/localmind.git
cd localmind
docker-compose up -d

# Visit http://localhost:5000
# Start taking encrypted notes immediately
# Optional: Add AI key for search features
```

That's it. No slides, no pitch deck. Just working privacy software.

---

Built for DAWN Black Box Hackathon 2025.
Open source. No tracking. Your data stays yours.
