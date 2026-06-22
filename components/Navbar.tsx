'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Menu', href: '#menu' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Localização', href: '#localizacao' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0D0B0C]/90 backdrop-blur-xl border-b border-[rgba(201,168,76,0.1)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-none group">
            <span className="font-display text-xl tracking-[0.15em] gold-shimmer uppercase">
              Grazadeus
            </span>
            <span className="font-body text-[9px] tracking-[0.4em] text-[#8A6E30] uppercase mt-0.5">
              Gastrobar
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-xs tracking-[0.25em] uppercase text-[#A89880] hover:text-[#C9A84C] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://wa.me/5531999999999?text=Olá! Gostaria de fazer uma reserva no Grazadeus Gastrobar."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex btn-gold items-center gap-2 border border-[#C9A84C] px-6 py-2.5 text-[#C9A84C] font-body text-xs tracking-[0.2em] uppercase hover:bg-[#C9A84C] hover:text-black transition-all duration-300"
          >
            Reservar
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span className={`block w-6 h-px bg-[#C9A84C] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px bg-[#C9A84C] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-[#C9A84C] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0D0B0C] flex flex-col items-center justify-center gap-10"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="font-display text-4xl text-cream-muted hover:text-[#C9A84C] transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <a
              href="https://wa.me/5531999999999?text=Olá! Gostaria de fazer uma reserva no Grazadeus Gastrobar."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold border border-[#C9A84C] px-10 py-3 text-[#C9A84C] font-body text-sm tracking-[0.2em] uppercase mt-4"
            >
              Reservar Mesa
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
