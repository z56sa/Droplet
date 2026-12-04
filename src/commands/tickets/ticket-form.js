const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ticket-form')
        .setDescription('Configure pre-ticket intake form questions')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
        .addStringOption(opt => opt.setName('question1').setDescription('First intake question').setRequired(true))
        .addStringOption(opt => opt.setName('question2').setDescription('Second intake question').setRequired(false)),

    async execute(interaction) {
        const q1 = interaction.options.getString('question1');
        const q2 = interaction.options.getString('question2');
        const list = [q1, q2].filter(Boolean).map((q, i) => `**${i + 1}.** ${q}`).join('\n');
        return interaction.reply({
            content: `✅ **Pre-Ticket Intake Form** updated:\n${list}`,
            ephemeral: true
        });
    }
};
