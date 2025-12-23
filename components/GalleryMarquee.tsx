"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop", // Restaurant interior
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=600&auto=format&fit=crop", // Cocktail
  "https://images.unsplash.com/photo-1551024601-564d6d674f27?q=80&w=600&auto=format&fit=crop", // Plating
  "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=600&auto=format&fit=crop", // Dish
  "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=600&auto=format&fit=crop", // Detail
  "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=600&auto=format&fit=crop", // Food
];

export default function GalleryMarquee() {
  return (
    <section className="py-20 bg-black overflow-hidden relative z-10">
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex space-x-4"
          animate={{ x: [0, "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
          style={{ width: "fit-content" }}
        >
          {/* Duplicate images to create seamless loop */}
          {[...images, ...images, ...images].map((src, index) => (
            <div
              key={index}
              className="relative w-[300px] h-[200px] md:w-[400px] md:h-[300px] flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer overflow-hidden rounded-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Gallery image ${index}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

