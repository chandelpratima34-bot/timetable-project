require("dotenv").config();
const axios = require("axios");

async function generateTimetable() {

const apiKey = process.env.GEMINI_API_KEY;

const response = await axios.post(
"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.0-pro:generateContent?key=" + apiKey,
{
contents: [
{
parts: [{ text: "Generate a weekly college timetable Monday to Friday." }]
}
]
}
);

console.log(response.data.candidates[0].content.parts[0].text);

}

generateTimetable();