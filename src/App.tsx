import React, { useState } from 'react';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import { MessageCircle, Instagram } from 'lucide-react';

export const App: React.FC = () => {
  const handleContactClick = () => {
    // Open WhatsApp directly for immediate conversion
    window.open('https://wa.me/5531975533899', '_blank');
  };

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-sans overflow-x-clip selection:bg-purple-600 selection:text-white">
      {/* SECTION ORDER */}
      <HeroSection onContactClick={handleContactClick} onNavigate={handleNavigate} />
      <MarqueeSection />
      <AboutSection onContactClick={handleContactClick} />
      <ServicesSection />
      
      {/* Testimonials Section - Matching Image 3 */}
      <TestimonialsSection />

      <ProjectsSection />

      {/* Footer / Contact Banner */}
      <footer id="contact" className="bg-[#0C0C0C] text-[#D7E2EA] py-20 px-6 md:px-10 border-t border-[#D7E2EA]/10 relative z-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="hero-heading font-black uppercase text-3xl sm:text-4xl md:text-5xl tracking-tight">
              Seu próximo cliente está procurando sua empresa agora.
            </h3>
            <p className="text-[#D7E2EA]/60 uppercase tracking-widest mt-3 text-sm sm:text-base">
              Tenha um site profissional que trabalha por você 24 horas por dia.
            </p>
          </div>
          <a
            href="https://wa.me/5531975533899"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold uppercase tracking-wider px-8 py-4 rounded-full hover:brightness-110 transition-all transform hover:scale-105 shadow-xl cursor-pointer shrink-0"
          >
            <MessageCircle className="w-6 h-6" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-[#D7E2EA]/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-[#D7E2EA]/40 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} NexaWebBr. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/sites.que.vendem.br"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>
            <a
              href="https://wa.me/5531975533899"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
