const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('customcmd')
        .setDescription('Create a custom command or event automation trigger')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
        .addStringOption(opt => opt.setName('trigger').setDescription('Command name or event (e.g. !verify, on_join)').setRequired(true))
        .addStringOption(opt => opt.setName('response').setDescription('Reply message or action').setRequired(true)),

    async execute(interaction) {
        const trigger = interaction.options.getString('trigger');
        const response = interaction.options.getString('response');
        return interaction.reply({
            content: `⚡ **Custom Command** saved:\n• **Trigger:** \`${trigger}\`\n• **Response:** ${response}`,
            ephemeral: true
        });
    }
};
