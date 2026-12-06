const MAX_QUERY_LENGTH = 1200;
const LANGUAGES = new Set(["uz", "en", "ru"]);

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const query = typeof req.body?.query === "string" ? req.body.query.trim() : "";
  const language = LANGUAGES.has(req.body?.language) ? req.body.language : "en";
  const coordinates = req.body?.coordinates || null;

  if (!query) return res.status(400).json({ error: "Please enter a geography question." });
  if (query.length > MAX_QUERY_LENGTH) return res.status(413).json({ error: "Question is too long." });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: language === "uz"
        ? "AI hali yoqilmagan. Vercel sozlamalariga GEMINI_API_KEY qo‘shing."
        : language === "ru"
          ? "ИИ пока не включён. Добавьте GEMINI_API_KEY в настройки Vercel."
          : "AI is not configured yet. Add GEMINI_API_KEY in Vercel Project Settings → Environment Variables."
    });
  }

  const languageName = { uz: "Uzbek (Latin)", en: "English", ru: "Russian" }[language];
  const systemInstruction = [
    "You are TerraCognita AI, a careful geography and Earth-science research assistant.",
    "Answer in " + languageName + ".",
    "Be accurate, structured and concise. Distinguish measured facts from estimates.",
    "Do not invent statistics, dates, coordinates or citations. If uncertain, say so.",
    "Use Google Search grounding when available. Prefer official and scientific sources such as UN agencies, World Bank, national statistics agencies, NASA, NOAA and peer-reviewed institutions.",
    "Format the answer with a short title, a clear explanation and useful key facts. Do not output raw JSON."
  ].join("\n\n");

  const input = [
    coordinates && Number.isFinite(coordinates.lat) && Number.isFinite(coordinates.lon)
      ? "The user's current map focus is approximately latitude " + coordinates.lat + ", longitude " + coordinates.lon + ". Use only if relevant."
      : "",
    "Question: " + query
  ].filter(Boolean).join("\n\n");

  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
        "Api-Revision": "2026-05-20"
      },
      body: JSON.stringify({
        model: "gemini-3.5-flash-lite",
        input,
        system_instruction: systemInstruction,
        tools: [{ type: "google_search" }],
        generation_config: { max_output_tokens: 1800 },
        store: false
      })
    });

    const payload = await response.json();
    if (!response.ok) {
      const message = payload?.error?.message || "The AI provider returned an error.";
      return res.status(response.status === 429 ? 429 : 502).json({ error: message });
    }

    const outputSteps = (payload?.steps || []).filter(step => step.type === "model_output");
    const textBlocks = outputSteps.flatMap(step => step.content || []).filter(block => block.type === "text");
    const answer = textBlocks.map(block => block.text || "").join("\n").trim();

    if (!answer) {
      const providerError = payload?.errors?.[0]?.message;
      return res.status(502).json({ error: providerError || "The AI provider returned an empty answer." });
    }

    const sources = [];
    const seen = new Set();
    for (const block of textBlocks) {
      for (const annotation of block.annotations || []) {
        if (annotation.type !== "url_citation" || !annotation.url || seen.has(annotation.url)) continue;
        seen.add(annotation.url);
        sources.push({
          name: annotation.title || annotation.url,
          url: annotation.url
        });
      }
    }

    return res.status(200).json({
      title: query.length > 72 ? query.slice(0, 69) + "…" : query,
      answer,
      sources,
      grounded: sources.length > 0,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    return res.status(502).json({ error: "Unable to reach the AI service. Please try again." });
  }
};
