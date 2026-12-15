export default async function handler(req, res) {
  const API_KEY = process.env.GEMINI_KEY;
  const { prompt, model } = req.body;
  const MODEL = model || "gemma-4-26b-a4b-it"; // now actually configurable

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error(`Gemini error (model=${MODEL}):`, JSON.stringify(data));
      return res.status(500).json({ error: data });
    }

    const candidate = data?.candidates?.[0];
    const text = candidate?.content?.parts?.[0]?.text || null;

    if (!text) {
      // 200 OK but no usable text -- log why instead of staying silent
      console.error(
        `Gemini returned no text (model=${MODEL}). finishReason=${candidate?.finishReason}`,
        JSON.stringify(data)
      );
    }

    res.status(200).json({ result: text });

  } catch (err) {
    console.error("Server error calling Gemini:", err);
    res.status(500).json({ error: "Server error" });
  }
}
