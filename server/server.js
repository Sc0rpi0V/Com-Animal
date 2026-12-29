require('dotenv').config();

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const { PORT = 3001, MAIL_USER, MAIL_APP_PASSWORD, MAIL_TO = MAIL_USER, CORS_ORIGIN = 'http://localhost:5173' } = process.env;

if (!MAIL_USER || !MAIL_APP_PASSWORD) {
  console.error('MAIL_USER et MAIL_APP_PASSWORD doivent être définis (voir server/.env.example).');
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: MAIL_USER, pass: MAIL_APP_PASSWORD },
});

const app = express();
app.use(cors({ origin: CORS_ORIGIN.split(',') }));
app.use(express.json({ limit: '20kb' }));

const isEmail = (value) => typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const clean = (value, max) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

app.post('/send-email', async (req, res) => {
  const name = clean(req.body?.name, 100);
  const email = clean(req.body?.email, 200);
  const message = String(req.body?.message ?? '').trim().slice(0, 5000);

  if (!name || !isEmail(email) || !message) {
    return res.status(422).json({ error: 'Nom, e-mail valide et message sont obligatoires.' });
  }

  try {
    await transporter.sendMail({
      // Gmail impose l'expéditeur authentifié ; l'adresse du visiteur passe en reply-to.
      from: MAIL_USER,
      replyTo: email,
      to: MAIL_TO,
      subject: `Nouveau message de ${name}`,
      text: `Nom : ${name}\nE-mail : ${email}\n\n${message}`,
    });
    res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Erreur d\'envoi :', error.message);
    res.status(502).json({ error: 'Envoi impossible pour le moment.' });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur d'e-mails sur le port ${PORT}`);
});
