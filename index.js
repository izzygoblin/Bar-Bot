const { Client, GatewayIntentBits, Collection } = require('discord.js');
const config = require('./config');
const logger = require('./utils/logger');
const commandHandler = require('./handlers/commandHandler');
const eventHandler = require('./handlers/eventHandler');

// Create a new client instance
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

// Initialize collections
client.commands = new Collection();

// Validate configuration before proceeding
try {
    config.validate();
    logger.info('Configuration validation passed');
} catch (error) {
    logger.error('Configuration validation failed:', error);
    process.exit(1);
}

// Load command and event handlers
commandHandler(client);
eventHandler(client);

// Global error handling
process.on('unhandledRejection', error => {
    logger.error('Unhandled promise rejection:', error);
});

process.on('uncaughtException', error => {
    logger.error('Uncaught exception:', error);
    process.exit(1);
});

// Login to Discord
client.login(config.token)
    .then(() => {
        logger.info('Bot login initiated successfully');
    })
    .catch(error => {
        logger.error('Failed to login to Discord:', error);
        process.exit(1);
    });

module.exports = client;
