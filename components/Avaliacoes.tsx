'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const reviews = [
  {
    name: 'Mariana Fonseca',
    role: 'Frequentadora',
    text: 'Uma experiência que vai muito além do esperado. Os drinks são obras de arte e o ambiente te transporta para outro mundo. Voltei três vezes em um mês.',
    stars: 5,
    date: 'março 2025',
    initial: 'M',
  },
  {
    name: 'Rodrigo Alves',
    role: 'Empresário',
    text: 'Usamos o espaço para um jantar corporativo e foi um sucesso absoluto. Serviço impecável, comida excepcional e a equipe antecipou cada necessidade.',
    stars: 5,
    date: 'fevereiro 2025',
    initial: 'R',
  },
  {
    name: 'Camila Torres',
    role: 'Influenciadora',
    text: 'O Negroni da Casa deveria ser patrimônio cultural de Contagem. Cada visita é uma descoberta nova. O ambiente à noite com música ao vivo é mágico.',
    stars: 5,
    date: 'janeiro 2025',
    initial: 'C',
  },
  {
    name: 'Felipe Drummond',
    role: 'Chef de Cozinha',
    text: 'Como profissional, fico atento a cada detalhe. O Grazadeus impressiona pela consistência e criatividade. O Risoto Negro de Lula é memorável.',
    stars: 5,
    date: 'dezembro 2024',
    initial: 'F',
  },
  {
    name: 'Ana Luísa Pereira',
    role: 'Designer',
    text: 'A estética do lugar é incrível — cada cantinho foi pensado para a foto perfeita, mas sem ser forçado. Genuinamente lindo e com ótima comida.',
    stars: 4.5,
    date: 'novembro 2024',
    initial: 'A',
  },
  {
    name: 'Lucas Mendonça',
    role: 'Músico',
    text: 'Toquei algumas vezes lá e posso dizer: a acústica é perfeita e a plateia é calorosa. Um lugar especial para artistas e amantes de música.',
    stars: 5,
    date: 'outubro 2024',
    initial: 'L',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={s <= Math.floor(count) ? '#C9A84C' : s === Math.ceil(count) && count % 1 !== 0 ? 'url(#half)' : 'none'} stroke="#C9A84C" strokeWidth="1.5">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#C9A84C" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Avaliacoes() {
  return (
    <section id="avaliacoes" className="relative py-32 md:py-44 overflow-hidden">
      <div className="orb w-[600px] h-[600px] bg-[#C9A84C] opacity-5" style={{ top: '20%', right: '-20%' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <FadeIn>
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="gold-line" />
              <span className="font-body text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">Avaliações</span>
              <span className="gold-line" />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-display font-light leading-tight mb-10" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
              <span className="text-[#F0EAD6]">O que dizem</span>
              <br />
              <span className="italic gold-shimmer">quem viveu</span>
            </h2>
          </FadeIn>

          {/* Overall rating */}
          <FadeIn delay={0.2}>
            <div className="flex flex-col items-center gap-3">
              <p className="font-display text-8xl font-light gold-shimmer leading-none">4.8</p>
              <div className="flex gap-1">
                {[1,2,3,4].map(s => (
                  <svg key={s} width="20" height="20" viewBox="0 0 24 24" fill="#C9A84C" stroke="none">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
                <svg width="20" height="20" viewBox="0 0 24 24" stroke="#C9A84C" strokeWidth="1.5" fill="none">
                  <defs>
                    <linearGradient id="half-lg">
                      <stop offset="80%" stopColor="#C9A84C" />
                      <stop offset="80%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#half-lg)" />
                </svg>
              </div>
              <p className="font-body text-xs tracking-[0.3em] text-[#8A8070] uppercase">Baseado em 400+ avaliações · Google</p>
            </div>
          </FadeIn>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.1}>
              <div className="group relative bg-[#0D0B0C] border border-[rgba(201,168,76,0.1)] p-8 hover:border-[rgba(201,168,76,0.3)] card-glow transition-all duration-500">
                {/* Quote mark */}
                <div className="font-display text-7xl text-[rgba(201,168,76,0.15)] leading-none mb-4 -mt-2 select-none">"</div>

                <p className="font-body text-sm text-[#8A8070] leading-relaxed mb-8">
                  {r.text}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border border-[rgba(201,168,76,0.3)] flex items-center justify-center">
                      <span className="font-display text-[#C9A84C] text-lg">{r.initial}</span>
                    </div>
                    <div>
                      <p className="font-body text-xs text-[#F0EAD6] tracking-wide">{r.name}</p>
                      <p className="font-body text-[10px] text-[#5A5050] tracking-wider">{r.role} · {r.date}</p>
                    </div>
                  </div>
                  <Stars count={r.stars} />
                </div>

                <div className="absolute bottom-0 left-0 h-px w-0 bg-[#C9A84C] group-hover:w-full transition-all duration-500" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
