import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/ia", async (req, res) => {
    const { text, name } = req.body;

    const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_KEY}`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `Actúa como mentor bíblico sabio. Alumno: ${name}. Responde con base bíblica y brevedad a: ${text}`
                    }]
                }]
            })
        }
    );

    const data = await r.json();
    const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text
        || "La sabiduría guarda silencio por ahora.";

    res.json({ text: reply });
});

app.listen(3000, () => console.log("IA bíblica activa"));