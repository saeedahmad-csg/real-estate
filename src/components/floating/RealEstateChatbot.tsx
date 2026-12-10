"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronDown, MessageCircle, Send, Sparkles, X } from "lucide-react";

type ChatMessage = { id: number; role: "assistant" | "user"; content: string };

const suggestions = [
  "Show me villas in Dubai",
  "Find properties under $20 million",
  "What is the buying process?",
];

const welcomeMessage =
  "Welcome to Elite Homes. I can help you explore our sample property listings, compare homes, understand the buying process and connect with our team. What are you looking for?";

export default function RealEstateChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: "assistant", content: welcomeMessage },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messageEndRef = useRef<HTMLDivElement>(null);
  const sendingRef = useRef(false);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const sendMessage = async (value: string) => {
    const question = value.trim();
    if (!question || sendingRef.current) return;

    sendingRef.current = true;
    const history = messages.slice(-8).map(({ role, content }) => ({ role, content }));
    setMessages((current) => [...current, { id: Date.now(), role: "user", content: question }]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history }),
        signal: AbortSignal.timeout(25_000),
      });
      const data = await response.json().catch(() => ({})) as { answer?: string; error?: string };

      if (!response.ok || !data.answer) {
        throw new Error(data.error || "The assistant couldn't respond right now. Please try again.");
      }

      setMessages((current) => [
        ...current,
        { id: Date.now() + 1, role: "assistant", content: data.answer as string },
      ]);
    } catch (error) {
      const message =
        error instanceof Error && error.name === "TimeoutError"
          ? "The assistant took too long to respond. Please try again."
          : error instanceof Error && error.message !== "Failed to fetch"
            ? error.message
            : "I'm unable to reach the assistant right now. Please check your connection and try again, or contact our team through the website form.";

      setMessages((current) => [
        ...current,
        { id: Date.now() + 1, role: "assistant", content: message },
      ]);
    } finally {
      sendingRef.current = false;
      setIsTyping(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Elite Homes AI assistant"
            className="absolute bottom-[76px] right-0 flex h-[min(560px,calc(100dvh-120px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-luxury-border bg-white shadow-2xl shadow-charcoal/15"
          >
            <header className="flex items-center justify-between bg-charcoal px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bronze/20 text-[#d8ad7b]">
                  <Sparkles size={19} />
                </div>
                <div>
                  <p className="font-serif text-base tracking-wide">Elite Homes Assistant</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-white/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Property concierge
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <ChevronDown size={20} />
              </button>
            </header>


            <div aria-live="polite" className="flex-1 space-y-4 overflow-y-auto bg-[#fbfaf8] p-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  {message.role === "assistant" && (
                    <div className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bronze/10 text-bronze">
                      <Bot size={15} />
                    </div>
                  )}
                  <div
                    className={`max-w-[84%] whitespace-pre-wrap rounded-2xl px-3.5 py-3 text-[12px] leading-relaxed shadow-sm ${message.role === "user" ? "rounded-br-sm bg-charcoal text-white" : "rounded-bl-sm border border-luxury-border bg-white text-charcoal"}`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-2 text-xs text-luxury-text-secondary">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-bronze/10 text-bronze">
                    <Bot size={15} />
                  </span>
                  Assistant is thinking…
                </div>
              )}
              {messages.length === 1 && (
                <div className="space-y-2 pl-9">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-luxury-text-secondary">
                    Suggested questions
                  </p>
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void sendMessage(suggestion)}
                      className="block w-full rounded-xl border border-luxury-border bg-white px-3 py-2 text-left text-[11px] text-charcoal transition hover:border-bronze hover:text-bronze"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
              <div ref={messageEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="border-t border-luxury-border bg-white p-3">
              <div className="flex items-center gap-2 rounded-xl border border-luxury-border bg-[#fbfaf8] p-1.5 pl-3 focus-within:border-bronze">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about buying, investing..."
                  aria-label="Your question"
                  disabled={isTyping}
                  maxLength={1000}
                  className="min-w-0 flex-1 bg-transparent py-2 text-xs text-charcoal outline-none placeholder:text-luxury-text-secondary/60"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-bronze text-white transition hover:bg-bronze-hover disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send size={15} />
                </button>
              </div>
              <p className="mt-2 text-center text-[9px] text-luxury-text-secondary/70">
                Elite Homes virtual concierge
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Close assistant" : "Open AI assistant"}
        aria-expanded={isOpen}
        className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-charcoal text-[#e1bd91] shadow-xl shadow-charcoal/20 transition-colors hover:bg-bronze hover:text-white"
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={23} />}
        {!isOpen && <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />}
      </motion.button>
    </div>
  );
}
