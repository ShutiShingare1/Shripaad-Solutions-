import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Globe, Code, Cpu, CheckCircle2, Zap, Shield, Rocket, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, PROJECTS, TESTIMONIALS } from '@/constants';
import AnimatedText from '@/components/AnimatedText';
import StatCounter from '@/components/StatCounter';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="space-y-32 pb-32 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-32 lg:pt-32 lg:pb-48">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-500/10 dark:bg-brand-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center space-x-3 glass px-5 py-2.5 rounded-2xl border-brand-500/20"
              >
                <span className="flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500"></span>
                </span>
                <span className="text-sm font-bold tracking-wide text-brand-700 dark:text-brand-400 uppercase">
                  Blending Values Successfully…
                </span>
              </motion.div>

              <div className="space-y-6">
                <AnimatedText
                  text="Create your Digital Future with Shripaad Solutions"
                  className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white leading-[1.1] tracking-tight"
                />
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-xl text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed font-medium"
                >
                  We build powerful websites, AI solutions, and scalable software for modern businesses.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-6"
              >
                <Link
                  to="/contact"
                  className="glow-button bg-brand-600 hover:bg-brand-700 text-white px-10 py-5 rounded-[2rem] font-bold text-lg transition-all shadow-2xl shadow-brand-500/30 flex items-center group"
                >
                  Get Started
                  <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="glass dark:bg-zinc-900/50 text-zinc-900 dark:text-white px-10 py-5 rounded-[2rem] font-bold text-lg transition-all hover:bg-white dark:hover:bg-zinc-800 border-zinc-200 dark:border-zinc-800"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              {/* Animated 3D-like Graphic */}
              <div className="relative w-full max-w-lg aspect-square">
                <motion.div
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-[2px] border-dashed border-brand-500/30 rounded-full"
                />
                <motion.div
                  animate={{ 
                    rotate: [360, 0],
                    scale: [1.1, 1, 1.1]
                  }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-10 border-[2px] border-dashed border-blue-500/20 rounded-full"
                />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ y: [-20, 20, -20] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10 glass p-8 rounded-[3rem] shadow-2xl border-white/40"
                  >
                    <img
                      src="https://picsum.photos/seed/shripaad-it/800/800"
                      alt="IT Solutions"
                      className="rounded-[2rem] w-80 h-80 object-cover shadow-inner"
                    />
                  </motion.div>
                </div>

                {/* Floating Micro-cards */}
                <motion.div
                  style={{ y: y1 }}
                  className="absolute -top-10 -right-10 glass p-6 rounded-[2rem] shadow-2xl border-brand-500/20 hidden xl:block"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-brand-100 dark:bg-brand-900/40 p-3.5 rounded-2xl">
                      <Zap className="text-brand-600 w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Efficiency</p>
                      <p className="text-2xl font-display font-extrabold text-zinc-900 dark:text-white">
                        <StatCounter value={98} suffix="%" />
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  style={{ y: y2 }}
                  className="absolute -bottom-10 -left-10 glass p-6 rounded-[2rem] shadow-2xl border-blue-500/20 hidden xl:block"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 dark:bg-blue-900/40 p-3.5 rounded-2xl">
                      <Shield className="text-blue-600 w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Security</p>
                      <p className="text-2xl font-display font-extrabold text-zinc-900 dark:text-white">
                        <StatCounter value={100} suffix="%" />
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass dark:bg-zinc-900/50 p-12 lg:p-20 rounded-[4rem] border-brand-500/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Projects Delivered', value: 500, suffix: '+', icon: Rocket },
              { label: 'Happy Clients', value: 200, suffix: '+', icon: Users },
              { label: 'Success Rate', value: 99, suffix: '%', icon: Zap },
              { label: 'Years Experience', value: 10, suffix: '+', icon: Shield },
            ].map((stat) => (
              <div key={stat.label} className="space-y-4">
                <div className="w-14 h-14 bg-brand-50 dark:bg-brand-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="text-brand-600 w-7 h-7" />
                </div>
                <p className="text-5xl font-display font-extrabold text-zinc-900 dark:text-white">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-600 font-display font-extrabold tracking-[0.2em] uppercase text-sm"
          >
            Capabilities
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl lg:text-7xl font-display font-extrabold text-zinc-900 dark:text-white"
          >
            What We Do Best
          </motion.p>
          <div className="w-24 h-1.5 bg-gradient-to-r from-brand-600 to-brand-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group p-10 glass dark:bg-zinc-900/50 rounded-[3rem] border-brand-500/5 hover:border-brand-500/30 transition-all duration-500 hover:-translate-y-4"
            >
              <div className="w-20 h-20 bg-brand-50 dark:bg-brand-900/20 rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-brand-600 group-hover:scale-110 transition-all duration-500">
                <Globe className="text-brand-600 group-hover:text-white w-10 h-10 transition-colors" />
              </div>
              <h3 className="text-3xl font-display font-extrabold text-zinc-900 dark:text-white mb-6 tracking-tight">
                {service.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-10 text-lg font-medium">
                {service.description}
              </p>
              <Link 
                to="/services" 
                className="text-brand-600 font-extrabold inline-flex items-center group/btn text-lg"
              >
                Explore Service 
                <ArrowRight className="ml-3 w-6 h-6 group-hover/btn:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="bg-zinc-950 py-40 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-brand-600/5 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-10">
            <div className="space-y-6">
              <h2 className="text-brand-500 font-display font-extrabold tracking-[0.2em] uppercase text-sm">Portfolio</h2>
              <p className="text-5xl lg:text-7xl font-display font-extrabold text-white">Recent Work</p>
            </div>
            <Link 
              to="/projects" 
              className="glass-dark px-10 py-5 rounded-full text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center group"
            >
              View All Projects 
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-[4rem] aspect-[4/5]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-12">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="space-y-4"
                  >
                    <span className="text-brand-400 text-sm font-black uppercase tracking-widest">{project.category}</span>
                    <h3 className="text-4xl font-display font-extrabold text-white">{project.title}</h3>
                    <p className="text-zinc-400 text-lg leading-relaxed">{project.description}</p>
                    <Link 
                      to="/projects" 
                      className="inline-flex bg-white text-zinc-950 px-8 py-3 rounded-full font-black text-sm mt-4 hover:bg-brand-500 hover:text-white transition-colors"
                    >
                      Case Study
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="relative z-10 glass p-4 rounded-[4rem] shadow-2xl border-white/20">
              <img
                src="https://picsum.photos/seed/shripaad-team/1200/1200"
                alt="Our Team"
                className="rounded-[3.5rem] w-full h-auto shadow-inner"
              />
            </div>
            <div className="absolute -bottom-12 -right-12 bg-brand-600 text-white p-12 rounded-[3rem] shadow-2xl z-20">
              <p className="text-6xl font-display font-black">10+</p>
              <p className="text-sm font-bold uppercase tracking-widest opacity-80">Years Excellence</p>
            </div>
          </motion.div>

          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-brand-600 font-display font-extrabold tracking-[0.2em] uppercase text-sm">The Difference</h2>
              <p className="text-5xl lg:text-7xl font-display font-extrabold text-zinc-900 dark:text-white leading-tight">
                We Build Solutions That <span className="text-gradient">Scale</span>
              </p>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                Our team of experts is dedicated to delivering high-quality, innovative solutions that help your business grow and succeed in the digital landscape.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                'Expert Team of Developers',
                'Cutting-edge Technologies',
                '24/7 Customer Support',
                'On-time Project Delivery',
              ].map((item) => (
                <motion.div 
                  key={item}
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 text-zinc-800 dark:text-zinc-200 font-bold text-lg"
                >
                  <div className="bg-brand-100 dark:bg-brand-900/30 p-2 rounded-xl">
                    <CheckCircle2 className="text-brand-600 w-6 h-6" />
                  </div>
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-12 py-5 rounded-[2rem] font-black text-lg transition-all hover:scale-105 shadow-2xl"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-zinc-900 dark:bg-zinc-900/50 rounded-[5rem] p-16 lg:p-32 text-center space-y-12 relative overflow-hidden border border-white/5"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-600/20 to-blue-600/10 -z-10" />
          <h2 className="text-5xl lg:text-8xl font-display font-extrabold text-white leading-tight">
            Ready to Start Your <br /> <span className="text-gradient">Digital Journey?</span>
          </h2>
          <p className="text-2xl text-zinc-400 max-w-3xl mx-auto font-medium">
            Contact us today for a free consultation and let's build something amazing together.
          </p>
          <div className="flex flex-wrap justify-center gap-8 pt-8">
            <Link
              to="/contact"
              className="glow-button bg-brand-600 hover:bg-brand-700 text-white px-12 py-6 rounded-[2.5rem] font-black text-xl transition-all shadow-2xl shadow-brand-500/40"
            >
              Get a Free Quote
            </Link>
            <Link
              to="/contact"
              className="glass-dark text-white px-12 py-6 rounded-[2.5rem] font-black text-xl transition-all hover:bg-white/10 border-white/10"
            >
              Contact Support
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
