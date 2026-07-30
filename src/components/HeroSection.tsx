import React from 'react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ContactButton } from './ContactButton';

interface HeroSectionProps {
  onContactClick?: () => void;
  onNavigate?: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick, onNavigate }) => {
  const handleNavClick = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="relative h-screen flex flex-col justify-between overflow-x-clip bg-[#0C0C0C]">
      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="w-full z-20">
        <nav className="w-full flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
          <button
            onClick={() => handleNavClick('about')}
            className="hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0 text-inherit font-inherit"
          >
            Benefícios
          </button>
          <button
            onClick={() => handleNavClick('services')}
            className="hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0 text-inherit font-inherit"
          >
            Serviços
          </button>
          <button
            onClick={() => handleNavClick('projects')}
            className="hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0 text-inherit font-inherit"
          >
            Projetos
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0 text-inherit font-inherit"
          >
            Contato
          </button>
        </nav>
      </FadeIn>

      {/* Hero Heading */}
      <div className="w-full overflow-hidden z-0">
        <FadeIn delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[13vw] sm:text-[14.5vw] md:text-[15.5vw] lg:text-[17vw] mt-6 sm:mt-4 md:-mt-5">
            nexaweb br
          </h1>
        </FadeIn>
      </div>

      {/* Standalone Floating 3D N Logo - No Box / No Background */}
      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-2 pointer-events-auto"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
        >
          <img
            src="/logo.png"
            alt="NexaWeb 3D N Logo"
            className="w-[260px] sm:w-[350px] md:w-[430px] lg:w-[500px] h-auto object-contain drop-shadow-[0_15px_45px_rgba(168,85,247,0.45)] hover:drop-shadow-[0_20px_60px_rgba(59,130,246,0.6)] transition-all duration-300 pointer-events-auto select-none"
          />
        </Magnet>
      </FadeIn>

      {/* Bottom Bar */}
      <div className="w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 z-20">
        {/* Left Text */}
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[170px] sm:max-w-[240px] md:max-w-[280px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.35rem)' }}
          >
            sites e landing pages estratégicas que convertem visitantes em clientes no whatsapp
          </p>
        </FadeIn>

        {/* Right Contact Button */}
        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
