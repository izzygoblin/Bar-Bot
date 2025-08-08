const { Events, ActivityType } = require('discord.js');
const logger = require('../utils/logger');

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(client) {
        logger.info(`Ready! Logged in as ${client.user.tag}`);
        logger.info(`Bot is active in ${client.guilds.cache.size} servers`);
        
        // Set bot status
        client.user.setPresence({
            activities: [{
                name: 'with Discord.js | /help',
                type: ActivityType.Playing,
            }],
            status: 'online',
        });

        // Log some basic bot information
        logger.info(`Bot ID: ${client.user.id}`);
        logger.info(`Invite URL: https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&permissions=8&scope=bot%20applications.commands`);
    },
};
