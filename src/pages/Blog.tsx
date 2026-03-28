import { motion } from 'motion/react';
import { BLOG_POSTS } from '@/constants';
import { Calendar, User, ArrowRight, Clock, Tag, Share2, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedText from '@/components/AnimatedText';
import { cn } from '@/lib/utils';

export default function Blog() {
  const featuredPost = BLOG_POSTS[0];
  const remainingPosts = BLOG_POSTS.slice(1);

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
            <span className="text-sm font-bold text-brand-600 uppercase tracking-widest">Our Insights</span>
          </motion.div>
          <AnimatedText
            text="The Future of Technology, Decoded."
            className="text-6xl lg:text-8xl font-display font-extrabold text-zinc-900 dark:text-white mb-8 leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Stay ahead of the curve with our latest thoughts on AI, software engineering, and digital transformation.
          </motion.p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 mb-32">
          <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative grid grid-cols-1 lg:grid-cols-12 gap-12 glass dark:bg-zinc-900/50 p-12 lg:p-16 rounded-[4rem] border-brand-500/10 hover:border-brand-500/30 transition-all duration-500"
          >
            <div className="lg:col-span-7 relative overflow-hidden rounded-[3rem] aspect-[16/10] lg:aspect-auto">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-8 left-8">
                <span className="px-6 py-2 bg-brand-600 text-white text-xs font-bold rounded-full uppercase tracking-widest shadow-xl">
                  Featured
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
              <div className="flex items-center space-x-6 text-sm font-bold text-zinc-500 uppercase tracking-widest">
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-brand-600" /> {featuredPost.date}</span>
                <span className="flex items-center"><Clock className="w-4 h-4 mr-2 text-brand-600" /> 8 min read</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-display font-extrabold text-zinc-900 dark:text-white leading-tight group-hover:text-brand-600 transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center justify-between pt-8 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold">
                    {featuredPost.author[0]}
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900 dark:text-white">{featuredPost.author}</p>
                    <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Senior Architect</p>
                  </div>
                </div>
                <Link to={`/blog/${featuredPost.id}`} className="w-14 h-14 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl flex items-center justify-center hover:bg-brand-600 hover:text-white transition-all duration-300 hover:scale-110">
                  <ArrowRight className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </motion.article>
        </section>
      )}

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {remainingPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group space-y-8"
            >
              <div className="relative overflow-hidden rounded-[3rem] aspect-[16/11] border border-brand-500/10">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <div className="flex space-x-4">
                    <button className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-brand-600 transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-brand-600 transition-colors">
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-center space-x-6 text-xs font-bold text-zinc-500 uppercase tracking-widest">
                  <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-brand-600" /> {post.date}</span>
                  <span className="flex items-center"><Tag className="w-4 h-4 mr-2 text-brand-600" /> Technology</span>
                </div>
                <h2 className="text-3xl font-display font-extrabold text-zinc-900 dark:text-white group-hover:text-brand-600 transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium line-clamp-3">
                  {post.excerpt}
                </p>
                <Link to={`/blog/${post.id}`} className="inline-flex items-center text-brand-600 font-bold group/link">
                  Read Full Story <ArrowRight className="ml-2 w-5 h-5 group-hover/link:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass p-16 lg:p-24 rounded-[5rem] text-center space-y-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px] -ml-32 -mt-32" />
            
            <h2 className="text-4xl lg:text-6xl font-display font-extrabold text-zinc-900 dark:text-white leading-tight">
              Get the latest insights <br />
              <span className="text-brand-600">delivered to your inbox.</span>
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
              Join 5,000+ tech enthusiasts and stay updated with our weekly newsletter. No spam, just pure value.
            </p>
            <form className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/50 dark:bg-zinc-800/50 border border-brand-500/10 rounded-2xl px-8 py-6 focus:ring-2 focus:ring-brand-600 outline-none transition-all font-medium"
              />
              <button className="glow-button bg-brand-600 text-white px-12 py-6 rounded-2xl font-bold text-lg w-full sm:w-auto transition-all hover:scale-105">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
