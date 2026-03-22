require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const twilio = require("twilio");

// ✅ Twilio client (from .env)
const client = new twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH
);

const app = express();
app.use(express.json());
app.use(cors());

// ✅ DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "student_db"
});

// Connect DB
db.connect(err => {
  if (err) {
    console.log("Database error:", err);
  } else {
    console.log("✅ Database Connected");
  }
});

// Test route
app.get("/", (req, res) => {
  res.send("Server Running ✅");
});

// Add student
app.get("/add", (req, res) => {
  const { name, email } = req.query;

  db.query(
    "INSERT INTO students (name, email) VALUES (?, ?)",
    [name, email],
    (err) => {
      if (err) res.send(err);
      else res.send("✅ Student Added");
    }
  );
});

// Get students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) res.send(err);
    else res.send(result);
  });
});

// Add timetable
app.get("/add-timetable", (req, res) => {
  const { subject, day, time } = req.query;

  db.query(
    "INSERT INTO timetable (subject, day, time) VALUES (?, ?, ?)",
    [subject, day, time],
    (err) => {
      if (err) res.send(err);
      else res.send("✅ Timetable Added");
    }
  );
});

// Get timetable
app.get("/timetable", (req, res) => {
  db.query("SELECT * FROM timetable", (err, result) => {
    if (err) res.send(err);
    else res.send(result);
  });
});

// ✅ AI Timetable (simple)
app.get("/generate-timetable", (req, res) => {
  const timetable = [
    { day: "Monday", subject: "Math", time: "10AM" },
    { day: "Tuesday", subject: "Science", time: "11AM" },
    { day: "Wednesday", subject: "English", time: "12PM" },
    { day: "Thursday", subject: "Math", time: "10AM" },
    { day: "Friday", subject: "Science", time: "11AM" }
  ];

  res.send(timetable);
});

// ✅ Frontend API
app.get("/api/schedule/:name", (req, res) => {
  const name = req.params.name;

  db.query(
    "SELECT * FROM timetable WHERE subject = ?",
    [name],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).send("Error");
      } else {
        res.json(result);
      }
    }
  );
});

// ✅ 🔥 REAL WhatsApp (FINAL)
app.get("/send-whatsapp/:name", (req, res) => {
  const name = req.params.name;

  db.query(
    "SELECT * FROM timetable WHERE subject = ?",
    [name],
    async (err, result) => {
      if (err) return res.send("Error");

      let message = "📅 *Your Timetable*\n\n";

      result.forEach(item => {
        message += `📌 ${item.day}\n📖 ${item.subject}\n⏰ ${item.time}\n\n`;
      });

      try {
        await client.messages.create({
          body: message,
          from: process.env.TWILIO_PHONE,
          to: process.env.MY_PHONE
        });

        res.send("✅ WhatsApp sent successfully!");
      } catch (error) {
        console.log(error);
        res.send("❌ Failed to send WhatsApp");
      }
    }
  );
});

// Start server
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});