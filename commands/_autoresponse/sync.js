const { SlashCommandSubcommandBuilder } = require('discord.js'),
    fs = require('fs')

module.exports = {
    data: new SlashCommandSubcommandBuilder()
        .setName("sync")
        .setDescription("Sync the non-secret autoresponses with the main server. Your autoresponses will continue working."),
    async execute(interaction) {
        if (!interaction.guild) {
            return await interaction.reply('This command can only be used in a server.');
        }
        if (!interaction.member.permissions.has('ManageGuild')) {
            return await interaction.reply('You do not have permission to use this command.');
        }
        const autoResponseServers = JSON.parse(fs.readFileSync('./data/autoResponseServers.json', 'utf8'));
        autoResponseServers[interaction.guild.id].sync = !autoResponseServers[interaction.guild.id].sync;
        fs.writeFileSync('./data/autoResponseServers.json', JSON.stringify(autoResponseServers, null, 4));
        return await interaction.reply(autoResponseServers[interaction.guild.id].sync ? 'Started syncing autoresponses!' : 'Stopped syncing autoresponses!');
    },
};