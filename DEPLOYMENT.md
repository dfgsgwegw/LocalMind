# LocalMind - Black Box Deployment Guide

## Quick Start

The simplest way to run LocalMind on your Black Box:

```bash
git clone https://github.com/yourusername/localmind.git
cd localmind
docker-compose up -d
```

Access at `http://your-black-box-ip:5000`

That's it. Encrypted notes work immediately. AI is optional.

## Requirements

**Minimum:**
- Docker + Docker Compose
- 512MB RAM
- 1GB storage

**Or without Docker:**
- Node.js 18+
- Same RAM and storage

## Docker Deployment (Recommended)

### Step 1: Install Docker on Black Box

```bash
# SSH into your Black Box
ssh user@black-box-ip

# Install Docker if not present
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
```

### Step 2: Clone and Run

```bash
# Navigate to your apps directory
cd /opt/apps

# Clone LocalMind
git clone https://github.com/yourusername/localmind.git
cd localmind

# Start it
docker-compose up -d
```

### Step 3: Verify

```bash
# Check if it's running
docker-compose ps

# Check logs
docker-compose logs -f

# Test health endpoint
curl http://localhost:5000/health
```

## Auto-start on Boot

Make LocalMind start automatically:

```bash
sudo nano /etc/systemd/system/localmind.service
```

Add this:
```ini
[Unit]
Description=LocalMind
Requires=docker.service
After=docker.service

[Service]
WorkingDirectory=/opt/apps/localmind
ExecStart=/usr/bin/docker-compose up
ExecStop=/usr/bin/docker-compose down
Restart=always

[Install]
WantedBy=multi-user.target
```

Enable it:
```bash
sudo systemctl enable localmind
sudo systemctl start localmind
```

## Adding AI Features

Encrypted notes work without any setup. If you want AI search:

```bash
cd /opt/apps/localmind
cp .env.example .env
nano .env
```

Add your Fireworks API key:
```
DOBBY_API_KEY=your_key_here
DOBBY_API_URL=https://api.fireworks.ai/inference/v1
```

Restart:
```bash
docker-compose restart
```

## Node.js Deployment (Without Docker)

```bash
# Clone repo
git clone https://github.com/yourusername/localmind.git
cd localmind

# Install dependencies
npm ci --only=production

# Build
npm run build

# Run
npm start
```

## Network Access

LocalMind binds to `0.0.0.0:5000` by default. Access from any device on your network.

**Open firewall if needed:**
```bash
sudo ufw allow 5000/tcp
```

## Troubleshooting

**Container won't start:**
```bash
# Check logs
docker-compose logs

# Common issue: Port 5000 in use
# Edit docker-compose.yml and change port
```

**Can't access from network:**
```bash
# Check firewall
sudo ufw status

# Test locally first
curl http://localhost:5000/health
```

**AI not working:**
```bash
# Verify API key is set
docker-compose exec localmind env | grep DOBBY

# Check logs for API errors
docker-compose logs -f
```

## Updates

```bash
cd /opt/apps/localmind
git pull
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

## Security Notes

**Container security:**
- Runs as non-root user
- Read-only filesystem
- Resource limits set
- Minimal Alpine base

**Network security:**
- Use local network only, or
- Put behind reverse proxy with HTTPS
- Don't expose directly to internet

**Data security:**
- Notes encrypted in browser
- Keys never saved to disk
- Server can't read plaintext
- Close browser to clear keys

## Resource Usage

Typical usage:
- RAM: 200-400MB
- CPU: <5% idle, <20% during AI queries
- Storage: <100MB + your notes

## Monitoring

```bash
# Container stats
docker stats localmind

# Logs
docker-compose logs --tail=100 -f

# Health check
curl http://localhost:5000/health
```

## Backup

User data is in browser IndexedDB, not in the container. 

To backup notes:
1. Export from browser DevTools → Application → IndexedDB
2. Save the `localmind_notes` database
3. Import later if needed

## Need Help?

- Check logs: `docker-compose logs`
- Verify health: `curl http://localhost:5000/health`
- GitHub issues: Open one if you find a bug
- Simple problems usually have simple solutions

---

This is privacy software. Keep it simple, keep it running, keep your data yours.
