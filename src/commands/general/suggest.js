const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('suggest')
        .setDescription('إرسال اقتراح جديد مع تصويت تفاعلي')
        .addStringOption(opt =>
            opt.setName('idea')
                .setDescription('نص الاقتراح')
                .setRequired(true)
        ),

    async execute(interaction) {
        const idea = interaction.options.getString('idea');
        const embed = new EmbedBuilder()
            .setColor(0x3b82f6)
            .setAuthor({ name: interaction.user.username, iconURL: interaction.user.displayAvatarURL() })
            .setTitle('💡 اقتراح جديد')
            .setDescription(idea)
            .addFields(
                { name: 'موافق (👍)', value: '0', inline: true },
                { name: 'غير موافق (👎)', value: '0', inline: true },
                { name: 'الحالة', value: '⏳ قيد المراجعة', inline: true }
            )
            .setTimestamp();

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId('suggest_up').setLabel('أوافق').setEmoji('👍').setStyle(ButtonStyle.Success),
            new ButtonBuilder().setCustomId('suggest_down').setLabel('لا أوافق').setEmoji('👎').setStyle(ButtonStyle.Danger)
        );

        await interaction.reply({ embeds: [embed], components: [row] });
    }
};
