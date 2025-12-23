import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-gray-400 py-16 px-6 border-t border-gray-900">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Column 1: Brand & Social */}
        <div>
            <h3 className="text-2xl font-serif text-white mb-6 tracking-widest">MISKI</h3>
            <p className="text-sm mb-6 uppercase tracking-widest text-gold">SÌGUEME</p>
            <div className="flex space-x-4">
                <Link href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></Link>
                <Link href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></Link>
            </div>
            <div className="mt-8 text-xs text-gray-600">
                <Link href="#" className="hover:text-gray-300 transition-colors block mb-2">Policy Privacy</Link>
                <Link href="#" className="hover:text-gray-300 transition-colors block">Cookie Policy</Link>
            </div>
        </div>

        {/* Column 2: Hours */}
        <div>
            <h4 className="text-white font-serif text-lg mb-6">Orari di apertura</h4>
            <ul className="space-y-4 text-sm font-light">
                <li>
                    <span className="block text-gray-500 mb-1">Da Lunedì al Sabato</span>
                    Aperitivi e cena: 18:00 - 22:30
                </li>
                <li>
                    <span className="block text-gray-500 mb-1">Domenica</span>
                    Aperto a pranzo: 12:00 - 14:30
                </li>
            </ul>
        </div>

        {/* Column 3: Contact */}
        <div>
            <h4 className="text-white font-serif text-lg mb-6">Info e prenotazioni</h4>
            <ul className="space-y-4 text-sm font-light">
                <li className="flex items-start">
                    <Mail size={16} className="mr-3 mt-1 text-gold" />
                    <a href="mailto:info@miski.it" className="hover:text-gold transition-colors">info@miski.it</a>
                </li>
                <li className="flex items-start">
                    <Phone size={16} className="mr-3 mt-1 text-gold" />
                    <a href="tel:+393761284035" className="hover:text-gold transition-colors">+39 376 12 84 035</a>
                </li>
                <li className="flex items-start">
                    <MapPin size={16} className="mr-3 mt-1 text-gold" />
                    <span>Via Santa Giuliana, 5<br/>37128 Verona (Vr)</span>
                </li>
            </ul>
        </div>

        {/* Column 4: Legal */}
        <div>
            <h4 className="text-white font-serif text-lg mb-6">Dati Societari</h4>
            <div className="text-xs font-light space-y-2 text-gray-500">
                <p>Sede legale: Julio Cesar Cabrera</p>
                <p>Via N. Tommaseo 1</p>
                <p>Verona</p>
                <p>P.IVA 05082270231</p>
            </div>
        </div>

      </div>
      
      <div className="container mx-auto mt-16 pt-8 border-t border-gray-900 text-center text-xs text-gray-700">
        &copy; {new Date().getFullYear()} Miski. All rights reserved.
      </div>
    </footer>
  );
}

