import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, Star, ChevronRight, MessageCircle, Mail, Instagram, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, WHATSAPP_NUMBER, INSTAGRAM_URL } from '../constants';

export const Home = () => {
  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    const whatsappMessage = encodeURIComponent(
      `*Quick Inquiry from Buddy Prints Website*\n\n` +
      `*Name:* ${name}\n` +
      `*Email:* ${email}\n` +
      `*Subject:* ${subject}\n\n` +
      `*Message:* ${message}`
    );

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`, '_blank');
  };

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20" aria-labelledby="hero-heading">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full animate-pulse delay-1000" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full glass text-primary text-xs font-bold uppercase tracking-widest mb-6"
            >
              Premium Streetwear Brand
            </motion.span>
            <h1 id="hero-heading" className="text-7xl md:text-9xl font-display uppercase leading-[0.85] mb-8 tracking-tight">
              Custom <br />
              <span className="text-primary neon-text graffiti-font -rotate-2 inline-block">Creation</span> <br />
              & Recreation
            </h1>
            <p className="text-white/60 text-xl max-w-lg mb-12 leading-relaxed font-light tracking-wide">
              Elevate your street presence with <span className="text-white font-semibold">premier custom prints</span>. From raw graffiti concepts to high-end recreations, we craft your identity.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/customize" 
                className="px-8 py-4 bg-primary text-white font-bold uppercase tracking-widest rounded-none hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2 group neon-glow"
                aria-label="Start designing your custom T-shirt"
              >
                Design Your T-Shirt
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/showcase" 
                className="px-8 py-4 glass text-white font-bold uppercase tracking-widest rounded-none hover:bg-white/10 transition-all duration-300"
                aria-label="Explore our design showcase"
              >
                Explore Showcase
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 glass">
              <img 
                src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop" 
                alt="Buddy Prints Premium Custom T-Shirt Design" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <p className="text-primary font-black text-4xl italic uppercase">Buddy Prints</p>
                <p className="text-white/50 text-sm uppercase tracking-widest">Est. 2024</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border-2 border-primary/30 rounded-full animate-spin-slow" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 border border-white/10 rounded-full" aria-hidden="true" />
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-6 bg-black" aria-labelledby="showcase-heading">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">The Collection</span>
              <h2 id="showcase-heading" className="text-4xl md:text-6xl font-black uppercase">Design <span className="text-primary">Showcase</span></h2>
            </div>
            <Link to="/showcase" className="text-white/50 hover:text-primary transition-colors flex items-center gap-2 uppercase tracking-widest text-sm font-bold" aria-label="View all designs in our showcase">
              View All Designs <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 4).map((product, idx) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group premier-border p-4 glass hover:neon-glow"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10 mb-6">
                  <img 
                    src={product.image} 
                    alt={`${product.name} - ${product.category} T-Shirt Design`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6">
                    <Link 
                      to={`/showcase`} 
                      className="w-full py-3 bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-primary hover:text-white transition-colors text-center"
                      aria-label={`View details for ${product.name}`}
                    >
                      View Design
                    </Link>
                  </div>
                </div>
                <h3 className="text-lg font-bold uppercase mb-1 tracking-tighter">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <p className="text-white/40 text-[10px] uppercase tracking-[0.2em]">{product.category}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 px-6 bg-white/5 relative" aria-labelledby="process-heading">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Process</span>
          <h2 id="process-heading" className="text-4xl md:text-6xl font-black uppercase">How It <span className="text-primary">Works</span></h2>
        </div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: "01", title: "Choose", desc: "Select from our premium ready-made designs or start from a blank canvas." },
              { step: "02", title: "Customize", desc: "Upload your art, add text, and tweak colors using our interactive tool." },
              { step: "03", title: "Order", desc: "We print with precision and ship your custom masterpiece to your door." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="p-10 glass relative group overflow-hidden premier-border hover:neon-glow"
              >
                <div className="absolute -right-4 -top-4 text-8xl font-black text-white/5 group-hover:text-primary/10 transition-colors graffiti-font" aria-hidden="true">
                  {item.step}
                </div>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-8 group-hover:bg-primary transition-colors neon-glow">
                  <span className="text-primary group-hover:text-white font-black text-2xl italic">{item.step}</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter">{item.title}</h3>
                <p className="text-white/50 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 overflow-hidden" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 id="testimonials-heading" className="text-4xl md:text-6xl font-black uppercase">What Our <span className="text-primary">Buddies</span> Say</h2>
        </div>

        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="inline-block w-80 p-8 glass shrink-0">
              <div className="flex gap-1 mb-4 text-primary" aria-label="5 star rating">
                {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
              </div>
              <p className="text-white/70 text-sm whitespace-normal mb-6 italic">
                "The print quality is insane. Best custom tee I've ever owned. Buddy Prints is the real deal!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10" />
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest">Alex Rivera</p>
                  <p className="text-white/30 text-[10px] uppercase">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section (New for SEO and Landing Page feel) */}
      <section id="contact" className="py-32 px-6 bg-white/5" aria-labelledby="contact-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Connect</span>
              <h2 id="contact-heading" className="text-4xl md:text-6xl font-black uppercase mb-8">Get In <span className="text-primary italic">Touch</span></h2>
              <p className="text-white/50 text-lg mb-12 leading-relaxed max-w-md">
                Have a custom request or a question about your order? Our team is here to help you create something legendary.
              </p>

              <div className="space-y-6">
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                  aria-label="Contact us on WhatsApp"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-all">
                    <MessageCircle className="text-primary group-hover:text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/40">WhatsApp</h4>
                    <p className="text-white font-bold">{WHATSAPP_NUMBER}</p>
                  </div>
                </a>
                <a 
                  href="mailto:buddyprints.official@gmail.com" 
                  className="flex items-center gap-4 group"
                  aria-label="Email us"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-all">
                    <Mail className="text-primary group-hover:text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/40">Email</h4>
                    <p className="text-white font-bold">buddyprints.official@gmail.com</p>
                  </div>
                </a>
                <a 
                  href={INSTAGRAM_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                  aria-label="Follow us on Instagram"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-all">
                    <Instagram className="text-primary group-hover:text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/40">Instagram</h4>
                    <p className="text-white font-bold">@buddy_printxx._</p>
                  </div>
                </a>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-10 relative premier-border"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              <h3 className="text-xl font-bold uppercase tracking-widest mb-8">Quick Inquiry</h3>
              <form className="space-y-6" onSubmit={handleContactSubmit}>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/50">Name</label>
                  <input name="name" type="text" className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-primary transition-colors text-white" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/50">Email</label>
                  <input name="email" type="email" className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-primary transition-colors text-white" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/50">Subject</label>
                  <input name="subject" type="text" className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-primary transition-colors text-white" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/50">Message</label>
                  <textarea name="message" rows={4} className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-primary transition-colors resize-none text-white" required></textarea>
                </div>
                <button type="submit" className="w-full bg-primary text-white font-bold uppercase tracking-widest py-5 flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all neon-glow">
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass p-12 md:p-24 text-center relative overflow-hidden premier-border hover:neon-glow transition-all duration-700">
          <div className="absolute top-0 left-0 w-full h-1 bg-primary neon-glow" />
          <div className="absolute bottom-0 right-0 w-full h-1 bg-primary neon-glow" />
          <h2 className="text-4xl md:text-8xl font-display uppercase mb-8 tracking-tight">Ready to <br /> <span className="text-primary neon-text graffiti-font -rotate-2 inline-block">Create?</span></h2>
          <p className="text-white/60 text-xl max-w-xl mx-auto mb-12 font-light">
            Join thousands of creators who trust <span className="text-white font-semibold">Buddy Prints</span> for their custom streetwear. Your vision, our craft.
          </p>
          <Link 
            to="/customize" 
            className="inline-flex items-center gap-3 px-12 py-6 bg-primary text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500 neon-glow group"
            aria-label="Go to design tool"
          >
            Start Designing Now
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
};
