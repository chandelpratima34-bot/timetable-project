const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ✅ Get timetable by name
router.get("/schedule/:name", (req, res) => {
  const name = req.params.name;

  db.query(
    "SELECT * FROM timetable WHERE name = ?",
    [name],
    (err, result) => {
      if (err) {
        console.error("DB Error:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json(result);
    }
  );
});

// ✅ Test route
router.get("/generate-ai", (req, res) => {
  res.send("Route working");
});

module.exports = router;