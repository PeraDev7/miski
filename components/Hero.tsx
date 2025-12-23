"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-60"
          poster="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1920&auto=format&fit=crop"
        >
          <source src="https://videos.pexels.com/video-files/3195653/3195653-hd_1920_1080_25fps.mp4" type="video/mp4" />
          {/* Fallback image if video fails to load */}
        </video>
        <div className="absolute inset-0 bg-black/50" /> {/* Overlay for text readability */}
      </div>

      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif text-white tracking-widest mb-4">
            MISKI
          </h1>
          <div className="h-[2px] w-24 bg-gold mx-auto mb-6" />
          <h2 className="text-xl md:text-2xl text-gray-200 tracking-[0.3em] font-light uppercase">
            Cocina Creativa
          </h2>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      >
        <ChevronDown size={32} className="opacity-70" />
      </motion.div>
    </section>
  );
}

