import { motion } from 'motion/react';
import { Globe, Code, Cpu, Smartphone, Cloud, TrendingUp, ArrowRight, CheckCircle2, Zap, Shield, Rocket, Target } from 'lucide-react';
import { SERVICES } from '@/constants';
import AnimatedText from '@/components/AnimatedText';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const ICON_MAP: Record<string, any> = {
  Globe,
  Code,
  Cpu,
  Smartphone,
  Cloud,
  TrendingUp,
};

const PROCESS = [
  { step: '01', title: 'Discovery', desc: 'We dive deep into your business goals, target audience, and technical requirements to build a solid foundation.', icon: Search },
  { step: '02', title: 'Strategy', desc: 'Our experts craft a comprehensive roadmap, choosing the right tech stack and architecture for scalability.', icon: Target },
  { step: '03', title: 'Execution', desc: 'Agile development with continuous feedback loops ensures we build exactly what you need, with precision.', icon: Zap },
  { step: '04', title: 'Delivery', desc: 'Rigorous testing followed by a smooth launch and ongoing support to ensure your long-term success.', icon: Rocket },
];

import { Search, Target as TargetIcon } from 'lucide-react';

export default function Services() {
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
            <span className="text-sm font-bold text-brand-600 uppercase tracking-widest">Our Expertise</span>
          </motion.div>
          <AnimatedText
            text="Comprehensive IT Solutions for the Modern Era"
            className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white mb-8 leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            From web development to AI-driven automation, we provide the tools and expertise to transform your digital presence.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Globe;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group p-12 glass dark:bg-zinc-900/50 rounded-[4rem] border-brand-500/10 hover:border-brand-500/30 transition-all duration-500 hover:-translate-y-4"
              >
                <div className="w-20 h-20 bg-brand-50 dark:bg-brand-900/20 rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-brand-600 group-hover:scale-110 transition-all duration-500">
                  <Icon className="text-brand-600 group-hover:text-white w-10 h-10 transition-colors" />
                </div>
                <h3 className="text-3xl font-display font-extrabold text-zinc-900 dark:text-white mb-6 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-10 text-lg font-medium">
                  {service.description}
                </p>
                <ul className="space-y-4 mb-12">
                  {['High Performance', 'Scalable Design', 'Secure Architecture'].map((feature) => (
                    <li key={feature} className="flex items-center text-zinc-500 dark:text-zinc-400 font-bold text-sm uppercase tracking-widest">
                      <CheckCircle2 className="text-brand-600 w-5 h-5 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact" 
                  className="glow-button bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-8 py-4 rounded-2xl font-bold text-sm transition-all hover:scale-105"
                >
                  Get Started
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-48 relative overflow-hidden">
        <div className="absolute inset-0 bg-zinc-950 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-32">
            <h2 className="text-brand-500 font-display font-extrabold tracking-widest uppercase text-sm">Our Workflow</h2>
            <p className="text-5xl lg:text-7xl font-display font-extrabold text-white">How We Deliver Results</p>
            <div className="w-24 h-1.5 bg-brand-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {PROCESS.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute -top-12 -left-8 text-9xl font-display font-black text-white/5 group-hover:text-brand-600/10 transition-colors">
                  {item.step}
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-brand-600 transition-colors">
                    <item.icon className="text-brand-500 group-hover:text-white w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-display font-extrabold text-white">{item.title}</h3>
                  <p className="text-zinc-400 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-8 -right-8 w-16 h-0.5 bg-gradient-to-r from-brand-600/50 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-20">
            <h2 className="text-brand-600 font-display font-extrabold tracking-widest uppercase text-sm">Our Stack</h2>
            <p className="text-5xl lg:text-6xl font-display font-extrabold text-zinc-900 dark:text-white">Technologies We Trust</p>
          </div>

          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['React', 'Node.js', 'Python', 'AWS', 'MongoDB', 'Docker', 'TypeScript', 'Tailwind'].map((tech) => (
              <div key={tech} className="text-2xl font-display font-black text-zinc-400 hover:text-brand-600 cursor-default">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
