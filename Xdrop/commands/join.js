const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('join')
        .setDescription('Joins the voice channel you are in.'),
    async execute(interaction) {
        if (interaction.member.voice.channel) {
            const connection = await interaction.member.voice.channel.join();
            await interaction.reply('Joined your voice channel!');
        } else {
            await interaction.reply('You need to be in a voice channel to use this command!');
        }
    },
    name: 'join',
    description: 'Joins the voice channel you are in.',
    async executePrefix(message, args) {
        if (message.member.voice.channel) {
            const connection = await message.member.voice.channel.join();
            message.channel.send('Joined your voice channel!');
        } else {
            message.channel.send('You need to be in a voice channel to use this command!');
        }
    },
};