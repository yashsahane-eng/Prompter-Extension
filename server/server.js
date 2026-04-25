/**
 * Build Engine — Backend Server (Step 5)
 *
 * Simple Express proxy that receives raw prompts from
 * the extension and returns AI-improved versions.
 *
 * API keys stay server-side — never exposed to the extension.
 *
 * Usage:
 *   1. Copy .env.example to .env and add your OpenAI API key
 *   2. npm install
 *   3. npm run dev
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { OpenAI } = require("openai");

const app = express();
const PORT = process.env.PORT || 3111;

// ── Middleware ──────────────────────────────────────────────────
app.use(cors({
  origin: [
    "https://chatgpt.com",
    "https://chat.openai.com",
    "chrome-extension://*",
  ],
  methods: ["POST"],
}));
app.use(express.json({ limit: "10kb" }));

// ── OpenAI client ──────────────────────────────────────────────
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ── System prompt for the LLM ──────────────────────────────────
const SYSTEM_PROMPT = `You are a prompt engineering expert. Your job is to transform rough, vague user prompts into structured, development-ready prompts.

When given a raw prompt, return an improved version that includes these sections:

**Objective:** A clear, specific statement of what needs to be built or done.

**Functional Requirements:**
A numbered list of 5-8 concrete features or capabilities.

**Constraints:**
A bulleted list of 3-5 technical or design constraints.

**Edge Cases to Handle:**
A bulleted list of 3-5 edge cases or error scenarios to consider.

**Expected Output:** A single sentence describing the expected deliverable.

Rules:
- Keep the user's original intent — do not change what they want to build.
- Add specific, actionable technical detail.
- If the user mentions a tech stack, incorporate it. If not, suggest one.
- Be concise — each section should be brief and scannable.
- Return ONLY the improved prompt text. No preamble, no explanation.`;

// ── Routes ─────────────────────────────────────────────────────

/**
 * POST /improve
 * Body: { "prompt": "Build me a SaaS dashboard" }
 * Returns: { "improvedPrompt": "..." }
 */
app.post("/improve", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== "string" || prompt.trim().length < 3) {
      return res.status(400).json({
        error: "Prompt is required and must be at least 3 characters.",
      });
    }

    console.log(`[Build Engine] Improving prompt: "${prompt.slice(0, 80)}..."`);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt.trim() },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    });

    const improvedPrompt = completion.choices[0]?.message?.content?.trim();

    if (!improvedPrompt) {
      throw new Error("Empty response from LLM");
    }

    console.log(`[Build Engine] Improved prompt generated (${improvedPrompt.length} chars)`);

    return res.json({ improvedPrompt });

  } catch (error) {
    console.error("[Build Engine] Error:", error.message);

    // Distinguish between API errors and server errors
    if (error.status === 401) {
      return res.status(500).json({ error: "Invalid API key. Check your .env file." });
    }
    if (error.status === 429) {
      return res.status(429).json({ error: "Rate limit exceeded. Please wait a moment." });
    }

    return res.status(500).json({
      error: "Failed to improve prompt. Please try again.",
    });
  }
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "build-engine-server" });
});

// ── Start ──────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`[Build Engine] Server running on http://localhost:${PORT}`);
  console.log(`[Build Engine] POST /improve ready`);

  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.includes("your-api-key")) {
    console.warn("[Build Engine] ⚠ No valid OPENAI_API_KEY found in .env");
  }
});
