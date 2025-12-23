"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Philosophy() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#121212] text-center relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="container mx-auto max-w-3xl relative z-10">
        <motion.h2 
          className="text-2xl md:text-4xl font-serif text-white tracking-widest mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          TRADIZIONE. <span className="text-gold">FUSIONE.</span> CUCINA.
        </motion.h2>

        <motion.div 
            className="space-y-6 text-gray-300 font-light leading-relaxed mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
        >
            <p>
                Una proposta culinaria che raccoglie con sapienza la tradizione italiana e le influenze peruviane e dal mondo.
            </p>
            <p>
                Una fusione di aromi e gusti che invita ogni ospite a lasciarsi trasportare in una esperienza che comincia a tavola e sa condurre altrove, in luoghi incantevoli.
            </p>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
        >
            <Link 
                href="#prenota" 
                className="inline-block px-8 py-3 border border-gold text-gold text-sm tracking-[0.2em] hover:bg-gold hover:text-black transition-all duration-300 uppercase"
            >
                Prenota Ora
            </Link>
        </motion.div>
      </div>
    </section>
  );
}

