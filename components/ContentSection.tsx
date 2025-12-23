"use client";

import { motion } from "framer-motion";

interface ContentSectionProps {
  title: string;
  subtitle?: string;
  text: string[];
  imageSrc: string;
  imageAlt: string;
  reversed?: boolean;
  id?: string;
}

export default function ContentSection({ title, subtitle, text, imageSrc, imageAlt, reversed = false, id }: ContentSectionProps) {
  return (
    <section id={id} className="py-24 md:py-32 px-6 bg-[#0f0f0f] overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className={`flex flex-col md:flex-row items-center gap-16 md:gap-24 ${reversed ? 'md:flex-row-reverse' : ''}`}>
          
          {/* Image Block with Reveal Effect */}
          <div className="w-full md:w-1/2 h-[500px] md:h-[700px] relative group overflow-hidden">
             <motion.div
                className="absolute inset-0 z-20 bg-[#0f0f0f]"
                initial={{ scaleX: 1, originX: reversed ? 1 : 0 }}
                whileInView={{ scaleX: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
             />
             <motion.div 
                className="w-full h-full relative"
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
             >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                    src={imageSrc} 
                    alt={imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
             </motion.div>
          </div>

          {/* Text Block */}
          <div className="w-full md:w-1/2 text-center md:text-left relative z-10">
            {subtitle && (
                <motion.div
                    className="overflow-hidden mb-4 inline-block"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <motion.span 
                        className="block text-gold text-sm tracking-[0.25em] uppercase"
                        initial={{ y: 20 }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        {subtitle}
                    </motion.span>
                </motion.div>
            )}
            
            <div className="overflow-hidden mb-8">
                <motion.h2 
                    className="text-4xl md:text-6xl font-serif text-white leading-[1.1]"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                >
                {title}
                </motion.h2>
            </div>
            
            <div className="space-y-8 text-gray-400 font-light leading-relaxed text-lg">
                {text.map((paragraph, index) => (
                    <motion.p
                        key={index}
                        initial={{ opacity: 0, x: reversed ? 20 : -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + (index * 0.1), duration: 0.6 }}
                    >
                        {paragraph}
                    </motion.p>
                ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
