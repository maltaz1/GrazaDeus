'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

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

export default function Reservas() {
  return (
    <section id="reservas" className="relative py-32 md:py-44 overflow-hidden">
      {/* Dark gradient bg */}
      <div className="absolute inset-0 bg-[#0D0B0C]" />
      <div className="absolute inset-0" style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1920&q=60')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.07,
      }} />

      {/* Overlay */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, #0D0B0C 30%, rgba(92,26,42,0.3) 100%)'
      }} />

      {/* Orbs */}
      <div className="orb w-[500px] h-[500px] bg-[#5C1A2A] opacity-20" style={{ right: '-10%', top: '-20%' }} />
      <div className="orb w-80 h-80 bg-[#C9A84C] opacity-10" style={{ left: '10%', bottom: '-10%' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">
        <FadeIn>
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="gold-line" />
            <span className="font-body text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">Reservas</span>
            <span className="gold-line" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-display font-light leading-tight mb-8" style={{ fontSize: 'clamp(3rem, 7vw, 7rem)' }}>
            <span className="text-[#F0EAD6]">Reserve sua</span>
            <br />
            <span className="italic gold-shimmer">experiência</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="font-body text-[#8A8070] text-base leading-relaxed mb-16 max-w-xl mx-auto">
            Garanta sua mesa e prepare-se para uma noite inesquecível. 
            Nossa equipe está pronta para criar um momento exclusivo para você.
          </p>
        </FadeIn>

        {/* Info cards */}
        <FadeIn delay={0.3}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[rgba(201,168,76,0.1)] mb-16">
            {[
              { label: 'Terça a Quinta', value: '18h — 00h', icon: '🌙' },
              { label: 'Sexta a Sábado', value: '18h — 02h', icon: '✨' },
              { label: 'Domingo', value: '15h — 22h', icon: '🌅' },
            ].map((item) => (
              <div key={item.label} className="bg-[#0D0B0C] py-8 px-6">
                <p className="text-2xl mb-2">{item.icon}</p>
                <p className="font-body text-[10px] tracking-[0.3em] text-[#6B6060] uppercase mb-1">{item.label}</p>
                <p className="font-display text-[#C9A84C] text-xl">{item.value}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/5531999999999?text=Olá! Gostaria de fazer uma reserva no Grazadeus Gastrobar."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold group flex items-center gap-3 bg-[#C9A84C] text-black font-body text-xs tracking-[0.25em] uppercase px-12 py-5 hover:bg-[#E2C47A] transition-all duration-300 animate-pulse-gold text-base"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Falar pelo WhatsApp
            </a>
          </div>
        </FadeIn>

        {/* Small note */}
        <FadeIn delay={0.5}>
          <p className="mt-8 font-body text-xs text-[#4A4040] tracking-wider">
            Reservas com antecedência mínima de 2 horas · Grupos acima de 8 pessoas solicitar via WhatsApp
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
