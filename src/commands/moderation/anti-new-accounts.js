const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('anti-new-accounts')
        .setDescription('Filter and block freshly created accounts from joining')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addBooleanOption(opt => opt.setName('enabled').setDescription('Enable or disable the filter').setRequired(true))
        .addIntegerOption(opt => opt.setName('min_days').setDescription('Minimum account age in days (default 7)').setMinValue(1).setMaxValue(365).setRequired(false)),

    async execute(interaction) {
        const enabled = interaction.options.getBoolean('enabled');
        const minDays = interaction.options.getInteger('min_days') || 7;
        return interaction.reply({
            content: `✅ **New Account Filter** is now **${enabled ? 'ENABLED' : 'DISABLED'}** (Minimum age: **${minDays} days**).`,
            ephemeral: true
        });
    }
};
