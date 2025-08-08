require('dotenv').config();

module.exports = {
    token: process.env.DISCORD_TOKEN || '',
    clientId: process.env.CLIENT_ID || '',
    guildId: process.env.GUILD_ID || '', // Optional: for guild-specific commands
    prefix: process.env.PREFIX || '!',
    environment: process.env.NODE_ENV || 'development',
    
    // Validate required environment variables
    validate() {
        const required = ['DISCORD_TOKEN', 'CLIENT_ID'];
        const missing = required.filter(key => !process.env[key]);
        
        if (missing.length > 0) {
            throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
        }
        
        return true;
    }
};
