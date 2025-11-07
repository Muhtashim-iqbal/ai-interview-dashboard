// netlify/functions/feedback.js

const fetch = require("node-fetch"); 

// IMPORTANT: The OPENAI_API_KEY is read from Netlify's environment settings.
const OPENAI_KEY = process.env.OPENAI_API_KEY;
const OPENAI_URL = "https://api.openai.com/v1/chat/completions";

exports.handler = async function (event, context) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Only POST allowed" };
  }

  // Check if API key is set before proceeding
  if (!OPENAI_KEY) {
    return { statusCode: 500, body: JSON.stringify({ error: "Server missing OPENAI_API_KEY" }) };
  }

  try {
    const { question, answer } = JSON.parse(event.body || "{}");
    if (!question || !answer) {
      return { statusCode: 400, body: JSON.stringify({ error: "Missing question or answer" }) };
    }

    // 🧠 Prompt Engineering: Instructing the AI on its role and output format.
    const system = "You are an expert interview coach. Provide a numeric score 0-100, a one-sentence summary, and 2-3 concise improvement suggestions in JSON.";
    const userPrompt = `Question: ${question}\n\nCandidate answer: ${answer}\n\nReturn JSON: { "score": number, "summary": string, "suggestions": [string] }`;

    const resp = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini", // Cost-effective model for this task
        messages: [
          { role: "system", content: system },
          { role: "user", content: userPrompt }
        ],
        max_tokens: 300,
        temperature: 0.2, // Low temperature for deterministic, structured grading
      }),
    });

    if (!resp.ok) {
      // Handle non-200 responses from OpenAI
      const errText = await resp.text();
      return { statusCode: 500, body: JSON.stringify({ error: "OpenAI API call failed", details: errText }) };
    }

    const data = await resp.json();
    const assistantText = data.choices?.[0]?.message?.content ?? "";
    
    // Attempt to parse the expected JSON response
    let parsed;
    try {
      parsed = JSON.parse(assistantText);
    } catch (e) {
      // Graceful fallback if AI returns non-JSON text
      parsed = { score: null, summary: `Error: AI returned unparseable text. Details: ${assistantText.slice(0, 50)}...`, suggestions: [] };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true, feedback: parsed }),
      headers: { "Content-Type": "application/json" }
    };
  } catch (err) {
    // Catch internal server errors (e.g., failed JSON.parse of event.body)
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};