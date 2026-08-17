# Tannu Jha — Portfolio

A personal portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

## Gemini AI chat ("Ask my AI Assistant")

The Contact section includes a small AI assistant, powered by Google's
Gemini API, that answers visitor questions about your background.

1. Get a free API key at https://aistudio.google.com/app/apikey
2. Copy `.env.example` to `.env`
3. Paste your key into `.env`:
   ```
   VITE_GEMINI_API_KEY=your_key_here
   ```
4. Restart `npm run dev`

Without a key, the chat widget still renders and will show a friendly
message asking you to add one — the rest of the site works normally.

## Build

```bash
npm run build
```
