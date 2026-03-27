import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, Mail, MapPin } from 'lucide-react';
import { INSTAGRAM_URL, WHATSAPP_NUMBER } from '../constants';

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10 px-6" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex flex-col items-start group mb-6" aria-label="Buddy Prints Home">
            <span className="text-xl md:text-2xl font-black italic uppercase tracking-tighter group-hover:text-primary transition-colors">
              Buddy <span className="text-primary">Prints</span>
            </span>
            <span className="text-[7px] uppercase tracking-[0.4em] text-white/30 -mt-1">Creation & Recreation</span>
          </Link>
          <p className="text-white/50 max-w-md mb-8">
            Premium custom T-shirt printing brand. We bring your creative visions to life with high-quality prints and streetwear aesthetics.
          </p>
          <div className="flex gap-4">
            <a 
              href={INSTAGRAM_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-primary transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-[#25D366] transition-colors"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Quick Links</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            <li><Link to="/showcase" className="hover:text-primary transition-colors">Showcase</Link></li>
            <li><Link to="/customize" className="hover:text-primary transition-colors">Design Tool</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Support</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Size Guide</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Order Tracking</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4">
        <p className="text-white/30 text-xs">
          © {new Date().getFullYear()} Buddy Prints. All rights reserved.
        </p>
        <div className="flex gap-6 text-white/30 text-xs">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
