import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

const SUGGESTIONS = [
  "Who is Omid?",
  "Show me his network work",
  "What's his stack?",
  "How can I hire him?",
];

const transport = new DefaultChatTransport({ api: "/api/chat" });

function partsToText(m: UIMessage) {
  return m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status, error } = useChat({
    transport,
    onError: (e) => console.error(e),
  });

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, status]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  const send = async (text: string) => {
    const t = text.trim();
    if (!t) return;
    setInput("");
    await sendMessage({ text: t });
  };

  const isBusy = status === "submitted" || status === "streaming";

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.5, type: "spring", stiffness: 200, damping: 18 }}
        onClick={() => setOpen((v) => !v)}
        aria-label="Open NOVA assistant"
        data-cursor="hover"
        className="group fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/80 backdrop-blur-xl transition-all hover:scale-110 hover:border-white sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
      >
        <div className="absolute inset-0 rounded-full bg-white/5" />
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="white" strokeWidth="1.5" fill="none">
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          ) : (
            <div className="relative h-6 w-6">
              <div className="absolute inset-0 rotate-45 border border-white" />
              <div className="absolute inset-1.5 bg-white" />
              <motion.div
                animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border border-white"
              />
            </div>
          )}
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-24 z-[60] flex h-[70svh] max-h-[640px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-black/85 backdrop-blur-2xl sm:bottom-28 sm:left-auto sm:right-8 sm:w-[420px]"
          >
            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <div className="flex items-center gap-3">
                <div className="relative h-8 w-8">
                  <div className="absolute inset-0 rotate-45 border border-white" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-1 rounded-full border border-white/40 border-t-white"
                  />
                </div>
                <div>
                  <div className="font-display text-sm font-light text-white">NOVA</div>
                  <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
                    <span className="h-1 w-1 animate-pulse rounded-full bg-white" />
                    Portfolio assistant
                  </div>
                </div>
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">v.1.0</div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {messages.length === 0 && (
                <div className="space-y-4">
                  <div className="font-display text-2xl font-light leading-tight text-white">
                    Hi, I'm <span className="text-stroke">NOVA</span>.<br />
                    Ask me anything about Omid.
                  </div>
                  <div className="space-y-1.5">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="group flex w-full items-center justify-between rounded-lg border border-white/10 px-3 py-2.5 text-left text-xs text-white/70 transition-all hover:border-white/40 hover:bg-white/[0.03] hover:text-white"
                      >
                        <span>{s}</span>
                        <span className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => {
                const text = partsToText(m);
                if (m.role === "user") {
                  return (
                    <div key={m.id} className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-sm text-black">
                        {text}
                      </div>
                    </div>
                  );
                }
                return (
                  <div key={m.id} className="flex">
                    <div className="max-w-[90%] text-sm leading-relaxed text-white/90">
                      <div className="mb-1.5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
                        <div className="h-1 w-1 rounded-full bg-white" />
                        NOVA
                      </div>
                      <div className="prose prose-sm prose-invert max-w-none prose-p:my-1.5 prose-ul:my-1.5 prose-strong:text-white prose-a:text-white">
                        <ReactMarkdown>{text}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                );
              })}

              {status === "submitted" && (
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  >
                    thinking
                  </motion.span>
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                        className="h-1 w-1 rounded-full bg-white"
                      />
                    ))}
                  </span>
                </div>
              )}

              {error && (
                <div className="rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs text-white/70">
                  Couldn't reach NOVA. Try again in a moment.
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!isBusy) send(input);
              }}
              className="border-t border-white/10 p-3"
            >
              <div className="flex items-end gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-3 py-2 transition-colors focus-within:border-white/40">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      if (!isBusy) send(input);
                    }
                  }}
                  placeholder="Message NOVA…"
                  className="flex-1 resize-none bg-transparent py-1.5 text-sm text-white outline-none placeholder:text-white/30"
                />
                <button
                  type="submit"
                  disabled={isBusy || !input.trim()}
                  data-cursor="hover"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-black transition-opacity disabled:opacity-30"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
              <div className="mt-2 px-1 font-mono text-[9px] uppercase tracking-[0.3em] text-white/30">
                ↵ to send · ⇧↵ for new line · Powered by Lovable AI
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
