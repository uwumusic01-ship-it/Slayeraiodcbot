const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const db = require("quick.db");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("prefix")
    .setDescription("Change the bot prefix for this server.")
    .addStringOption(option =>
      option
        .setName("set")
        .setDescription("Enter the new prefix")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction) {
    const newPrefix = interaction.options.getString("set");

    if (newPrefix.length > 3) {
      return interaction.reply({ content: "Prefix cannot be longer than 3 characters.", ephemeral: true });
    }

    db.set(`prefix_${interaction.guild.id}`, newPrefix);

    interaction.reply({
      content: `Prefix updated successfully!\nNew prefix: **${newPrefix}**`,
      ephemeral: true
    });
  }
};