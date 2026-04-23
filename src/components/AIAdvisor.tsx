import { useState, FormEvent } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, Send, Bot, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function AIAdvisor() {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Hello! I am your Bestlady Beauty Assistant. How can I help you today? I can recommend products for your skin type, suggest hair care routines, or help you find salon equipment.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    const userMessage = prompt;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setPrompt('');
    setIsLoading(true);

    try {
      const response = await genAI.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: `You are a professional beauty and salon consultant for Bestlady Boutique in Kitale. 
          Your tone is elegant, helpful, and premium. 
          Suggest products from Categories: Hair Care (wigs, braids, relaxers), Nail Care (gel, UV lamps), Skincare (lotions, serums), Cosmetics, and Salon Tools.
          Keep responses concise and encourage visiting the store in Kitale or ordering via WhatsApp. 
          If asked about price, mention they are "affordable and professional grade".`,
        }
      });
      
      const botText = response.text || "I'm sorry, I couldn't process that. Please visit our store in Kitale for expert advice!";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: "I'm having a bit of a moment. Please contact our Kitale team directly via WhatsApp!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 left-8 z-[100] flex items-center gap-3 bg-brand-dark text-white px-6 py-4 rounded-full shadow-2xl overflow-hidden group"
      >
        <div className="absolute inset-0 bg-brand-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <Sparkles className="w-5 h-5 relative z-10" />
        <span className="text-xs font-bold tracking-widest uppercase relative z-10">Beauty Advisor</span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-28 left-8 z-[110] w-[90vw] md:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-brand-pink"
          >
            {/* Header */}
            <div className="bg-brand-dark p-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center">
                  <Sparkles className="text-white w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-serif font-bold">Bestlady AI</h3>
                  <span className="text-brand-accent text-[10px] uppercase tracking-widest">Beauty Expert</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'user' 
                    ? 'bg-brand-pink text-brand-dark rounded-tr-none' 
                    : 'bg-neutral-100 text-brand-dark rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-neutral-100 p-4 rounded-2xl rounded-tl-none">
                    <Loader2 className="w-5 h-5 animate-spin text-brand-gold" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-6 border-t border-neutral-100 flex gap-3">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask about hair care..."
                className="flex-1 bg-neutral-100 border-none rounded-xl px-4 text-sm focus:ring-1 focus:ring-brand-gold"
              />
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-12 h-12 rounded-xl bg-brand-dark text-white flex items-center justify-center hover:bg-brand-gold transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
