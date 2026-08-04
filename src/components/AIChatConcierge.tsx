import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Send, Bot, User, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import { ChatMessage } from '../types';
import { HERO_TEXT } from '../data/content';

interface AIChatConciergeProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const AIChatConcierge: React.FC<AIChatConciergeProps> = ({ isOpen, onClose, onOpenBooking }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      sender: "ai",
      text: "Welcome to Cross Chic Transformation's Private Concierge. I am Aria, your executive styling advisor. How may I assist your transformation vision today in total confidence?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "How does beard-shadow color correction work?",
    "What should I expect during my first visit?",
    "How do I choose the best wig for my face shape?",
    "Tell me about Pan-India private hotel visits.",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messages.map(m => ({ role: m.sender, content: m.text })),
          userMessage: query,
        }),
      });

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.response || data.fallback || "Thank you for reaching out. Your transformation vision is completely confidential with us.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: "Thank you for your inquiry. Our senior styling team is dedicated to your 100% privacy and comfort. You may also connect with us on WhatsApp for instant confidential assistance.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl p-4 sm:p-6 flex items-center justify-end animate-in slide-in-from-right duration-300">
      <div className="relative w-full max-w-lg h-[90vh] bg-[#090909] rounded-3xl border border-[#B76E79]/40 shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* Chat Drawer Header */}
        <div className="p-5 bg-gradient-to-r from-[#120f14] via-[#090909] to-[#120f14] border-b border-[#B76E79]/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B76E79] to-[#CFAF5A] p-[1px] flex items-center justify-center">
              <div className="w-full h-full bg-[#090909] rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#F8D9E0]" />
              </div>
            </div>
            <div>
              <h3 className="font-serif-luxury text-base font-bold text-white flex items-center gap-2">
                <span>Aria • Private AI Stylist</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </h3>
              <p className="text-[10px] text-[#CFAF5A] uppercase tracking-wider flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#B76E79]" />
                <span>100% Encrypted Private Chat</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-900 text-slate-300 hover:text-white border border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Message Thread */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-[#B76E79] text-slate-950 font-bold'
                    : 'bg-slate-900 border border-[#B76E79]/40 text-[#F8D9E0]'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-[#B76E79] to-[#9B535E] text-slate-950 font-medium'
                    : 'glass-panel text-slate-200 border border-[#B76E79]/20'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <span className="text-[9px] opacity-60 block text-right mt-1.5">{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#CFAF5A] italic pl-2">
              <Sparkles className="w-3.5 h-3.5 animate-spin text-[#B76E79]" />
              <span>Aria is formulating expert confidential advice...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 border-t border-slate-900 bg-[#090909]/90 overflow-x-auto scrollbar-none flex gap-2">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-3 py-1.5 rounded-full text-[11px] glass-panel border border-[#B76E79]/30 text-slate-300 hover:text-white shrink-0 hover:bg-[#B76E79]/20 transition-all"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-4 bg-[#090909] border-t border-slate-800/80 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Aria about makeup, wigs, styling, or privacy..."
            className="flex-1 px-4 py-3 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none"
          />

          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="p-3 rounded-full bg-gradient-to-r from-[#B76E79] to-[#CFAF5A] text-slate-950 hover:brightness-110 disabled:opacity-40 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom CTA bar */}
        <div className="p-2 bg-slate-950 text-center text-[10px] text-slate-400 border-t border-slate-900 flex justify-between items-center px-4">
          <span>Ready to book?</span>
          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="text-[#F8D9E0] hover:underline font-semibold"
          >
            Reserve Private Suite →
          </button>
        </div>
      </div>
    </div>
  );
};
