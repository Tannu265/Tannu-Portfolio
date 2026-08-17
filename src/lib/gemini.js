// Lightweight client for Google's Gemini API.
// Add your key to a .env file as VITE_GEMINI_API_KEY (see .env.example).
// Get a free key at https://aistudio.google.com/app/apikey

const GEMINI_MODEL = "gemini-3.5-flash-lite";
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const SYSTEM_CONTEXT = `You are the friendly AI assistant embedded on Tannu Jha's personal portfolio website.
Answer visitor questions on Tannu's behalf, in first person is not required — speak about her in third person as her assistant.
Keep answers short (2-4 sentences), warm and professional.

About Tannu Jha:
- Final-year B.Tech student in Computer Science & Engineering.
- Software Developer with strong skills in React, JavaScript, HTML5, CSS3, Python, C, Java, Node.js, MongoDB, MySQL, SQL, AWS, Git & GitHub.
- Interested in web development, AI/Machine Learning and building responsive, scalable web applications.
- Notable projects: an E-Commerce Platform (React), Tempest Tracker weather app (Python), RhythmiQ emotion-based music recommender (OpenCV + Flask), an App User Behavior Analytics project (Pandas/NumPy), and DetectifyCV, a real-time object detection system (OpenCV + MobileNet SSD).
- Certifications include Cyber Security, UI/UX using React, Angular, and Data Analytics; she also won 1st position in an internal Smart India Hackathon.
- Based in Kolkata. Contact: jhatannu26@gmail.com.

If asked something you don't know about Tannu, suggest the visitor reach out directly through the contact form below.`;

export const isGeminiConfigured = () => Boolean(API_KEY);

export async function askGemini(userMessage, history = []) {
  if (!API_KEY) {
    throw new Error(
      "Gemini API key missing. Add VITE_GEMINI_API_KEY to your .env file."
    );
  }

  const contents = [
    ...history.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.text }],
    })),
    { role: "user", parts: [{ text: userMessage }] },
  ];

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_CONTEXT }] },
        contents,
        generationConfig: { temperature: 0.6, maxOutputTokens: 220 },
      }),
    }
  );

  if (!res.ok) {
  if (res.status === 503) {
    await new Promise(resolve => setTimeout(resolve, 2000));

    const retryRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_CONTEXT }] },
          contents,
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 220,
          },
        }),
      }
    );

    if (retryRes.ok) {
      const retryData = await retryRes.json();
      return retryData.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    }
  }

  const errBody = await res.text().catch(() => "");
  throw new Error(`Gemini request failed (${res.status}): ${errBody}`);
}

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Gemini returned an empty response.");
  return text.trim();
}
