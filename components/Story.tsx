"use client";

import { motion } from "framer-motion";

export default function Story() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#0a0a0a] text-center">
      <div className="container mx-auto max-w-4xl">
        <motion.p 
          className="text-lg md:text-2xl font-light leading-relaxed text-gray-300 font-serif italic"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          &quot;I popoli indigeni dell&apos;America del Sud e la loro lingua quechua ci insegnano una parola che esprime dolcezza, amore; una parola che indica qualcosa di delizioso, di buono; una parola che trasmette il calore dell&apos;accoglienza e il piacere del buon cibo.&quot;
        </motion.p>
        
        <motion.div 
          className="mt-12"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-sm md:text-base uppercase tracking-[0.3em] text-gold mb-2 block">
            In una parola
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-white">
            Miski
          </h2>
        </motion.div>

        <motion.div
            className="mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
        >
            <a href="#menu" className="inline-block border-b border-gold text-gold pb-1 hover:text-white transition-colors uppercase tracking-widest text-sm">
                Scopri il menù
            </a>
        </motion.div>
      </div>
    </section>
  );
}

