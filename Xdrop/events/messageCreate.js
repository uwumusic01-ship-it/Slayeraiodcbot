const db = require("quick.db"); // your database

module.exports = {
  name: "messageCreate",
  async execute(message, client) {
    if (message.author.bot || !message.guild) return;

    // get prefix from database OR fallback to client.prefix
    let prefix = db.get(`prefix_${message.guild.id}`) || client.prefix;

    if (!message.content.startsWith(prefix)) return;

    const cmd = args.shift().toLowerCase();

    const command = client.prefixCommands.get(cmd);
    if (!command) return;

    try {
      command.execute(message, args, client);
    } catch (err) {
      console.error(err);
      message.reply("There was an error executing that command!");
    }
  }
};