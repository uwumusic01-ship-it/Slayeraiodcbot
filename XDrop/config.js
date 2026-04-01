
function extractClientIdFromToken(token) {
    if (!token) return '';
    try {
        const parts = token.split('.');
        if (parts.length >= 3) {
            const decoded = Buffer.from(parts[0], 'base64').toString('utf8');
            if (/^\d+$/.test(decoded)) return decoded;
        }
    } catch (e) {}
    return '';
}

const BOT_TOKEN = process.env.BOT_TOKEN || '';
const rawClientId = process.env.CLIENT_ID || '';
const isClientIdAToken = rawClientId.includes('.');
const CLIENT_ID = (isClientIdAToken || !rawClientId)
    ? extractClientIdFromToken(BOT_TOKEN)
    : rawClientId;

module.exports = {
    BOT_TOKEN,
    CLIENT_ID,
    OWNER_ID: process.env.OWNER_ID || '',
    PREFIX: ',',
    
    
    LAVALINK: {
        HOSTS: process.env.LAVALINK_HOSTS || '',
        PORTS: process.env.LAVALINK_PORTS || '',
        PASSWORDS: process.env.LAVALINK_PASSWORDS || '',
        SECURES: process.env.LAVALINK_SECURES || ''
    },
    
    
    MUSIC: {
        DEFAULT_PLATFORM: 'ytsearch',
        AUTOCOMPLETE_LIMIT: 5,
        PLAYLIST_LIMIT: 3,
        ARTWORK_STYLE: 'MusicCard' // 'Banner' for MediaGallery or 'MusicCard' for custom image card
    },
    
    
    SPOTIFY: {
        CLIENT_ID: process.env.SPOTIFY_CLIENT_ID || '',
        CLIENT_SECRET: process.env.SPOTIFY_CLIENT_SECRET || ''
    },
    
    
    GENIUS: {
        API_KEY: process.env.GENIUS_API_KEY || ''
    }
};

