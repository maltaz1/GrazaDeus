'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
    label: 'Drinks Autorais',
    desc: 'Coquetéis exclusivos criados pelo nosso bartender residente, com ingredientes selecionados e apresentação impecável.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
      </svg>
    ),
    label: 'Música ao Vivo',
    desc: 'Todas as sextas e sábados com artistas locais e nacionais. Jazz, blues e MPB elevando cada noite.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3"/>
      </svg>
    ),
    label: 'Gastronomia Criativa',
    desc: 'Pratos autorais que fundem técnica clássica com ingredientes regionais mineiros de forma surpreendente.',
  },
]

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Sobre() {
  return (
    <section id="sobre" className="relative py-32 md:py-44 overflow-hidden">
      {/* Background accents */}
      <div className="orb w-[600px] h-[600px] bg-[#5C1A2A] opacity-10" style={{ top: '-10%', right: '-15%' }} />
      <div className="orb w-96 h-96 bg-[#C9A84C] opacity-5" style={{ bottom: '0', left: '-10%' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left — image */}
          <FadeIn delay={0}>
            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80"
                  alt="Ambiente Grazadeus"
                  className="w-full h-full object-cover grayscale contrast-110"
                />
                {/* Color tint overlay */}
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(135deg, rgba(92,26,42,0.3) 0%, transparent 60%)'
                }} />
              </div>
              {/* Decorative border */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border border-[rgba(201,168,76,0.2)]" />
              {/* Gold accent badge */}
              <div className="absolute -top-4 -left-4 bg-[#0D0B0C] border border-[rgba(201,168,76,0.3)] p-6">
                <p className="font-display text-5xl font-light gold-shimmer leading-none">7+</p>
                <p className="font-body text-[9px] tracking-[0.3em] text-[#8A6E30] uppercase mt-1">Anos de história</p>
              </div>
            </div>
          </FadeIn>

          {/* Right — text */}
          <div>
            <FadeIn delay={0.1}>
              <div className="flex items-center gap-4 mb-6">
                <span className="gold-line" />
                <span className="font-body text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">Sobre nós</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="font-display font-light leading-tight mb-8" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
                <span className="text-[#F0EAD6]">O lugar onde a</span>
                <br />
                <span className="italic gold-shimmer">noite ganha</span>
                <br />
                <span className="text-[#F0EAD6]">sabor próprio.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="font-body text-[#8A8070] leading-relaxed mb-6 text-base">
                O Grazadeus nasceu da paixão por reunir pessoas ao redor de experiências autênticas. 
                Um espaço onde cada detalhe — do drink à iluminação — foi pensado para criar 
                memórias que persistem além da noite.
              </p>
              <p className="font-body text-[#8A8070] leading-relaxed mb-12 text-base">
                Localizado em Contagem, MG, somos referência em gastronomia criativa, coquetéis 
                autorais e noites com música ao vivo que elevam qualquer ocasião.
              </p>
            </FadeIn>

            {/* Features */}
            <div className="space-y-6">
              {features.map((f, i) => (
                <FadeIn key={f.label} delay={0.4 + i * 0.1}>
                  <div className="flex gap-5 group">
                    <div className="flex-shrink-0 w-12 h-12 border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-[#C9A84C] group-hover:border-[#C9A84C] group-hover:bg-[rgba(201,168,76,0.05)] transition-all duration-300">
                      {f.icon}
                    </div>
                    <div>
                      <p className="font-accent text-[#F0EAD6] tracking-wider text-sm mb-1">{f.label}</p>
                      <p className="font-body text-[#6B6060] text-sm leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
