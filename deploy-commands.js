const {
  REST,
  Routes,
  SlashCommandBuilder
} = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('티켓패널')
    .setDescription('티켓 패널 생성')
    .toJSON()
];

const rest = new REST({ version: '10' })
  .setToken(process.env.TOKEN);

(async () => {

  try {

    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands }
    );

    console.log('슬래시 명령어 등록 완료');

  } catch (err) {

    console.log(err);

  }

})();
