import express from "express";
import axios from "axios";

const router = express.Router();

// GPT TEST ROUTE 
router.post("/test/gpt", async (req, res) => {
  try {
    const { prompt } = req.body;
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      },
      { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }
    );

    res.json({ text: response.data.choices[0]?.message?.content || "" });
  } catch (error) {
    console.error("GPT API error:", error.message);
    res.status(500).json({ error: "Error calling GPT API" });
  }
});

// GEMIN TEST ROUTE
router.post("/test/gemini", async (req, res) => {
  try {
    const { prompt } = req.body;
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      }
    );

    res.json({ text: response.data.candidates[0]?.content?.parts[0]?.text || "" });
  } catch (error) {
    console.error("Gemini API error:", error.message);
    res.status(500).json({ error: "Error calling Gemini API" });
  }
});

//  DEEPSEEK TEST ROUT
router.post("/test/deepseek", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: "You are a helpful travel assistant." },
          { role: "user", content: prompt || "Give me a short travel tip" }
        ],
        max_tokens: 100
      }),
    });

    const data = await response.json();

    res.json({
      text: data.choices?.[0]?.message?.content || ""
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
})

export default router;
