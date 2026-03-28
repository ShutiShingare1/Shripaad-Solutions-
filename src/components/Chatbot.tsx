import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { cn } from '@/lib/utils';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const INITIAL_MESSAGE: Message = {
  role: 'bot',
  text: 'Hello! I am Shripaad AI. How can I help you today? You can ask about our services, pricing, or contact details.',
};

const AUTO_REPLIES: Record<string, string> = {
  'website inquiry': 'We provide custom website development tailored to your business needs. Would you like to see our portfolio?',
  'pricing': 'Our pricing depends on the project scope. For a custom quote, please visit our contact page or click "Get Quote" in the navbar.',
  'contact details': 'You can reach us at info@shripaadsolutions.com or call us at +1 (555) 123-4567.',
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Check for auto-replies first
    const lowerInput = input.toLowerCase();
    let reply = '';
    for (const key in AUTO_REPLIES) {
      if (lowerInput.includes(key)) {
        reply = AUTO_REPLIES[key];
        break;
      }
    }

    if (reply) {
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: 'bot', text: reply }]);
        setIsLoading(false);
      }, 800);
      return;
    }

    // Use Gemini AI for other queries
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: input,
        config: {
          systemInstruction: 'You are Shripaad AI, a world-class virtual assistant for Shripaad Solutions, a premium IT company. Your tone is professional, futuristic, and highly helpful. You specialize in discussing Web Development, AI Solutions, and Scalable Software. If asked about contact, provide shripaadsolutions@gmail.com or 9595591999. Encourage users to get a quote.',
        },
      });

      const botMessage: Message = { role: 'bot', text: response.text || "I'm sorry, I couldn't process that." };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('AI Chatbot Error:', error);
      setMessages((prev) => [...prev, { role: 'bot', text: 'Sorry, I am having trouble connecting right now.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 40, scale: 0.9, filter: 'blur(10px)' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="glass dark:bg-zinc-950/80 rounded-[2.5rem] shadow-[0_20px_80px_rgba(0,0,0,0.3)] w-[22rem] sm:w-[26rem] mb-6 overflow-hidden flex flex-col h-[35rem] border-white/20"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-600 to-brand-400 p-6 flex justify-between items-center text-white">
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-display font-extrabold text-lg block">Shripaad AI</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] opacity-80 font-bold">Online Assistant</span>
                </div>
              </div>
              <motion.button 
                whileHover={{ rotate: 90 }}
                onClick={() => setIsOpen(false)} 
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-zinc-50/50 dark:bg-zinc-950/30">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
                >
                  <div
                    className={cn(
                      'max-w-[85%] p-4 rounded-[1.5rem] text-sm font-medium leading-relaxed shadow-sm',
                      msg.role === 'user'
                        ? 'bg-brand-600 text-white rounded-tr-none shadow-brand-500/20'
                        : 'glass dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-200 rounded-tl-none border-white/10'
                    )}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="glass dark:bg-zinc-900/80 p-4 rounded-[1.5rem] rounded-tl-none border-white/10">
                    <div className="flex space-x-1.5">
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 glass dark:bg-zinc-950/50 border-t border-white/10">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-zinc-100 dark:bg-zinc-900/50 border-none rounded-2xl px-5 py-3.5 text-sm font-medium focus:ring-2 focus:ring-brand-600 dark:text-white outline-none"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-brand-600 hover:bg-brand-700 text-white p-3.5 rounded-2xl transition-all disabled:opacity-50 shadow-lg shadow-brand-500/20"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="glow-button bg-brand-600 hover:bg-brand-700 text-white p-5 rounded-[1.5rem] shadow-2xl transition-all"
      >
        {isOpen ? <X className="w-7 h-7" /> : <MessageCircle className="w-7 h-7" />}
      </motion.button>
    </div>
  );
}
