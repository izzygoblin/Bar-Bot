const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Shows available commands and bot information'),
    
    async execute(interaction) {
        const helpEmbed = new EmbedBuilder()
            .setColor(0x0099FF)
            .setTitle('🤖 Bot Help')
            .setDescription('Here are the available commands:')
            .addFields(
                {
                    name: '/ping',
                    value: 'Check bot latency and response time',
                    inline: false
                },
                {
                    name: '/help',
                    value: 'Show this help message',
                    inline: false
                }
            )
            .setFooter({
                text: `Bot created with Discord.js`,
                iconURL: interaction.client.user.displayAvatarURL()
            })
            .setTimestamp();

        await interaction.reply({
            embeds: [helpEmbed],
            ephemeral: true // Only visible to the user who ran the command
        });
    },
};
