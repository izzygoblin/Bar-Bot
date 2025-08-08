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
        GatewayIntentBits.MessageContent // Required to read message content for conversations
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
logger.info('Attempting to login with token length:', config.token ? config.token.length : 'undefined');
client.login(config.token)
    .then(() => {
        logger.info('Bot login initiated successfully');
    })
    .catch(error => {
        logger.error('Failed to login to Discord:');
        logger.error('Error message:', error.message);
        logger.error('Error code:', error.code);
        logger.error('Error stack:', error.stack);
        if (error.cause) {
            logger.error('Error cause:', error.cause);
        }
        process.exit(1);
    });

module.exports = client;
