require("dotenv").config();
const TelegramBot = require("node-telegram-bot-api");

const token = process.env.BOT_TOKEN;
const BMKG_API = process.env.BMKG_API;
const pollingOption = process.env.POLLING === "true";

const xenbot = new TelegramBot(token, {
  polling: pollingOption,
});

const prefix = ".";

const sayHi = new RegExp(`^${prefix}halo$`);
const gempa = new RegExp(`^${prefix}gempa$`);

xenbot.onText(sayHi, (callback) => {
  xenbot.sendMessage(callback.from.id, "Halo juga!");
});

xenbot.onText(gempa, async (callback) => {
  try {
    const apiCall = await fetch(BMKG_API);
    const {
      Infogempa: {
        gempa: {
          Jam,
          Magnitude,
          Tanggal,
          Wilayah,
          Potensi,
          Kedalaman,
          Shakemap,
        },
      },
    } = await apiCall.json();

    const BMKGImage = "https://data.bmkg.go.id/DataMKG/TEWS/" + Shakemap;

    const resultText = `
🌋 *Info Gempa BMKG Terbaru*
━━━━━━━━━━━━━━━━━━━━
📅 *Waktu:* ${Tanggal} | ${Jam}
📍 *Wilayah:* ${Wilayah}
📏 *Magnitude:* ${Magnitude} SR
🌊 *Potensi:* ${Potensi}
📌 *Kedalaman:* ${Kedalaman}
━━━━━━━━━━━━━━━━━━━━
        `;

    xenbot.sendPhoto(callback.from.id, BMKGImage, {
      caption: resultText,
      parse_mode: "Markdown",
    });
  } catch (err) {
    console.log(err);
    xenbot.sendMessage(
      callback.from.id,
      "Terjadi kesalahan saat mengambil data BMKG."
    );
  }
});
