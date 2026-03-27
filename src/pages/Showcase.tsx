import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Instagram, MessageCircle } from 'lucide-react';
import { PRODUCTS, WHATSAPP_NUMBER } from '../constants';
import { ProductModal } from '../components/ProductModal';
import { Product } from '../types';

export const Showcase = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ['All', 'Trendy', 'Minimal', 'Graphic', 'Custom'];

  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleInquiry = (productName: string) => {
    const message = encodeURIComponent(`Hi Buddy Prints! I'm interested in the "${productName}" design from your showcase.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8 border-b border-white/10 pb-12">
          <div>
            <h1 className="text-6xl md:text-8xl font-display uppercase mb-4 tracking-tight">
              Design <span className="text-primary italic">Showcase</span>
            </h1>
            <p className="text-white/50 uppercase tracking-[0.3em] text-xs max-w-md">
              A curated collection of our finest custom creations and recreations. 
              Explore the artistry behind Buddy Prints.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-6 py-2 text-[10px] font-display uppercase tracking-widest transition-all border",
                  filter === cat 
                    ? "bg-primary border-primary text-white neon-glow" 
                    : "bg-transparent border-white/10 text-white/50 hover:text-white hover:border-white/30"
                )}
                aria-label={`Filter by ${cat}`}
                aria-pressed={filter === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
              className="group cursor-pointer"
              onClick={() => handleOpenModal(product)}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-white/5 border border-white/10 mb-6 group-hover:border-primary/50 transition-colors">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-8 text-center">
                  <div className="mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <Eye size={32} className="text-primary mx-auto mb-4" />
                    <h4 className="text-xl font-black uppercase mb-2">{product.name}</h4>
                    <p className="text-xs text-white/60 uppercase tracking-widest line-clamp-2">{product.description}</p>
                  </div>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleInquiry(product.name);
                    }}
                    className="w-full py-4 bg-primary text-white font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-75"
                  >
                    <MessageCircle size={16} />
                    Inquire on WhatsApp
                  </button>
                </div>

                {/* Category Tag */}
                <div className="absolute top-6 left-6">
                  <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 text-[8px] font-bold uppercase tracking-[0.2em] text-white/70">
                    {product.category}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-tight group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] mt-1">Design #{product.id.padStart(3, '0')}</p>
                </div>
                <div className="flex gap-2">
                  <Instagram size={14} className="text-white/20 hover:text-primary transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 border border-white/10 bg-white/5 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display uppercase mb-6">Want a <span className="text-primary">Custom</span> Design?</h2>
          <p className="text-white/60 max-w-2xl mx-auto mb-10 uppercase tracking-widest text-sm leading-relaxed font-light">
            We specialize in bringing your unique visions to life. Whether it's a recreation of a classic or a completely new concept, Buddy Prints has you covered.
          </p>
          <button 
            onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank')}
            className="px-12 py-5 bg-white text-black font-display uppercase text-xs tracking-[0.3em] hover:bg-primary hover:text-white transition-all neon-glow"
          >
            Start Your Project
          </button>
        </motion.div>
      </div>

      <ProductModal 
        product={selectedProduct} 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProduct(null);
        }} 
      />
    </div>
  );
};

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
