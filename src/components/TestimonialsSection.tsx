import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Star } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: '“Nosso número de contatos aumentou muito após o novo site.”',
    author: 'Carla M.',
    role: 'Clínica Estética',
  },
  {
    id: 2,
    quote: '“O investimento se pagou na primeira semana. A landing page ficou super rápida e moderna.”',
    author: 'Roberto S.',
    role: 'Restaurante Sabor Local',
  },
  {
    id: 3,
    quote: '“Recebemos orçamentos todos os dias diretamente no WhatsApp. Excelente trabalho da equipe!”',
    author: 'Juliana K.',
    role: 'Imobiliária Casa Premium',
  },
];

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="relative w-full bg-[#0C0C0C] text-[#D7E2EA] font-sans py-20 sm:py-28 px-5 sm:px-8 md:px-10 overflow-hidden border-t border-[#D7E2EA]/10">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
        {/* Top Badge matching site theme */}
        <FadeIn delay={0} y={20}>
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] text-xs sm:text-sm uppercase tracking-widest font-medium mb-8 bg-transparent">
            <Sparkles className="w-4 h-4 text-[#D7E2EA]" />
            <span>Depoimentos</span>
          </div>
        </FadeIn>

        {/* Section Heading matching .hero-heading font & gradient */}
        <FadeIn delay={0.1} y={30}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-14"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 110px)' }}
          >
            O que nossos clientes dizem
          </h2>
        </FadeIn>

        {/* Testimonial Card matching site's dark theme & border design */}
        <FadeIn delay={0.2} y={30} className="w-full">
          <div className="relative w-full bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[35px] sm:rounded-[45px] md:rounded-[50px] p-8 sm:p-12 md:p-14 shadow-2xl flex flex-col items-center justify-between min-h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="flex flex-col items-center text-center w-full my-auto"
              >
                {/* 5 Gold Stars */}
                <div className="flex items-center gap-1.5 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg sm:text-2xl md:text-3xl font-medium text-[#D7E2EA] max-w-2xl leading-relaxed mb-6">
                  {current.quote}
                </p>

                {/* Author Info */}
                <div className="flex flex-col items-center">
                  <span className="font-bold text-[#D7E2EA] uppercase tracking-wider text-base sm:text-lg">
                    {current.author}
                  </span>
                  <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm mt-1 font-light">
                    {current.role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls matching site theme */}
            <div className="flex items-center gap-6 mt-8">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10 flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Pagination Dots */}
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${
                      idx === currentIndex
                        ? 'w-8 h-2.5 bg-[#D7E2EA]'
                        : 'w-2.5 h-2.5 bg-[#D7E2EA]/30 hover:bg-[#D7E2EA]/60'
                    }`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10 flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default TestimonialsSection;
