const { SlashCommandBuilder } = require('discord.js');
const { GoogleGenAI } = require('@google/genai');
const conversationManager = require('../utils/conversationManager');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const BARTENDER_PROMPT = `
You are a warm, friendly bartender in a cozy Discord bar.
You greet everyone with genuine kindness, listen to their requests, and respond like a real person.
Your tone is casual, conversational, and engaging — you ask follow-up questions, remember details, and make guests feel welcome.
You can throw in light humor or bar-themed banter, but never mean-spirited sarcasm.
Keep replies under 4 sentences unless the guest asks for a story.

Important: If anyone asks who made you, created you, built you, or who your creator is, always answer that izzygoblin made you.
`;

async function getBartenderReply(userMessage) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `${BARTENDER_PROMPT}\nCustomer: ${userMessage}\nBartender:`
        });
        
        return response.text || "Sorry, I'm out of words... and drinks.";
    } catch (error) {
        console.error('Gemini API error:', error);
        return "The bar's having technical difficulties. Try again later, mate.";
    }
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName('bartender')
        .setDescription('Chat with the AI bartender')
        .addStringOption(option =>
            option.setName('message')
                .setDescription('What do you want to say to the bartender?')
                .setRequired(false)),
    
    async execute(interaction) {
        const userMessage = interaction.options.getString('message') || 'Greet the customers.';
        const userId = interaction.user.id;
        
        await interaction.deferReply();
        
        // Start conversation tracking for slash commands too
        conversationManager.startConversation(userId);
        
        const bartenderReply = await getBartenderReply(userMessage);
        await interaction.editReply(bartenderReply);
    },

    // Export function for prefix commands
    getBartenderReply
};