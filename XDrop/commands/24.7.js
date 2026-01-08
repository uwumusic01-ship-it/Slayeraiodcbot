const { SlashCommandBuilder } = require('discord.js');
const { useMasterPlayer } = require('discord-player');

module.exports = {
    prefix: "<",
    data: new SlashCommandBuilder()
        .setName('247') // ✅ Fixed: valid command name
        .setDescription('Toggles 24/7 mode, keeping the bot in the voice channel.'),

    async execute(message, args) {
        const player = useMasterPlayer();
        const queue = player.nodes.get(message.guild.id);

        if (!queue || !queue.isPlaying()) {
            return message.reply({ content: '❌ | No music is currently playing!' });
        }

        const voiceChannel = message.member.voice.channel;

        if (!voiceChannel) {
            return message.reply({ content: '❌ | You need to be in a voice channel to use this command!' });
        }

        if (queue.connection && queue.connection.channel.id !== voiceChannel.id) {
            return message.reply({ content: '❌ | You need to be in the same voice channel as the bot!' });
        }

        // Toggle 24/7 mode using repeatMode (3 = queue repeat)
        queue.setRepeatMode(queue.repeatMode === 0 ? 3 : 0);

        return message.reply({ 
            content: `✅ | **24/7 mode** is now **${queue.repeatMode === 0 ? 'disabled' : 'enabled'}**!` 
        });
    },

    async slashExecute(interaction) {
        const player = useMasterPlayer();
        const queue = player.nodes.get(interaction.guild.id);

        if (!queue || !queue.isPlaying()) {
            return interaction.reply({ content: '❌ | No music is currently playing!', ephemeral: true });
        }

        const voiceChannel = interaction.member.voice.channel;

        if (!voiceChannel) {
            return interaction.reply({ content: '❌ | You need to be in a voice channel to use this command!', ephemeral: true });
        }

        if (queue.connection && queue.connection.channel.id !== voiceChannel.id) {
            return interaction.reply({ content: '❌ | You need to be in the same voice channel as the bot!', ephemeral: true });
        }

        // Toggle 24/7 mode using repeatMode
        queue.setRepeatMode(queue.repeatMode === 0 ? 3 : 0);

        return interaction.reply({ 
            content: `✅ | **24/7 mode** is now **${queue.repeatMode === 0 ? 'disabled' : 'enabled'}**!`, 
            ephemeral: false 
        });
    }
};