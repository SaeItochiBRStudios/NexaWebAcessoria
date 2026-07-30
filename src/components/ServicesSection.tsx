import React from 'react';
import { FadeIn } from './FadeIn';

interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    name: 'Landing Pages',
    description:
      'Páginas estratégicas e de alta conversão focadas em gerar contatos e vendas diretas no WhatsApp para o seu negócio.',
  },
  {
    number: '02',
    name: 'Sites Profissionais',
    description:
      'Sites modernos e institucionais desenvolvidos sob medida para fortalecer sua marca, gerar autoridade e credibilidade.',
  },
  {
    number: '03',
    name: 'Negócios Locais',
    description:
      'Páginas otimizadas especificamente para empresas regionais atraírem e capturarem clientes da sua própria cidade.',
  },
  {
    number: '04',
    name: 'Otimização & Conversão',
    description:
      'Estratégias avançadas de layout, copywriting e velocidade de carregamento para transformar visitantes em clientes.',
  },
  {
    number: '05',
    name: 'Integração WhatsApp',
    description:
      'Botões inteligentes, chamadas para ação diretas e suporte contínuo para facilitar o atendimento do seu negócio.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-0"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <FadeIn delay={0} y={40}>
          <h2
            className="font-black uppercase text-center text-[#0C0C0C] leading-none mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Serviços
          </h2>
        </FadeIn>

        {/* Services List */}
        <div className="flex flex-col border-t border-[rgba(12,12,12,0.15)]">
          {SERVICES_DATA.map((service, index) => (
            <FadeIn key={service.number} delay={index * 0.1} y={30}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)] gap-4 sm:gap-8">
                {/* Left: Number */}
                <div
                  className="font-black leading-none text-[#0C0C0C] shrink-0 min-w-[90px] sm:min-w-[150px]"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {service.number}
                </div>

                {/* Right: Name + Description */}
                <div className="flex flex-col gap-2 max-w-2xl">
                  <h3
                    className="font-medium uppercase tracking-tight text-[#0C0C0C]"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="font-light leading-relaxed text-[#0C0C0C] opacity-60"
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
