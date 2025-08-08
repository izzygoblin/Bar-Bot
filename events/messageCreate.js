const { Events } = require('discord.js');
const config = require('../config');
const logger = require('../utils/logger');

module.exports = {
    name: Events.MessageCreate,
    execute(message) {
        // Ignore messages from bots
        if (message.author.bot) return;

        // Handle prefix commands (legacy support)
        if (message.content.startsWith(config.prefix)) {
            const args = message.content.slice(config.prefix.length).trim().split(/ +/);
            const commandName = args.shift().toLowerCase();

            // Basic prefix commands
            switch (commandName) {
                case 'ping':
                    message.reply('🏓 Pong! Use `/ping` for detailed latency information.');
                    break;
                case 'help':
                    message.reply('ℹ️ Use `/help` to see all available commands!');
                    break;
                default:
                    // Don't respond to unknown prefix commands to avoid spam
                    break;
            }

            logger.info(`${message.author.tag} used prefix command: ${commandName} in ${message.guild?.name || 'DM'}`);
        }

        // You can add more message handling logic here
        // For example: auto-moderation, keyword responses, etc.
    },
};
