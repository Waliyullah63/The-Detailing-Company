/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Star, 
  MapPin, 
  ShieldCheck, 
  Zap, 
  Droplets, 
  Sparkles, 
  Wind, 
  Gauge, 
  CheckCircle2, 
  ArrowRight, 
  Instagram, 
  Phone, 
  MessageSquare,
  ChevronRight,
  Menu,
  X,
  ChevronDown,
  Quote
} from 'lucide-react';

// --- Constants ---

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920",
  service: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800",
  paint: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800",
  interior: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
  ceramic: "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=800",
  about: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800"
};

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-rich-black/90 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex flex-col group">
          <span className="text-xl md:text-2xl font-black tracking-tighter leading-none group-hover:text-gold transition-colors">THE DETAILING</span>
          <span className="text-gold text-[10px] font-bold tracking-[0.4em] leading-none mt-1">COMPANY</span>
        </a>

        <div className="hidden md:flex items-center gap-12">
          {['Services', 'Why Us', 'Reviews', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-[10px] uppercase tracking-[0.2em] font-bold hover:text-gold transition-colors">
              {item}
            </a>
          ))}
          <a href="#contact" className="border border-gold text-gold px-8 py-3 text-[10px] font-bold tracking-[0.2em] hover:bg-gold hover:text-rich-black transition-all">
            BOOK A DETAIL
          </a>
        </div>

        <button className="md:hidden text-gold" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-rich-black z-50 flex flex-col items-center justify-center gap-8 p-6 md:hidden"
          >
            <button className="absolute top-8 right-8 text-gold" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            {['Services', 'Why Us', 'Reviews', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-3xl font-serif italic hover:text-gold transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                {item}
              </a>
            ))}
            <a href="#contact" className="mt-8 border border-gold text-gold px-12 py-4 text-sm font-bold tracking-[0.2em]" onClick={() => setIsMobileMenuOpen(false)}>
              BOOK A DETAIL
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={IMAGES.hero} alt="Luxury Car Detail" className="w-full h-full object-cover scale-105" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-12 backdrop-blur-md">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase">4.9 ★ · 33 Reviews</span>
          </div>

          <h1 className="text-6xl md:text-[120px] font-serif leading-[0.85] tracking-tighter mb-8">
            <span className="block italic font-light">Where Every Detail</span>
            <span className="block font-bold">Becomes Perfection.</span>
          </h1>
          
          <div className="w-24 h-px bg-gold mx-auto mb-12" />

          <p className="text-sm md:text-lg text-zinc-400 max-w-2xl mx-auto mb-16 font-light tracking-wide leading-relaxed">
            Birmingham's Premier Mobile Detailing Service — We Come To You. <br />
            Showroom Condition. At Your Door.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a href="#contact" className="group flex items-center gap-4 border border-gold text-gold px-12 py-5 text-[11px] font-bold tracking-[0.3em] hover:bg-gold hover:text-rich-black transition-all">
              BOOK A DETAIL
            </a>
            <a href="#services" className="group flex items-center gap-2 text-[11px] font-bold tracking-[0.3em] text-white hover:text-gold transition-colors">
              OUR WORK <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-gold opacity-50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const Marquee = () => {
  const text = "PAINT CORRECTION · CERAMIC COATING · INTERIOR RESTORATION · MOBILE SERVICE · BIRMINGHAM · SHOWROOM FINISH · ";
  return (
    <div className="bg-rich-black border-y border-white/5 py-6 overflow-hidden whitespace-nowrap">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="inline-block"
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="text-[10px] md:text-xs font-bold tracking-[0.5em] text-gold uppercase mr-8">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const Services = () => {
  const services = [
    { title: "Maintenance Wash", desc: "The ultimate upkeep for your vehicle's exterior and interior.", img: IMAGES.service },
    { title: "Interior Detail", desc: "Deep restoration of every surface within your cabin.", img: IMAGES.interior },
    { title: "Paint Correction", desc: "Removing swirls and scratches to reveal true clarity.", img: IMAGES.paint },
    { title: "Ceramic Coating", desc: "Long-term protection with unparalleled gloss levels.", img: IMAGES.ceramic },
    { title: "Headlight Restoration", desc: "Restoring clarity and safety to oxidized lenses.", img: IMAGES.hero },
    { title: "Engine Bay Clean", desc: "A thorough detail of the heart of your machine.", img: IMAGES.about }
  ];

  return (
    <section id="services" className="py-32 bg-rich-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <p className="text-gold text-[10px] font-bold tracking-[0.4em] uppercase mb-4">What We Do</p>
          <h2 className="text-5xl md:text-7xl font-serif leading-tight max-w-3xl">
            Crafted For The <br />
            <span className="italic font-light">Discerning Driver</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover="hover"
              className="bg-rich-black p-10 group relative overflow-hidden border-t-2 border-gold/0 hover:border-gold transition-all duration-700"
            >
              <div className="aspect-video mb-10 overflow-hidden relative">
                <motion.img 
                  variants={{ hover: { scale: 1.1 } }}
                  transition={{ duration: 0.8 }}
                  src={s.img} 
                  alt={s.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40" />
              </div>
              <h3 className="text-2xl font-display font-black mb-4 uppercase tracking-tighter">{s.title}</h3>
              <p className="text-zinc-500 text-sm font-light mb-8 leading-relaxed">{s.desc}</p>
              <a href="#contact" className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-gold group-hover:translate-x-2 transition-transform">
                ENQUIRE <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Statement = () => {
  return (
    <section className="py-40 bg-accent-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black text-white/[0.01] whitespace-nowrap pointer-events-none select-none">
        PERFECTION
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div className="relative inline-block mb-12">
          <Quote className="text-gold opacity-20 absolute -top-12 -left-12" size={120} />
          <h2 className="text-4xl md:text-6xl font-serif italic leading-tight">
            "We don't just clean cars. <br />
            We give them back their soul."
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mt-24">
          {[
            { label: "4.9★ Rated", sub: "Google Verified" },
            { label: "33 Reviews", sub: "Five-Star Excellence" },
            { label: "100% Mobile", sub: "At Your Location" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-3xl font-display font-black text-gold mb-2">{stat.label}</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold">{stat.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  return (
    <section id="why-us" className="bg-rich-black">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-1/2 h-[600px] lg:h-auto relative p-12">
          <div className="w-full h-full border border-gold p-4">
            <img src={IMAGES.about} alt="Detailing Excellence" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" referrerPolicy="no-referrer" />
          </div>
        </div>
        
        <div className="lg:w-1/2 py-24 px-12 lg:px-24 flex flex-col justify-center">
          <p className="text-gold text-[10px] font-bold tracking-[0.4em] uppercase mb-6">The Standard</p>
          <h2 className="text-5xl md:text-7xl font-serif leading-tight mb-16">
            Uncompromising <br />
            <span className="italic font-light">Quality.</span>
          </h2>

          <div className="space-y-12">
            {[
              { title: "We Come To You", desc: "No travel, no waiting, no hassle. Professional studio results in your driveway." },
              { title: "Showroom Results", desc: "Every single visit is a masterclass in automotive restoration." },
              { title: "Paint Correction Experts", desc: "We remove swirls, scratches, and oxidation that others simply cover up." },
              { title: "Trusted By Enthusiasts", desc: "Regularly trusted by BMW, Mercedes, and Porsche owners across Birmingham." }
            ].map((item, i) => (
              <div key={i} className="border-l border-gold pl-8">
                <h4 className="text-lg font-display font-black uppercase mb-2 tracking-tight">{item.title}</h4>
                <p className="text-zinc-500 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    { name: "Jessica Parker", text: "My car looks brand new and better than when it came out of the showroom. The attention to detail is incredible." },
    { name: "Kamran Khan", text: "He made the car look nicer than when I got it from the dealership — 100000% recommend to anyone who cares about their car." },
    { name: "Steve Mitchell", text: "My 997 Carrera 4S looks like brand new — really has done such an amazing job. Professional from start to finish." },
    { name: "Nuruz Zaman", text: "The car looked newer than when we first purchased it. Exceptional service and very convenient being mobile." }
  ];

  return (
    <section id="reviews" className="py-32 bg-accent-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24 text-center">
          <p className="text-gold text-[10px] font-bold tracking-[0.4em] uppercase mb-4">The Proof</p>
          <h2 className="text-5xl md:text-7xl font-serif">They Said It Better <br /><span className="italic font-light">Than We Could</span></h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card-black p-12 border border-white/5 relative group"
            >
              <Quote className="text-gold opacity-10 mb-6 group-hover:opacity-30 transition-opacity" size={40} />
              <p className="text-lg text-zinc-300 font-light italic mb-10 leading-relaxed">"{r.text}"</p>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-display font-black uppercase tracking-widest mb-1">{r.name}</p>
                  <div className="flex text-gold">
                    {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                  </div>
                </div>
                <span className="text-[10px] font-bold text-zinc-600 tracking-widest uppercase">Verified Review</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: "Get In Touch", desc: "DM or call us with your car details and location." },
    { title: "We Come To You", desc: "Fully equipped, on time, every single time." },
    { title: "Drive Away Transformed", desc: "Showroom condition guaranteed. Perfection delivered." }
  ];

  return (
    <section className="py-32 bg-rich-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-24 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gold/20 -translate-y-1/2 z-0" />
          
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 group">
              <div className="text-outline-gold text-8xl font-black opacity-10 absolute -top-16 left-0 group-hover:opacity-30 transition-opacity">
                0{i + 1}
              </div>
              <div className="bg-rich-black pt-12">
                <h4 className="text-2xl font-display font-black uppercase mb-4 tracking-tighter">{step.title}</h4>
                <p className="text-zinc-500 text-sm font-light leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GalleryStrip = () => {
  const images = [IMAGES.hero, IMAGES.service, IMAGES.paint, IMAGES.interior, IMAGES.ceramic, IMAGES.about];
  return (
    <section className="py-24 bg-rich-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <p className="text-gold text-[10px] font-bold tracking-[0.4em] uppercase">Our Work</p>
      </div>
      <div className="flex gap-0 overflow-x-auto no-scrollbar pb-12">
        {images.map((img, i) => (
          <div key={i} className="flex-shrink-0 w-[300px] md:w-[450px] aspect-[3/4] grayscale hover:grayscale-0 transition-all duration-1000 border-r border-rich-black">
            <img src={img} alt="Detailing Work" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        ))}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-accent-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-5xl md:text-8xl font-serif leading-[0.85] mb-12">
              Ready To <br />
              <span className="italic font-light">Transform</span> <br />
              Your Car?
            </h2>
            <div className="space-y-8">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-12 h-12 border border-gold flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-rich-black transition-all">
                  <Instagram size={20} />
                </div>
                <span className="text-sm font-bold tracking-[0.2em] uppercase">@thedetailingcompany_brum</span>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-12 h-12 border border-gold flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-rich-black transition-all">
                  <MapPin size={20} />
                </div>
                <span className="text-sm font-bold tracking-[0.2em] uppercase">Birmingham, England</span>
              </div>
            </div>
          </div>

          <div className="bg-card-black p-12 border border-white/5">
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <input type="text" placeholder="NAME" className="w-full bg-transparent border-b border-white/10 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-gold transition-colors" />
                <input type="tel" placeholder="WHATSAPP NUMBER" className="w-full bg-transparent border-b border-white/10 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-gold transition-colors" />
              </div>
              <input type="text" placeholder="CAR MAKE & MODEL" className="w-full bg-transparent border-b border-white/10 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-gold transition-colors" />
              <select className="w-full bg-transparent border-b border-white/10 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-gold transition-colors appearance-none">
                <option className="bg-rich-black">SELECT SERVICE</option>
                <option className="bg-rich-black">MAINTENANCE WASH</option>
                <option className="bg-rich-black">PAINT CORRECTION</option>
                <option className="bg-rich-black">CERAMIC COATING</option>
              </select>
              <textarea placeholder="MESSAGE" rows={4} className="w-full bg-transparent border-b border-white/10 py-4 text-xs font-bold tracking-widest focus:outline-none focus:border-gold transition-colors resize-none"></textarea>
              <button className="w-full bg-gold text-rich-black py-6 text-xs font-black tracking-[0.4em] uppercase hover:bg-white transition-all">
                SEND ENQUIRY
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-rich-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="w-full h-px bg-gold/20 mb-20" />
        <div className="flex flex-col items-center text-center">
          <a href="#" className="flex flex-col mb-8">
            <span className="text-2xl font-black tracking-tighter leading-none">THE DETAILING</span>
            <span className="text-gold text-[10px] font-bold tracking-[0.4em] leading-none mt-1">COMPANY</span>
          </a>
          <p className="text-[10px] font-bold tracking-[0.4em] text-zinc-500 uppercase mb-12">Showroom Condition. At Your Door.</p>
          
          <div className="flex gap-12 mb-16">
            {['Instagram', 'WhatsApp', 'Facebook'].map((social) => (
              <a key={social} href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:text-gold transition-colors">
                {social}
              </a>
            ))}
          </div>
          
          <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-700 uppercase">
            © 2026 THE DETAILING COMPANY · BIRMINGHAM, ENGLAND · ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Statement />
      <WhyUs />
      <Reviews />
      <HowItWorks />
      <GalleryStrip />
      <Contact />
      <Footer />
    </div>
  );
}
