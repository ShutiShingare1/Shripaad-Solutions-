import { motion } from 'motion/react';
import { Target, Eye, Heart, Award, Users, Briefcase, Globe } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';
import { cn } from '@/lib/utils';

const VALUES = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To empower businesses through innovative technology solutions that drive growth and efficiency in an ever-evolving digital world.',
    color: 'brand'
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'To be a global leader in IT services, recognized for our commitment to excellence, integrity, and transformative digital experiences.',
    color: 'blue'
  },
  {
    icon: Heart,
    title: 'Our Values',
    description: 'We believe in transparency, collaboration, and continuous learning, ensuring we deliver the best value to our clients and partners.',
    color: 'brand'
  }
];

const TEAM = [
  {
    name: 'Shripaad Kulkarni',
    role: 'Founder & CEO',
    image: 'https://picsum.photos/seed/ceo/400/400',
    bio: 'Visionary leader with 15+ years of experience in software architecture and business strategy.'
  },
  {
    name: 'Anjali Sharma',
    role: 'CTO',
    image: 'https://picsum.photos/seed/cto/400/400',
    bio: 'Expert in AI and cloud computing, leading our technical innovation and R&D efforts.'
  },
  {
    name: 'Rahul Deshmukh',
    role: 'Head of Development',
    image: 'https://picsum.photos/seed/dev/400/400',
    bio: 'Passionate about clean code and scalable systems, managing our global delivery teams.'
  }
];

export default function About() {
  return (
    <div className="pb-32 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-48 lg:pt-48 lg:pb-64">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-50/50 to-transparent dark:from-brand-950/20" />
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-8"
          >
            <span className="text-sm font-bold text-brand-600 uppercase tracking-widest">Our Story</span>
          </motion.div>
          <AnimatedText
            text="Pioneering Digital Excellence Since 2014"
            className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white mb-8 leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Shripaad Solutions started with a simple vision: to bridge the gap between complex technology and business success. Today, we are a premier IT partner for global enterprises.
          </motion.p>
        </div>
      </section>

      {/* Mission/Vision/Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUES.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass dark:bg-zinc-900/50 p-10 rounded-[3rem] border-brand-500/10 hover:border-brand-500/30 transition-all group"
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all group-hover:scale-110",
                value.color === 'brand' ? "bg-brand-100 dark:bg-brand-900/30 text-brand-600" : "bg-blue-100 dark:bg-blue-900/30 text-blue-600"
              )}>
                <value.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-extrabold text-zinc-900 dark:text-white mb-4">{value.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-brand-600 font-display font-extrabold tracking-widest uppercase text-sm">Why We Lead</h2>
              <p className="text-5xl lg:text-6xl font-display font-extrabold text-zinc-900 dark:text-white leading-tight">
                A Decade of <span className="text-gradient">Innovation</span> and Trust
              </p>
              <div className="space-y-6">
                {[
                  { icon: Award, title: 'Award Winning Solutions', desc: 'Recognized globally for our innovative software designs.' },
                  { icon: Users, title: 'Expert Talent Pool', desc: 'Over 100+ highly skilled developers and designers.' },
                  { icon: Globe, title: 'Global Footprint', desc: 'Serving clients across 15+ countries worldwide.' }
                ].map((item) => (
                  <div key={item.title} className="flex space-x-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-brand-50 dark:bg-brand-900/20 rounded-xl flex items-center justify-center">
                      <item.icon className="text-brand-600 w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">{item.title}</h4>
                      <p className="text-zinc-600 dark:text-zinc-400 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass p-4 rounded-[4rem] shadow-2xl">
                <img
                  src="https://picsum.photos/seed/office/800/1000"
                  alt="Our Office"
                  className="rounded-[3rem] w-full h-auto"
                />
              </div>
              <div className="absolute -top-10 -left-10 glass p-8 rounded-[2rem] shadow-2xl hidden sm:block">
                <p className="text-4xl font-display font-black text-brand-600">98%</p>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">Client Retention</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-zinc-50 dark:bg-zinc-900/30 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-20">
            <h2 className="text-brand-600 font-display font-extrabold tracking-widest uppercase text-sm">Our Leadership</h2>
            <p className="text-5xl lg:text-6xl font-display font-extrabold text-zinc-900 dark:text-white">Meet the Experts</p>
            <div className="w-24 h-1.5 bg-brand-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-[3rem] mb-8 aspect-square">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                    <div className="flex space-x-4">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-white hover:text-brand-600 transition-all cursor-pointer">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-white hover:text-brand-600 transition-all cursor-pointer">
                        <Briefcase className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-display font-extrabold text-zinc-900 dark:text-white mb-1">{member.name}</h3>
                <p className="text-brand-600 font-bold mb-4 uppercase tracking-widest text-xs">{member.role}</p>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
