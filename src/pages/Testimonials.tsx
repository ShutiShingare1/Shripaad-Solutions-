import { motion } from 'motion/react';
import { TESTIMONIALS } from '@/constants';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';
import { useState } from 'react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="pb-32 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-48 lg:pt-48 lg:pb-64">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-brand-50/50 to-transparent dark:from-brand-950/20" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-8"
          >
            <MessageSquare className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-bold text-brand-600 uppercase tracking-widest">Client Success</span>
          </motion.div>
          <AnimatedText
            text="Voices of Trust and Innovation."
            className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white mb-8 leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            We measure our success by the growth and satisfaction of our partners. Discover how we've helped businesses transform.
          </motion.p>
        </div>
      </section>

      {/* Featured Testimonial Slider */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 mb-32">
        <div className="relative glass dark:bg-zinc-900/50 p-12 lg:p-24 rounded-[4rem] border-brand-500/10 overflow-hidden">
          <div className="absolute top-12 right-12 opacity-10">
            <Quote className="w-48 h-48 text-brand-600" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-4">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative"
              >
                <div className="w-full aspect-square rounded-[3rem] overflow-hidden border-4 border-white dark:border-zinc-800 shadow-2xl">
                  <img
                    src={TESTIMONIALS[activeIndex].avatar}
                    alt={TESTIMONIALS[activeIndex].name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-brand-600 rounded-3xl flex items-center justify-center shadow-xl">
                  <Star className="w-10 h-10 text-white fill-white" />
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-6 h-6 fill-brand-500 text-brand-500" />
                ))}
              </div>
              <motion.p
                key={activeIndex + 'text'}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-3xl lg:text-4xl font-display font-bold text-zinc-900 dark:text-white leading-tight italic"
              >
                "{TESTIMONIALS[activeIndex].content}"
              </motion.p>
              <div>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{TESTIMONIALS[activeIndex].name}</h3>
                <p className="text-brand-600 font-bold uppercase tracking-widest text-sm">
                  {TESTIMONIALS[activeIndex].role} @ {TESTIMONIALS[activeIndex].company}
                </p>
              </div>

              <div className="flex space-x-4 pt-8">
                <button
                  onClick={prev}
                  className="w-14 h-14 rounded-2xl glass hover:bg-brand-600 hover:text-white transition-all flex items-center justify-center group"
                >
                  <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={next}
                  className="w-14 h-14 rounded-2xl glass hover:bg-brand-600 hover:text-white transition-all flex items-center justify-center group"
                >
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-12 glass dark:bg-zinc-900/50 rounded-[3rem] border-brand-500/10 hover:border-brand-500/30 transition-all duration-500 space-y-8"
            >
              <div className="flex justify-between items-start">
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-brand-500 text-brand-500" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-brand-600/20 group-hover:text-brand-600/40 transition-colors" />
              </div>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 italic leading-relaxed font-medium">
                "{t.content}"
              </p>
              <div className="flex items-center space-x-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-14 h-14 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="font-bold text-zinc-900 dark:text-white">{t.name}</h3>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-zinc-900 dark:bg-brand-950 p-16 lg:p-24 rounded-[5rem] overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 rounded-full blur-[100px] -mr-48 -mt-48" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-600/20 rounded-full blur-[100px] -ml-48 -mb-48" />
            
            <div className="relative z-10 space-y-10">
              <h2 className="text-4xl lg:text-6xl font-display font-extrabold text-white leading-tight">
                Ready to be our next <br />
                <span className="text-brand-500">success story?</span>
              </h2>
              <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-medium">
                Let's collaborate to build something extraordinary. Our team is ready to turn your vision into reality.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="glow-button bg-brand-600 text-white px-12 py-6 rounded-2xl font-bold text-lg transition-all hover:scale-105">
                  Get a Free Quote
                </button>
                <button className="px-12 py-6 rounded-2xl font-bold text-lg text-white border border-white/20 hover:bg-white/10 transition-all">
                  View Our Work
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
