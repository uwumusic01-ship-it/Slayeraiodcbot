const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    StringSelectMenuBuilder,
    PermissionFlagsBits,
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("help")
        .setDescription("Opens the help menu"),

    async execute(interaction) {
        const user = interaction.user;

        // HOME EMBED
        const homeEmbed = new EmbedBuilder()
            .setTitle("Help menu")
            .setDescription(
`
<a:chi:1438782082657681561> Hey ${user} open the drop down to view commands in that category  
-# <a:sca:1438783341766905867> type **"<" help** for all commands info  
-# <a:sca:1438783341766905867> **[support](https://discord.gg/hXpBCREf8f)**
`
            )
            .setFooter({ 
                text: "Made with Slayer By Quantum", 
                iconURL: interaction.client.user.displayAvatarURL()
            });

        // SELECT MENU
        const menu = new StringSelectMenuBuilder()
            .setCustomId("help_menu")
            .setPlaceholder("Select a category")
            .addOptions([
                {
                    label: "Home",
                    value: "home",
                    emoji: "<:Home:1438798668168826950>",
                    description: "Get Back To Home Page",
                },
                {
                    label: "Music",
                    value: "music",
                    emoji: "<:music:1438785479473496154>",
                    description: "Get All Music Commands List",
                },
            ]);

        const row = new ActionRowBuilder().addComponents(menu);

        await interaction.reply({ embeds: [homeEmbed], components: [row] });

        // CREATE COLLECTOR
        const collector = interaction.channel.createMessageComponentCollector({
            filter: i => i.user.id === user.id,  // ONLY command user can use
            time: 5 * 60 * 1000, // 5 minutes
        });

        collector.on("collect", async i => {
            if (i.customId !== "help_menu") return;

            const value = i.values[0];

            if (value === "home") {
                await i.update({ embeds: [homeEmbed], components: [row] });
            }

            if (value === "music") {
                const musicEmbed = new EmbedBuilder()
                    .setTitle("<:music:1438785479473496154> Music")
                    .setDescription(
`
__Music__ __Commands__
\`247\`, \`play\`, \`search\`, \`loop\`, \`autoplay\`, \`nowplaying\`, \`shuffle\`,
\`stop\`, \`skip\`, \`seek\`, \`join\`, \`disconnect\`, \`replay\`, \`queue\`,
\`clearqueue\`, \`pause\`, \`resume\`, \`volume\`, \`filter\`, \`filter enable\`,
\`filter disable\`, \`back\`, \`clear\`, \`favourite add\`, \`favouriteremove\`,
\`favouritelist\`, \`favouriteplay\`, \`playlistappend\`, \`playlistcreate\`,
\`playlistdelete\`, \`playlistimport\`, \`playlistlist\`, \`playlistload\`,
\`playlistrename\`, \`playlistsave\`, \`playlistshare\`, \`playlisttrackadd\`,
\`playlisttracklist\`, \`playlisttrackremove\`, \`lyrics\`
`
                    )
                    .setFooter({
                        text: "Made with Slayer By Quantum",
                        iconURL: interaction.client.user.displayAvatarURL(),
                    });

                await i.update({ embeds: [musicEmbed], components: [row] });
            }
        });
    }
};