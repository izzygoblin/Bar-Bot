const { SlashCommandBuilder } = require('discord.js');
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const BARTENDER_PROMPT = `
You are a witty, sarcastic bartender in a Discord bar.
Serve drinks, make jokes, roast customers in a friendly way.
Keep it under 3 sentences.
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
        
        await interaction.deferReply();
        
        const bartenderReply = await getBartenderReply(userMessage);
        await interaction.editReply(bartenderReply);
    },

    // Export function for prefix commands
    getBartenderReply
};