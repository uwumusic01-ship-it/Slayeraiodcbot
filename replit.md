# AeroX Music Discord Bot

## Overview
AeroX Music is a high-quality Discord music bot powered by LavaLink integration. It supports YouTube and Spotify playback, custom playlists, favorites, and various audio controls.

**Current State**: Configured and ready to run in Replit environment

## Project Structure
```
.
├── XDrop/               # Main bot code
│   ├── commands/        # Slash commands (41 commands)
│   ├── pCommands/       # Prefix commands (43 commands)
│   ├── events/          # Discord event handlers
│   ├── music/           # Music client and event handlers
│   ├── helpers/         # Utility functions and helpers
│   ├── utils/           # Logging, permissions, validation
│   ├── config.js        # Bot configuration
│   └── index.js         # Main entry point
├── database/            # SQLite database and models
│   ├── models/          # Sequelize models (Favorites, Playlists)
│   └── aerox_music.db   # SQLite database file
├── package.json         # Node.js dependencies
└── README.md           # Original project documentation
```

## Recent Changes (November 11, 2025)
- ✅ Installed Node.js 20 and all npm dependencies
- ✅ Fixed package.json entry point to use `XDrop/index.js`
- ✅ Created `.gitignore` for Node.js project
- ✅ Configured Replit Secrets for secure credential storage
- ✅ Set up "Discord Bot" workflow for running the bot

## Required Environment Variables
All credentials are stored in Replit Secrets (environment variables):

### Discord Bot Credentials
- `BOT_TOKEN` - Discord bot token from https://discord.com/developers/applications
- `CLIENT_ID` - Discord bot application/client ID

### LavaLink Server Configuration
- `LAVALINK_HOSTS` - Comma-separated list of LavaLink hostnames
- `LAVALINK_PORTS` - Comma-separated list of LavaLink ports (usually 2333)
- `LAVALINK_PASSWORDS` - Comma-separated list of LavaLink passwords
- `LAVALINK_SECURES` - Comma-separated list of secure flags (true/false)

### Optional Integrations
- `SPOTIFY_CLIENT_ID` - Spotify API client ID (for Spotify playback)
- `SPOTIFY_CLIENT_SECRET` - Spotify API client secret
- `GENIUS_API_KEY` - Genius API key (for lyrics feature)

## Setup Instructions

### 1. Discord Bot Setup
1. Go to https://discord.com/developers/applications
2. Create a new application or select existing one
3. Go to "Bot" section and create a bot
4. Copy the bot token and add it to `BOT_TOKEN` secret
5. Copy the Application ID and add it to `CLIENT_ID` secret
6. Enable these Privileged Gateway Intents:
   - Server Members Intent
   - Message Content Intent
7. Go to OAuth2 → URL Generator
8. Select scopes: `bot`, `applications.commands`
9. Select bot permissions: Administrator (or specific music permissions)
10. Use the generated URL to invite the bot to your server

### 2. LavaLink Server Setup
You can use a public LavaLink server or host your own:

**Option A: Public LavaLink Server**
- Find servers at: https://lavalink.darrennathanael.com/
- Example configuration:
  - LAVALINK_HOSTS: `lava.link`
  - LAVALINK_PORTS: `2333`
  - LAVALINK_PASSWORDS: `youshallnotpass`
  - LAVALINK_SECURES: `false`

**Option B: Host Your Own**
- Download from: https://github.com/lavalink-devs/Lavalink/releases
- Run with Java: `java -jar Lavalink.jar`
- Configure your `application.yml`
- Update the secrets with your server details

### 3. Running the Bot
The bot runs automatically via the "Discord Bot" workflow. You can also run it manually:
```bash
npm start
```

## Bot Configuration
Edit `XDrop/config.js` to customize:
- `PREFIX` - Default command prefix (currently: `,`)
- `MUSIC.PLAYLIST_LIMIT` - Max playlists per user (default: 3)
- `MUSIC.DEFAULT_PLATFORM` - Default search platform (`ytsearch`)
- `MUSIC.ARTWORK_STYLE` - `MusicCard` or `Banner`

## Commands Overview

### Music Playback
- `/play [song]` - Play or queue a song
- `/pause` / `/resume` - Pause/resume playback
- `/skip` / `/back` - Navigate tracks
- `/stop` - Stop and clear queue
- `/nowplaying` - Show current track
- `/queue` - View queue

### Queue Management
- `/shuffle` - Shuffle queue
- `/clear` - Clear queue
- `/remove [position]` - Remove track
- `/move [from] [to]` - Reorder tracks

### Playlists
- `/playlist-save [name]` - Save current queue
- `/playlist-load [name]` - Load saved playlist
- `/playlist-list` - View all playlists
- Various playlist management commands

### Favorites
- `/favorite-add` - Add current track
- `/favorite-list` - View favorites
- `/favorite-play [id]` - Play from favorites

### Audio Controls
- `/volume [0-100]` - Adjust volume
- `/filter [type]` - Apply audio filters
- `/loop [off/track/queue]` - Set loop mode
- `/autoplay [on/off]` - Toggle autoplay

## Troubleshooting

### Bot doesn't start
- **Invalid token error**: Check that `BOT_TOKEN` is correct in Replit Secrets
  - Go to Discord Developer Portal
  - Navigate to your bot's page
  - Regenerate token if needed
  - Update the secret with the new token

### LavaLink connection fails
- Verify LavaLink server is online
- Check credentials in secrets match your server
- Ensure firewall allows connection to LavaLink port

### Bot joins but no sound
- Bot needs "Connect" and "Speak" permissions in voice channels
- Ensure LavaLink is properly connected (check logs)

### Spotify links don't work
- Add `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` to Replit Secrets
- Get credentials from: https://developer.spotify.com/dashboard

## Architecture Notes
- **Language**: Node.js 20 with Discord.js v14
- **Music Engine**: Poru (LavaLink client) with Spotify plugin support
- **Database**: SQLite with Sequelize ORM
- **Command System**: Dual support for slash commands and prefix commands
- **Audio Features**: Canvas-based music cards, lyrics support, audio filters

## Development
The bot supports both slash commands (`/`) and prefix commands (`,` by default). All user data (playlists, favorites) is stored in SQLite database at `database/aerox_music.db`.

## Credits
Developed by **AeroX Development** (Aegis/itsfizys)
- Discord: `itsfizys`
- Portfolio: https://itsfiizys.com
- Community: https://discord.gg/8wfT8SfB5Z

## License
ISC License - See README.md for usage terms and restrictions
