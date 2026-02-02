const { Client, GatewayIntentBits, Partials } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
    partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

// ⚡ REMPLACE AVEC L'ID DU SALON #mudae
const MUDAE_CHANNEL_ID = "1467710505996124271";

// ⚡ REMPLACE AVEC L'ID DU BOT MUDAE
const MUDAE_BOT_ID = "432610292342587392";

// ⚡ EMOJI À AJOUTER
// Pour un emoji standard : "❤️"
// Pour un emoji serveur : "<:nom:ID>"
const EMOJI = "1467893173522137334";

client.on("messageCreate", async (message) => {
    if (message.channel.id !== MUDAE_CHANNEL_ID) return; // seulement #mudae
    if (message.author.id !== MUDAE_BOT_ID) return;      // seulement Mudae

    try {
        await message.react(EMOJI);
    } catch (err) {
        console.log("Erreur réaction :", err);
    }
});

client.once("ready", () => {
    console.log(`Connecté en tant que ${client.user.tag}`);
});

// ⚡ METTRE LE TOKEN DU BOT ICI
client.login("process.env.TOKEN");
