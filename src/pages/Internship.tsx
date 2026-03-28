import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Briefcase, Award, ArrowRight, CheckCircle2, Zap, Target, Rocket, Users, Code, Layout } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const BENEFITS = [
  { icon: GraduationCap, title: 'Expert Mentorship', desc: 'Learn directly from senior developers and industry leaders who have built world-class products.', color: 'bg-brand-50 text-brand-600' },
  { icon: Briefcase, title: 'Real Projects', desc: 'Work on actual client projects and gain practical experience that goes beyond theoretical learning.', color: 'bg-blue-50 text-blue-600' },
  { icon: Code, title: 'Modern Stack', desc: 'Master the latest technologies like React, Node.js, AI, and cloud-native architectures.', color: 'bg-purple-50 text-purple-600' },
  { icon: Award, title: 'Certification', desc: 'Receive a recognized certificate upon successful completion to boost your professional portfolio.', color: 'bg-orange-50 text-orange-600' },
];

const PROGRAMS = [
  { 
    title: 'Full Stack Development', 
    duration: '3 Months', 
    stack: 'React, Node.js, MongoDB',
    icon: Layout,
    features: ['Live Projects', 'Resume Building', 'Interview Prep', 'Code Reviews']
  },
  { 
    title: 'AI & Machine Learning', 
    duration: '4 Months', 
    stack: 'Python, TensorFlow, PyTorch',
    icon: Zap,
    features: ['Model Deployment', 'Data Engineering', 'NLP Projects', 'AI Ethics']
  },
  { 
    title: 'UI/UX Design', 
    duration: '2 Months', 
    stack: 'Figma, Adobe XD, Prototyping',
    icon: Target,
    features: ['User Research', 'Visual Design', 'Design Systems', 'Portfolio Review']
  },
];

export default function Internship() {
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
            <span className="text-sm font-bold text-brand-600 uppercase tracking-widest">Join Our Program</span>
          </motion.div>
          <AnimatedText
            text="Kickstart Your Career with Shripaad Solutions"
            className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white mb-8 leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Gain hands-on experience, learn from industry experts, and build a professional portfolio that stands out in the competitive tech market.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-6 pt-12"
          >
            <Link 
              to="/contact" 
              className="glow-button bg-brand-600 text-white px-12 py-6 rounded-3xl font-bold text-lg transition-all hover:scale-105"
            >
              Apply Now
            </Link>
            <button className="glass px-12 py-6 rounded-3xl font-bold text-lg hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all">
              View Curriculum
            </button>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {BENEFITS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-12 glass dark:bg-zinc-900/50 rounded-[4rem] border-brand-500/10 hover:border-brand-500/30 transition-all duration-500 hover:-translate-y-4"
            >
              <div className={cn("w-20 h-20 rounded-[2rem] flex items-center justify-center mb-10 group-hover:scale-110 transition-all duration-500", item.color)}>
                <item.icon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-display font-extrabold text-zinc-900 dark:text-white mb-6 tracking-tight">
                {item.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-48 relative overflow-hidden">
        <div className="absolute inset-0 bg-zinc-950 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-32">
            <h2 className="text-brand-500 font-display font-extrabold tracking-widest uppercase text-sm">Our Tracks</h2>
            <p className="text-5xl lg:text-7xl font-display font-extrabold text-white">Choose Your Path</p>
            <div className="w-24 h-1.5 bg-brand-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {PROGRAMS.map((program, i) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-xl p-12 rounded-[4rem] border border-white/10 hover:border-brand-500/30 transition-all duration-500 group"
              >
                <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white mb-10 group-hover:scale-110 transition-transform">
                  <program.icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-display font-extrabold text-white mb-6">{program.title}</h3>
                <div className="space-y-4 mb-10">
                  <div className="flex items-center text-zinc-400 font-bold text-sm uppercase tracking-widest">
                    <span className="text-brand-500 mr-2">Duration:</span> {program.duration}
                  </div>
                  <div className="flex items-center text-zinc-400 font-bold text-sm uppercase tracking-widest">
                    <span className="text-brand-500 mr-2">Stack:</span> {program.stack}
                  </div>
                </div>
                <ul className="space-y-4 mb-12">
                  {program.features.map((f) => (
                    <li key={f} className="flex items-center text-zinc-300 font-medium">
                      <CheckCircle2 className="text-brand-600 w-5 h-5 mr-3" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-white text-zinc-950 py-6 rounded-3xl font-bold text-lg transition-all hover:bg-brand-600 hover:text-white">
                  Learn More
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass p-16 lg:p-24 rounded-[5rem] grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            {[
              { label: 'Interns Trained', value: '500+', icon: Users },
              { label: 'Placement Rate', value: '95%', icon: Rocket },
              { label: 'Live Projects', value: '150+', icon: Code },
            ].map((stat, i) => (
              <div key={stat.label} className="space-y-4">
                <div className="w-16 h-16 bg-brand-50 dark:bg-brand-900/20 rounded-2xl flex items-center justify-center text-brand-600 mx-auto mb-6">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-5xl lg:text-7xl font-display font-black text-zinc-900 dark:text-white">{stat.value}</div>
                <div className="text-sm font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-600 p-16 lg:p-24 rounded-[5rem] text-center space-y-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -mr-32 -mt-32" />
            
            <h2 className="text-4xl lg:text-6xl font-display font-extrabold text-white leading-tight">
              Ready to start your journey? <br />
              <span className="text-zinc-900">Apply for our next batch.</span>
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto font-medium">
              Don't miss the opportunity to learn from the best. Applications are now open for our upcoming internship programs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/contact" 
                className="bg-zinc-900 text-white px-12 py-6 rounded-3xl font-bold text-lg w-full sm:w-auto transition-all hover:scale-105"
              >
                Apply Now
              </Link>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-12 py-6 rounded-3xl font-bold text-lg w-full sm:w-auto hover:bg-white/20 transition-all">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
