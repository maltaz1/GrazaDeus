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

export default function Localizacao() {
  return (
    <section id="localizacao" className="relative py-32 md:py-44 overflow-hidden">
      <div className="orb w-96 h-96 bg-[#5C1A2A] opacity-10" style={{ top: '0', left: '50%' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — info */}
          <div>
            <FadeIn>
              <div className="flex items-center gap-4 mb-6">
                <span className="gold-line" />
                <span className="font-body text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">Onde estamos</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="font-display font-light leading-tight mb-12" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)' }}>
                <span className="text-[#F0EAD6]">Venha nos</span>
                <br />
                <span className="italic gold-shimmer">visitar</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-8">
                {[
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                    ),
                    label: 'Endereço',
                    value: 'Rua das Flores, 1200 — Centro\nContagem, Minas Gerais',
                  },
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                    ),
                    label: 'Telefone & WhatsApp',
                    value: '(31) 9 9999-9999',
                  },
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                    ),
                    label: 'Horário de Funcionamento',
                    value: 'Ter–Qui: 18h às 00h\nSex–Sáb: 18h às 02h\nDom: 15h às 22h',
                  },
                  {
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    ),
                    label: 'E-mail',
                    value: 'contato@grazadeus.com.br',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex gap-5 group">
                    <div className="flex-shrink-0 w-10 h-10 border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-[#C9A84C] group-hover:border-[#C9A84C] transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-body text-[10px] tracking-[0.3em] text-[#6B6060] uppercase mb-1">{item.label}</p>
                      <p className="font-body text-[#A89880] text-sm leading-relaxed whitespace-pre-line">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Social links */}
            <FadeIn delay={0.4} className="mt-12">
              <div className="flex items-center gap-4">
                <span className="font-body text-[10px] tracking-[0.3em] text-[#5A5050] uppercase">Siga-nos</span>
                <div className="flex gap-3">
                  {[
                    { label: 'Instagram', href: 'https://instagram.com', icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <circle cx="12" cy="12" r="4"/>
                        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                      </svg>
                    )},
                    { label: 'Facebook', href: 'https://facebook.com', icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                      </svg>
                    )},
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-[#8A8070] hover:text-[#C9A84C] hover:border-[#C9A84C] transition-all duration-300"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right — map */}
          <FadeIn delay={0.2} className="relative">
            <div className="relative border border-[rgba(201,168,76,0.15)]">
              {/* Map iframe */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60001.93538454756!2d-44.17128995!3d-19.9316736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa69b45fa5a3001%3A0xb9b47bb098da5049!2sContagem%2C%20MG!5e0!3m2!1spt-BR!2sbr!4v1716000000000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: 'grayscale(1) invert(1) hue-rotate(180deg) brightness(0.6) contrast(1.2)',
                    position: 'absolute',
                    inset: 0,
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Grazadeus Gastrobar"
                />
              </div>

              {/* Gold corners */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A84C]" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#C9A84C]" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#C9A84C]" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#C9A84C]" />
            </div>

            <a
              href="https://maps.google.com/?q=Contagem,MG"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 text-[#8A8070] hover:text-[#C9A84C] transition-colors duration-300 font-body text-xs tracking-wider"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>
              </svg>
              Abrir no Google Maps
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
