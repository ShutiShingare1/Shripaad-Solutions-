import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Filter, ArrowUpRight, Github, Layout, Cpu, Smartphone } from 'lucide-react';
import { PROJECTS } from '@/constants';
import AnimatedText from '@/components/AnimatedText';
import { cn } from '@/lib/utils';

const CATEGORIES = ['All', 'Web Development', 'AI Services', 'Mobile App'];

const CATEGORY_ICONS: Record<string, any> = {
  'All': Layout,
  'Web Development': Globe,
  'AI Services': Cpu,
  'Mobile App': Smartphone,
};

import { Globe } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = PROJECTS.filter(
    (p) => filter === 'All' || p.category === filter
  );

  return (
    <div className="pb-32 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-48 lg:pt-48 lg:pb-64">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-brand-50/50 to-transparent dark:from-brand-950/20" />
          <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-8"
          >
            <span className="text-sm font-bold text-brand-600 uppercase tracking-widest">Our Portfolio</span>
          </motion.div>
          <AnimatedText
            text="Crafting Digital Excellence"
            className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white mb-8 leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Explore our latest projects where innovation meets execution. We build solutions that drive real business value.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 mb-20 relative z-10">
        <div className="glass p-4 rounded-[3rem] flex flex-wrap items-center justify-center gap-4 border-brand-500/10">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat] || Layout;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "flex items-center space-x-2 px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 uppercase tracking-widest",
                  filter === cat
                    ? "bg-brand-600 text-white shadow-2xl shadow-brand-500/40 scale-105"
                    : "bg-white/50 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 hover:text-brand-600"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[4rem] bg-zinc-100 dark:bg-zinc-800 border border-brand-500/10 group-hover:border-brand-500/30 transition-all duration-500">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-12">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInHover={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <span className="inline-block px-4 py-1.5 bg-brand-600 text-white text-xs font-bold rounded-full uppercase tracking-widest">
                        {project.category}
                      </span>
                      <h3 className="text-4xl font-display font-extrabold text-white leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-zinc-300 text-lg font-medium line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex items-center space-x-6 pt-4">
                        <button className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-zinc-950 hover:bg-brand-600 hover:text-white transition-all duration-300 hover:scale-110">
                          <ArrowUpRight className="w-6 h-6" />
                        </button>
                        <button className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white hover:bg-brand-600 transition-all duration-300 hover:scale-110">
                          <Github className="w-6 h-6" />
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </div>
                
                {/* Content below (for mobile/fallback) */}
                <div className="mt-8 px-4 lg:hidden">
                  <span className="text-brand-600 text-xs font-bold uppercase tracking-widest">{project.category}</span>
                  <h3 className="text-2xl font-display font-extrabold text-zinc-900 dark:text-white mt-2">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass p-16 lg:p-24 rounded-[5rem] text-center space-y-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px] -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px] -ml-32 -mb-32" />
            
            <h2 className="text-4xl lg:text-6xl font-display font-extrabold text-zinc-900 dark:text-white leading-tight">
              Have a project in mind? <br />
              <span className="text-brand-600">Let's build it together.</span>
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
              We're always looking for new challenges and exciting projects. Reach out and let's start a conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="glow-button bg-brand-600 text-white px-12 py-6 rounded-3xl font-bold text-lg w-full sm:w-auto transition-all hover:scale-105">
                Start a Project
              </button>
              <button className="glass px-12 py-6 rounded-3xl font-bold text-lg w-full sm:w-auto hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
