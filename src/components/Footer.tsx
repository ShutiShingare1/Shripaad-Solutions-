import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="relative bg-zinc-950 text-zinc-400 pt-24 pb-12 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-600/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-10">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-600/20 group-hover:scale-110 transition-transform duration-500">
                <Globe className="w-7 h-7" />
              </div>
              <span className="text-3xl font-display font-extrabold text-white tracking-tight">
                Shripaad <span className="text-brand-500">Solutions</span>
              </span>
            </Link>
            <p className="text-lg leading-relaxed font-medium text-zinc-500">
              Blending Values Successfully… We are a team of visionaries and builders, crafting the next generation of digital experiences.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Instagram, href: '#' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-12 h-12 glass border-white/5 rounded-2xl flex items-center justify-center text-zinc-400 hover:bg-brand-600 hover:text-white transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-12">
            <div className="space-y-8">
              <h3 className="text-white text-sm font-bold uppercase tracking-widest flex items-center">
                <Sparkles className="w-4 h-4 mr-2 text-brand-600" /> Company
              </h3>
              <ul className="space-y-4 font-bold text-sm uppercase tracking-wider">
                <li><Link to="/about" className="hover:text-brand-500 transition-colors flex items-center group">About Us <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
                <li><Link to="/services" className="hover:text-brand-500 transition-colors flex items-center group">Services <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
                <li><Link to="/projects" className="hover:text-brand-500 transition-colors flex items-center group">Portfolio <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
                <li><Link to="/career" className="hover:text-brand-500 transition-colors flex items-center group">Careers <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
              </ul>
            </div>
            <div className="space-y-8">
              <h3 className="text-white text-sm font-bold uppercase tracking-widest flex items-center">
                <Sparkles className="w-4 h-4 mr-2 text-brand-600" /> Support
              </h3>
              <ul className="space-y-4 font-bold text-sm uppercase tracking-wider">
                <li><Link to="/contact" className="hover:text-brand-500 transition-colors flex items-center group">Contact <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
                <li><Link to="/faq" className="hover:text-brand-500 transition-colors flex items-center group">FAQ <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
                <li><Link to="/blog" className="hover:text-brand-500 transition-colors flex items-center group">Blog <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
                <li><Link to="/testimonials" className="hover:text-brand-500 transition-colors flex items-center group">Reviews <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-10">
            <h3 className="text-white text-sm font-bold uppercase tracking-widest flex items-center">
              <Sparkles className="w-4 h-4 mr-2 text-brand-600" /> Get in Touch
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4 group">
                <div className="w-10 h-10 glass border-white/5 rounded-xl flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium leading-relaxed">123 Tech Avenue, Silicon Valley, CA 94025</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 glass border-white/5 rounded-xl flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 glass border-white/5 rounded-xl flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">info@shripaadsolutions.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-600">
            &copy; {new Date().getFullYear()} Shripaad Solutions. All rights reserved.
          </p>
          <div className="flex space-x-8 text-xs font-bold uppercase tracking-widest text-zinc-600">
            <a href="#" className="hover:text-brand-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-500 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
