const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const TELEGRAM_TOKEN = process.env.BOT_TOKEN;

app.post(`/bot${TELEGRAM_TOKEN}`, async (req, res) => {
  const message = req.body.message;

  if (message && message.text) {
    const chatId = message.chat.id;
    const text = message.text;

    let responseText = `¡Hola! Recibí tu mensaje: ${text}`;

    if (text === '/start') {
      responseText = '¡Hola! Tu bot ya está funcionando correctamente.';
    }

    try {
      await axios.post(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        chat_id: chatId,
        text: responseText
      });
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
    }
  }

  res.sendStatus(200);
});

app.get('/', (req, res) => {
  res.send('Bot de Telegram funcionando correctamente');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});

// listo
