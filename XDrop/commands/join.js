const { SlashCommandBuilder } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('join')
        .setDescription('Bot joins your voice channel'),

    async execute(interaction) {

        const channel = interaction.member.voice.channel;

        if (!channel) {
            return interaction.reply('You need to be in a voice channel first!');
        }

        joinVoiceChannel({
            channelId: channel.id,
            guildId: interaction.guild.id,
            adapterCreator: interaction.guild.voiceAdapterCreator
        });

        interaction.reply(`Joined ${channel.name}!`);
    }
};
const { joinVoiceChannel } = require("@discordjs/voice");

module.exports = {
    name: "join",
    description: "Bot joins your voice channel",

    execute(client, message, args) {

        const channel = message.member.voice.channel;

        if (!channel) {
            return message.reply("You must be in a voice channel!");
        }

        joinVoiceChannel({
            channelId: channel.id,
            guildId: message.guild.id,
            adapterCreator: message.guild.voiceAdapterCreator
        });

        message.reply(`Joined ${channel.name}!`);
    }
};