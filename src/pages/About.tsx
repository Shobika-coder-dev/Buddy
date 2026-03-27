import React from 'react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl md:text-8xl font-black uppercase mb-8 leading-[0.9]">
              The <span className="text-primary">Story</span> Behind The Print
            </h1>
            <div className="space-y-6 text-white/60 text-lg leading-relaxed">
              <p>
                Buddy Prints was born from the streets, fueled by the desire to turn every T-shirt into a canvas for self-expression. We don't just print clothes; we create wearable identities.
              </p>
              <p>
                Our philosophy is simple: "Custom Creation and Recreation." Whether you have a completely original idea or want to recreate a vibe you love, we provide the tools and the quality to make it happen.
              </p>
              <p>
                Based in the heart of urban culture, we focus on premium materials, cutting-edge printing technology, and a community of creators who aren't afraid to stand out.
              </p>
            </div>
          </motion.div>

          <div className="relative">
            <div className="aspect-square glass overflow-hidden rounded-2xl relative z-10">
              <img 
                src="https://picsum.photos/seed/about/1000/1000" 
                alt="Our Studio" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
          </div>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Quality First", desc: "We use only the finest heavy cotton and premium inks for a long-lasting finish." },
            { title: "Creative Freedom", desc: "Our interactive tool gives you total control over your design process." },
            { title: "Fast Delivery", desc: "We know you're excited. We ship fast so you can wear your creation sooner." }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="p-10 glass"
            >
              <h3 className="text-2xl font-black uppercase mb-4 text-primary">{item.title}</h3>
              <p className="text-white/50 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
