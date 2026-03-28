import { motion } from 'motion/react';
import { CAREERS } from '@/constants';
import { MapPin, Clock, Briefcase, ArrowRight, Sparkles, Users, Rocket, Heart, Globe, Zap } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';

export default function Career() {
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
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-bold text-brand-600 uppercase tracking-widest">Join the Mission</span>
          </motion.div>
          <AnimatedText
            text="Build the Future with Us."
            className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white mb-8 leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            We're looking for visionaries, builders, and dreamers to help us redefine the digital landscape. Your next big challenge starts here.
          </motion.p>
        </div>
      </section>

      {/* Culture Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Users, title: 'Inclusive Team', desc: 'A diverse group of passionate individuals working together.' },
            { icon: Rocket, title: 'Rapid Growth', desc: 'Accelerate your career with high-impact projects.' },
            { icon: Heart, title: 'Work-Life Balance', desc: 'Flexible hours and remote-first culture.' },
            { icon: Globe, title: 'Global Impact', desc: 'Build solutions used by millions across the world.' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass dark:bg-zinc-900/50 p-10 rounded-[3rem] border-brand-500/10 hover:border-brand-500/30 transition-all group"
            >
              <div className="w-14 h-14 bg-brand-100 dark:bg-brand-900/30 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-white mb-3">{item.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Jobs List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-5xl font-display font-extrabold text-zinc-900 dark:text-white">Open Positions</h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 font-medium">Find the role that matches your passion and skills.</p>
          </div>
          <div className="flex space-x-4">
            <button className="px-6 py-3 rounded-2xl glass font-bold text-sm hover:bg-brand-600 hover:text-white transition-all">All Departments</button>
            <button className="px-6 py-3 rounded-2xl glass font-bold text-sm hover:bg-brand-600 hover:text-white transition-all">Remote Only</button>
          </div>
        </div>

        <div className="space-y-6">
          {CAREERS.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative glass dark:bg-zinc-900/50 p-8 lg:p-12 rounded-[3.5rem] border-brand-500/10 hover:border-brand-500/30 transition-all duration-500 flex flex-col lg:flex-row lg:items-center justify-between gap-12"
            >
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="px-4 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-600 text-xs font-bold rounded-full uppercase tracking-widest">
                    {job.department}
                  </span>
                  <span className="flex items-center text-xs font-bold text-zinc-500 uppercase tracking-widest">
                    <Zap className="w-3 h-3 mr-1 text-brand-600" /> New
                  </span>
                </div>
                <h3 className="text-3xl lg:text-4xl font-display font-bold text-zinc-900 dark:text-white group-hover:text-brand-600 transition-colors">
                  {job.title}
                </h3>
                <div className="flex flex-wrap gap-8 text-sm font-bold text-zinc-500 uppercase tracking-widest">
                  <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-brand-600" /> {job.location}</span>
                  <span className="flex items-center"><Clock className="w-4 h-4 mr-2 text-brand-600" /> {job.type}</span>
                  <span className="flex items-center"><Briefcase className="w-4 h-4 mr-2 text-brand-600" /> Full Benefits</span>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <button className="hidden sm:block text-zinc-500 font-bold hover:text-brand-600 transition-colors">View Details</button>
                <button className="glow-button bg-brand-600 text-white px-10 py-5 rounded-2xl font-bold transition-all hover:scale-105 flex items-center group/btn">
                  Apply Now <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Perks Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-zinc-900 dark:bg-brand-950 p-16 lg:p-24 rounded-[5rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-[100px] -mr-48 -mt-48" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-10">
                <h2 className="text-4xl lg:text-6xl font-display font-extrabold text-white leading-tight">
                  Perks of joining <br />
                  <span className="text-brand-500">Shripaad Solutions.</span>
                </h2>
                <p className="text-xl text-zinc-400 font-medium leading-relaxed">
                  We believe in taking care of our team. From health to wealth, we've got you covered.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    'Premium Health Insurance',
                    'Remote-First Culture',
                    'Learning & Development Budget',
                    'Modern Tech Stack',
                    'Performance Bonuses',
                    'Flexible Time Off',
                  ].map((perk) => (
                    <div key={perk} className="flex items-center space-x-3 text-white font-bold">
                      <div className="w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-[4rem] overflow-hidden border-8 border-white/5 shadow-2xl">
                  <img 
                    src="https://picsum.photos/seed/office/800/800" 
                    alt="Office Culture" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-12 -left-12 glass p-10 rounded-[3rem] border-brand-500/20 max-w-xs hidden sm:block">
                  <p className="text-zinc-900 dark:text-white font-display font-bold text-xl mb-4 italic">
                    "The best place to grow your skills and build impactful products."
                  </p>
                  <p className="text-brand-600 font-bold uppercase tracking-widest text-xs">- Lead Developer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
