import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import { FaPaperPlane } from "react-icons/fa";
import { askGemini, isGeminiConfigured } from "../lib/gemini";

const STARTER_PROMPTS = [
  "What are Tannu's core skills?",
  "Tell me about her top project",
  "Is she available for opportunities?",
];

const GeminiChat = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm Tannu's AI assistant, powered by Gemini. Ask me anything about her skills, projects or background.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);
  const configured = isGeminiConfigured();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError("");
    const nextMessages = [...messages, { role: "user", text: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const reply = await askGemini(trimmed, messages);
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="glass-card rounded-2xl p-6 md:p-8 flex flex-col h-[520px]"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-teal-900/40 border border-teal-400/30 text-teal-300 text-lg">
          <HiSparkles />
        </div>
        <div>
          <h3 className="font-semibold font-display">Ask my AI Assistant</h3>
          <p className="text-xs text-gray-500">Powered by Google Gemini</p>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="chat-scroll flex-1 overflow-y-auto space-y-3 pr-1 mb-4"
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
              m.role === "user"
                ? "chat-bubble-user ml-auto text-white"
                : "chat-bubble-ai text-gray-200"
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && (
          <div className="chat-bubble-ai max-w-[60%] rounded-xl px-4 py-2.5 text-sm text-gray-400">
            Thinking…
          </div>
        )}
        {error && (
          <div className="text-xs text-amber-400 bg-amber-950/30 border border-amber-500/20 rounded-lg px-3 py-2">
            {error}
            {!configured && (
              <>
                {" "}
                Add <code>VITE_GEMINI_API_KEY</code> to a <code>.env</code>{" "}
                file (see <code>.env.example</code>) and restart the dev
                server.
              </>
            )}
          </div>
        )}
      </div>

      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {STARTER_PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => sendMessage(p)}
              className="text-xs px-3 py-1.5 rounded-full border border-teal-400/25 text-teal-300 hover:bg-teal-900/30 transition"
            >
              {p}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question…"
          className="flex-1 bg-neutral-900/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-teal-400 transition duration-300"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="w-11 h-11 shrink-0 flex items-center justify-center rounded-lg bg-teal-600 hover:bg-teal-500 disabled:opacity-40 transition duration-300"
        >
          <FaPaperPlane className="text-sm" />
        </button>
      </form>
    </motion.div>
  );
};

export default GeminiChat;
