'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedButton from './AnimatedButton';

export default function ChatPanel() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    []
  );
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleAsk = async () => {
    const text = question.trim();
    if (!text || loading) return;

    setQuestion('');
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:8000/chat?q=${encodeURIComponent(text)}`
      );
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.answer },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Connection failed. Ensure backend is running on port 8000.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white/[0.02] backdrop-blur-sm">
      {/* Header */}
      <div className="px-10 py-6 border-b border-white/20 text-[10px] tracking-[0.25em] uppercase text-white/40">
        Conversation
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-10 py-10">
        {messages.length === 0 && (
          <div className="max-w-xl mt-20">
            <h2 className="font-serif text-4xl leading-tight text-white/90 mb-6">
              Ask your document anything.
            </h2>
            <p className="text-sm text-white/40 leading-relaxed">
              Context-aware answers generated strictly from your indexed PDF.
              Clean. Grounded. Reliable.
            </p>
          </div>
        )}

        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-8"
            >
              {msg.role === 'user' ? (
                <div className="text-right">
                  <div className="inline-block bg-white text-black px-6 py-4 text-sm max-w-[65%]">
                    {msg.content}
                  </div>
                </div>
              ) : (
                <div className="max-w-[75%] border-l border-white/30 pl-6 font-serif text-base leading-relaxed text-white/80">
                  {msg.content}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="text-xs uppercase tracking-[0.2em] text-white/40">
            Synthesizing…
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-white/20 px-10 py-6">
        <div className="flex items-center gap-4">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleAsk()}
            placeholder="Ask about the document…"
            className="flex-1 bg-transparent border border-white/20 px-5 py-4 text-sm text-white focus:border-white/60 outline-none transition"
          />

          <AnimatedButton
            onClick={handleAsk}
            disabled={loading || !question.trim()}
          >
            {loading ? 'Working' : 'Ask →'}
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
}
