import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, Phone, MapPin, Send, Loader2, Globe, MessageSquare, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/firebase';
import { toast } from 'sonner';
import AnimatedText from '@/components/AnimatedText';
import { cn } from '@/lib/utils';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'messages'), {
        ...data,
        createdAt: new Date().toISOString(),
      });
      toast.success('Message sent successfully! We will get back to you soon.');
      reset();
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <span className="text-sm font-bold text-brand-600 uppercase tracking-widest">Get In Touch</span>
          </motion.div>
          <AnimatedText
            text="Let's Start a Conversation"
            className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white mb-8 leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-8">
              <h2 className="text-4xl font-display font-extrabold text-zinc-900 dark:text-white">Contact Information</h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: Mail, title: 'Email Us', value: 'shripaadsolutions@gmail.com', color: 'bg-brand-50 text-brand-600' },
                { icon: Phone, title: 'Call Us', value: '+91 95955 91999', color: 'bg-blue-50 text-blue-600' },
                { icon: MapPin, title: 'Visit Us', value: 'Pune, Maharashtra, India', color: 'bg-purple-50 text-purple-600' },
                { icon: Clock, title: 'Working Hours', value: 'Mon - Sat: 9:00 AM - 6:00 PM', color: 'bg-orange-50 text-orange-600' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-6 group"
                >
                  <div className={cn("p-4 rounded-2xl transition-all duration-300 group-hover:scale-110", item.color)}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-zinc-900 dark:text-white text-lg">{item.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 font-medium">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-12 border-t border-zinc-200 dark:border-zinc-800">
              <h3 className="font-display font-extrabold text-zinc-900 dark:text-white mb-6">Connect With Us</h3>
              <div className="flex space-x-4">
                {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:bg-brand-600 hover:text-white transition-all duration-300 hover:scale-110"
                  >
                    <span className="sr-only">{social}</span>
                    <Globe className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass dark:bg-zinc-900/50 p-12 lg:p-16 rounded-[4rem] border-brand-500/10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/5 rounded-full blur-[80px] -mr-32 -mt-32" />
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">Your Name</label>
                    <input
                      {...register('name')}
                      className="w-full bg-white/50 dark:bg-zinc-800/50 border border-brand-500/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-600 outline-none transition-all font-medium"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-red-500 text-xs font-bold">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">Your Email</label>
                    <input
                      {...register('email')}
                      className="w-full bg-white/50 dark:bg-zinc-800/50 border border-brand-500/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-600 outline-none transition-all font-medium"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs font-bold">{errors.email.message}</p>}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">Subject</label>
                  <input
                    {...register('subject')}
                    className="w-full bg-white/50 dark:bg-zinc-800/50 border border-brand-500/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-600 outline-none transition-all font-medium"
                    placeholder="Project Inquiry"
                  />
                  {errors.subject && <p className="text-red-500 text-xs font-bold">{errors.subject.message}</p>}
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">Message</label>
                  <textarea
                    {...register('message')}
                    rows={6}
                    className="w-full bg-white/50 dark:bg-zinc-800/50 border border-brand-500/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-600 outline-none transition-all resize-none font-medium"
                    placeholder="Tell us about your project..."
                  />
                  {errors.message && <p className="text-red-500 text-xs font-bold">{errors.message.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full glow-button bg-brand-600 text-white py-6 rounded-2xl font-bold text-lg transition-all flex items-center justify-center space-x-3 disabled:opacity-50 hover:scale-[1.02]"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-48">
        <div className="relative h-[600px] rounded-[5rem] overflow-hidden border border-brand-500/10">
          <img
            src="https://picsum.photos/seed/pune-map/1920/1080?grayscale"
            alt="Map"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
          
          <div className="absolute bottom-12 left-12 right-12 lg:left-24 lg:right-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass dark:bg-zinc-900/80 p-10 lg:p-12 rounded-[3rem] border-brand-500/20 max-w-md space-y-6"
            >
              <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white">
                <MapPin className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-display font-extrabold text-zinc-900 dark:text-white">Our Headquarters</h3>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 font-medium">Pune, Maharashtra, India</p>
              </div>
              <button className="flex items-center text-brand-600 font-bold group">
                Get Directions <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WhatsApp Integration */}
      <motion.a
        href="https://wa.me/919595591999"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl z-50 hover:shadow-[#25D366]/40 transition-all"
      >
        <MessageSquare className="w-8 h-8" />
      </motion.a>
    </div>
  );
}
