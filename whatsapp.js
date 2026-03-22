require("dotenv").config();
const twilio = require("twilio");

const client = new twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH
);

client.messages
  .create({
    body: "✅ WhatsApp working from my project 🚀",
    from: process.env.TWILIO_PHONE,
    to: process.env.MY_PHONE
  })
  .then(message => console.log("Message sent:", message.sid))
  .catch(err => console.error(err));