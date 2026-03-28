import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '@/constants';
import { Plus, Minus, Search, HelpCircle, MessageCircle, ArrowRight } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';
import { cn } from '@/lib/utils';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQS.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-32 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-48 lg:pt-48 lg:pb-64">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-brand-50/50 to-transparent dark:from-brand-950/20" />
          <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-8"
          >
            <HelpCircle className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-bold text-brand-600 uppercase tracking-widest">Support Center</span>
          </motion.div>
          <AnimatedText
            text="How can we help you today?"
            className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white mb-8 leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium mb-12"
          >
            Find answers to common questions about our services, processes, and how we can help your business grow.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="max-w-2xl mx-auto relative group"
          >
            <div className="absolute inset-0 bg-brand-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative glass dark:bg-zinc-900/50 rounded-3xl flex items-center px-8 py-6 border-brand-500/10 group-hover:border-brand-500/30 transition-all">
              <Search className="w-6 h-6 text-zinc-400 mr-4" />
              <input
                type="text"
                placeholder="Search for questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none outline-none text-lg font-medium text-zinc-900 dark:text-white placeholder:text-zinc-500"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 mb-32">
        <div className="space-y-6">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, i) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className={cn(
                  "glass dark:bg-zinc-900/50 rounded-[2.5rem] overflow-hidden border-brand-500/10 hover:border-brand-500/30 transition-all duration-500",
                  openId === faq.id && "border-brand-500/40 ring-1 ring-brand-500/20 shadow-2xl shadow-brand-500/5"
                )}
              >
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full px-10 py-8 flex items-center justify-between text-left group"
                >
                  <span className={cn(
                    "text-xl lg:text-2xl font-display font-bold transition-colors",
                    openId === faq.id ? "text-brand-600" : "text-zinc-900 dark:text-white group-hover:text-brand-600"
                  )}>
                    {faq.question}
                  </span>
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500",
                    openId === faq.id ? "bg-brand-600 text-white rotate-180" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 group-hover:bg-brand-100 dark:group-hover:bg-brand-900/30 group-hover:text-brand-600"
                  )}>
                    {openId === faq.id ? (
                      <Minus className="w-6 h-6" />
                    ) : (
                      <Plus className="w-6 h-6" />
                    )}
                  </div>
                </button>
                <AnimatePresence>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="px-10 pb-10 text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium border-t border-brand-500/5 pt-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-24 glass rounded-[3rem]">
              <p className="text-2xl font-display font-bold text-zinc-500">No results found for "{searchQuery}"</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-4 text-brand-600 font-bold hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Contact Support */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass dark:bg-zinc-900/50 p-16 rounded-[4rem] border-brand-500/10 space-y-8"
          >
            <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/30 rounded-2xl flex items-center justify-center text-brand-600">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-display font-bold text-zinc-900 dark:text-white">Still have questions?</h3>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
              Our dedicated support team is here to help you with any specific queries you might have.
            </p>
            <button className="inline-flex items-center text-brand-600 font-bold group">
              Contact Support <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 dark:bg-brand-950 p-16 rounded-[4rem] space-y-8 text-white"
          >
            <div className="w-16 h-16 bg-brand-500/20 rounded-2xl flex items-center justify-center text-brand-500">
              <HelpCircle className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-display font-bold">Need a custom solution?</h3>
            <p className="text-lg text-zinc-400 font-medium leading-relaxed">
              Book a free consultation with our experts to discuss your project requirements in detail.
            </p>
            <button className="glow-button bg-brand-600 text-white px-10 py-5 rounded-2xl font-bold transition-all hover:scale-105">
              Schedule a Call
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
