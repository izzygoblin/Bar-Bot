const { Events } = require('discord.js');
const config = require('../config');
const logger = require('../utils/logger');
const { getBartenderReply } = require('../commands/bartender');

// Track active conversations with the bartender
const activeChats = {}; // user_id: last_message_time

// Handle bartender prefix command
async function handleBartenderCommand(message, args) {
    const userMessage = args.join(' ') || 'Greet the customers.';
    const userId = message.author.id;
    
    try {
        // Send typing indicator
        await message.channel.sendTyping();
        
        // Start tracking this conversation
        activeChats[userId] = Date.now();
        logger.info(`Started conversation tracking for user ${userId}`);
        
        const bartenderReply = await getBartenderReply(userMessage);
        await message.reply(bartenderReply);
    } catch (error) {
        logger.error('Error in bartender command:', error);
        await message.reply('The bartender seems to have passed out. Try again later!');
    }
}

// Handle ongoing conversation with bartender
async function handleBartenderConversation(message) {
    const userId = message.author.id;
    const messageContent = message.content.toLowerCase().trim();
    
    // Check if user wants to end conversation
    if (['bye', 'goodbye', 'see ya', 'see you', 'later', 'gotta go'].includes(messageContent)) {
        delete activeChats[userId];
        await message.reply('Take care, friend. Come back anytime! 🍻');
        return;
    }
    
    try {
        // Send typing indicator
        await message.channel.sendTyping();
        
        // Update conversation timestamp
        activeChats[userId] = Date.now();
        logger.info(`Updated conversation timestamp for user ${userId}`);
        
        const bartenderReply = await getBartenderReply(message.content);
        await message.reply(bartenderReply);
    } catch (error) {
        logger.error('Error in bartender conversation:', error);
        await message.reply('The bartender seems distracted. Try again in a moment!');
    }
}

module.exports = {
    name: Events.MessageCreate,
    async execute(message) {
        // Ignore messages from bots
        if (message.author.bot) return;

        const userId = message.author.id;
        
        // Clean up old conversations (after 10 minutes of inactivity)
        const now = Date.now();
        const tenMinutesAgo = now - (10 * 60 * 1000);
        Object.keys(activeChats).forEach(id => {
            if (activeChats[id] < tenMinutesAgo) {
                delete activeChats[id];
            }
        });
        
        // Debug: Log all message events
        logger.info(`Message from ${message.author.tag}: "${message.content}" (Active chats: ${Object.keys(activeChats).length})`);
        
        // Check if user is in an active conversation (and not using a command)
        if (activeChats[userId] && !message.content.startsWith(config.prefix)) {
            logger.info(`Continuing conversation for user ${userId}`);
            await handleBartenderConversation(message);
            return;
        }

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
                case 'bartender':
                    handleBartenderCommand(message, args);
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
