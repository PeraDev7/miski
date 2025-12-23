"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="z-50">
          <h1 className="text-2xl md:text-3xl font-serif tracking-widest text-white font-bold">
            MISKI
          </h1>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="#menu"
            className="text-sm tracking-[0.2em] text-gray-300 hover:text-gold transition-colors duration-300 uppercase"
          >
            Menù
          </Link>
          <Link
            href="#prenota"
            className="px-6 py-2 border border-gold text-gold text-sm tracking-[0.2em] hover:bg-gold hover:text-black transition-all duration-300 uppercase"
          >
            Prenota Ora
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 bg-black/95 flex flex-col items-center justify-center space-y-8 md:hidden"
            >
              <Link
                href="#menu"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-gold transition-colors"
              >
                Menù
              </Link>
              <Link
                href="#prenota"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif text-gold border-b border-gold pb-1"
              >
                Prenota Ora
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

