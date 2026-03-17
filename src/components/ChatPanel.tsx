import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, X, Loader2 } from 'lucide-react';
import { getAdvisorResponse } from '../services/gemini';
import { cn } from '../lib/utils';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface ChatPanelProps {
  advisor: {
    name: string;
    role: string;
    systemInstruction: string;
    icon: any;
  };
  onClose: () => void;
}

export default function ChatPanel({ advisor, onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: `Hello, I am your ${advisor.name}. How can I assist you with your RWA tokenization strategy today?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));
      
      const response = await getAdvisorResponse(advisor.systemInstruction, history, userMessage);
      setMessages(prev => [...prev, { role: 'model', content: response || "I'm sorry, I couldn't process that request." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "Error: Failed to connect to the advisor. Please check your API key." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="fixed right-0 top-0 h-full w-full max-w-md bg-[#141414] border-l border-[#2a2a2a] shadow-2xl z-50 flex flex-col"
    >
      <div className="p-4 border-bottom border-[#2a2a2a] flex items-center justify-between bg-[#1a1a1a]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
            <advisor.icon size={20} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-white">{advisor.name}</h3>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider">{advisor.role}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-zinc-400 transition-colors">
          <X size={20} />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}>
            <div className={cn(
              "p-2 rounded-lg h-fit",
              msg.role === 'user' ? "bg-emerald-500 text-white" : "bg-[#2a2a2a] text-zinc-300"
            )}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={cn(
              "max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed",
              msg.role === 'user' ? "bg-emerald-600 text-white rounded-tr-none" : "bg-[#1f1f1f] border border-[#2a2a2a] text-zinc-300 rounded-tl-none"
            )}>
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="p-2 rounded-lg bg-[#2a2a2a] text-zinc-300">
              <Bot size={16} />
            </div>
            <div className="bg-[#1f1f1f] border border-[#2a2a2a] p-3 rounded-2xl rounded-tl-none">
              <Loader2 size={16} className="animate-spin text-emerald-500" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-[#2a2a2a] bg-[#1a1a1a]">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="Ask for advice..."
            className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl p-3 pr-12 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50 resize-none h-24"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-3 bottom-3 p-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Send size={16} />
          </button>
        </div>
        <p className="text-[10px] text-zinc-600 mt-2 text-center">
          AI-generated advice. Not a substitute for professional counsel.
        </p>
      </div>
    </motion.div>
  );
}
