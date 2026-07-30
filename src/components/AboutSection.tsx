import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';

interface AboutSectionProps {
  onContactClick?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* 4 Decorative Corner 3D Objects with Continuous 360 Rotation & Floating */}
      
      {/* Top-left: Moon icon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 pointer-events-none"
      >
        <motion.div
          animate={{
            rotate: [0, 360],
            y: [0, -12, 0],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="Moon 3D icon"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain select-none filter drop-shadow-[0_10px_20px_rgba(59,130,246,0.3)]"
          />
        </motion.div>
      </FadeIn>

      {/* Bottom-left: 3D object / Smile */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0 pointer-events-none"
      >
        <motion.div
          animate={{
            rotate: [0, -360],
            y: [0, 15, 0],
          }}
          transition={{
            rotate: { duration: 22, repeat: Infinity, ease: 'linear' },
            y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="3D object icon"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain select-none filter drop-shadow-[0_10px_20px_rgba(168,85,247,0.3)]"
          />
        </motion.div>
      </FadeIn>

      {/* Top-right: Lego icon */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 pointer-events-none"
      >
        <motion.div
          animate={{
            rotate: [0, 360],
            y: [0, 14, 0],
          }}
          transition={{
            rotate: { duration: 18, repeat: Infinity, ease: 'linear' },
            y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="Lego 3D icon"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain select-none filter drop-shadow-[0_10px_20px_rgba(236,72,153,0.3)]"
          />
        </motion.div>
      </FadeIn>

      {/* Bottom-right: 3D group / Cursor */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0 pointer-events-none"
      >
        <motion.div
          animate={{
            rotate: [0, -360],
            y: [0, -14, 0],
          }}
          transition={{
            rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
            y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="3D group icon"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain select-none filter drop-shadow-[0_10px_20px_rgba(147,51,234,0.3)]"
          />
        </motion.div>
      </FadeIn>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-[90vw]">
        {/* Heading */}
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-10 sm:mb-14 md:mb-16"
            style={{ fontSize: 'clamp(2.8rem, 10vw, 140px)' }}
          >
            Sobre a NexaWeb
          </h2>
        </FadeIn>

        {/* Animated Paragraph */}
        <div className="max-w-[620px] mb-16 sm:mb-20 md:mb-24">
          <AnimatedText
            text="Não entregamos apenas um site bonito. Entregamos uma máquina de captação de clientes, planejada estrategicamente para o seu negócio. Um site bem feito trabalha por você 24h por dia, gerando autoridade, credibilidade e novos contatos no WhatsApp todos os dias."
            className="text-[#D7E2EA] font-medium text-center leading-relaxed"
          />
        </div>

        {/* Contact Button */}
        <FadeIn delay={0.2} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};

export default AboutSection;
