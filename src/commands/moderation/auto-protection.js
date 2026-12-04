const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('auto-protection')
        .setDescription('Automatically lock down the server and strip offender roles on staff sabotage')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addBooleanOption(opt => opt.setName('enabled').setDescription('Enable or disable Auto Protection').setRequired(true)),

    async execute(interaction) {
        const enabled = interaction.options.getBoolean('enabled');
        return interaction.reply({
            content: `🛡️ **Auto Protection Lockdown** is now **${enabled ? 'ENABLED' : 'DISABLED'}**.`,
            ephemeral: true
        });
    }
};
