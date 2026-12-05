const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

function buildProgressBar(up, down, length = 12) {
    const total = up + down;
    const ratio = total === 0 ? 1 : up / total;
    const filled = Math.round(ratio * length);
    const empty = length - filled;
    const percent = Math.round(ratio * 100);
    return `${'🟩'.repeat(filled)}${'⬛'.repeat(empty)} ${percent}%`;
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName('suggest')
        .setDescription('إرسال اقتراح جديد بتصميم احترافي مع تصويت ومراجعة')
        .addStringOption(opt =>
            opt.setName('idea')
                .setDescription('نص الاقتراح')
                .setRequired(true)
        )
        .addStringOption(opt =>
            opt.setName('title')
                .setDescription('عنوان مختصر للاقتراح (اختياري)')
                .setRequired(false)
        ),

    async execute(interaction) {
        const idea = interaction.options.getString('idea');
        const title = interaction.options.getString('title') || 'تفاصيل الاقتراح';
        const shortId = Math.random().toString(36).substring(2, 10);
        const ts = Math.floor(Date.now() / 1000);

        const embed = new EmbedBuilder()
            .setColor(0xf59e0b)
            .setTitle('💡 اقتراح جديد')
            .setDescription(
                `👤 <@${interaction.user.id}> • ${interaction.user.username}\n` +
                `📅 <t:${ts}:R> • \`${shortId}\`\n` +
                `────────────────────\n` +
                `**${title}**\n` +
                `${idea}\n` +
                `────────────────────\n` +
                `**الحالة:** ⏳ معلّق\n` +
                `👍 **0** • 👎 **0**\n` +
                `${buildProgressBar(0, 0)}`
            );

        const voteRow = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('suggest_up')
                .setLabel('0')
                .setEmoji('👍')
                .setStyle(ButtonStyle.Success),
            new ButtonBuilder()
                .setCustomId('suggest_down')
                .setLabel('0')
                .setEmoji('👎')
                .setStyle(ButtonStyle.Danger)
        );

        const adminRow = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('suggest_accept')
                .setLabel('قبول')
                .setEmoji('✅')
                .setStyle(ButtonStyle.Success),
            new ButtonBuilder()
                .setCustomId('suggest_reject')
                .setLabel('رفض')
                .setEmoji('❌')
                .setStyle(ButtonStyle.Danger),
            new ButtonBuilder()
                .setCustomId('suggest_review')
                .setLabel('قيد الدراسة')
                .setEmoji('💬')
                .setStyle(ButtonStyle.Secondary)
        );

        await interaction.reply({ embeds: [embed], components: [voteRow, adminRow] });
    }
};
