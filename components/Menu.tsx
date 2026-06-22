'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

const categories = ['Drinks', 'Pratos', 'Petiscos'] as const
type Category = typeof categories[number]

const menuItems: Record<Category, { name: string; desc: string; price: string; tag?: string }[]> = {
  Drinks: [
    { name: 'Negroni da Casa', desc: 'Gin artesanal, Campari envelhecido, vermute rosso e twist de laranja defumada', price: 'R$ 38', tag: 'Assinatura' },
    { name: 'Espresso Martini Escuro', desc: 'Vodka premium, licor de café, espresso duplo e espuma de baunilha', price: 'R$ 35', tag: 'Popular' },
    { name: 'Vinho das Rosas', desc: 'Rosé gelado, água tônica premium, framboesa fresca e pétalas cristalizadas', price: 'R$ 32' },
    { name: 'Old Fashioned Mineiro', desc: 'Bourbon envelhecido, mel de laranjeira, bitters artesanal e canela tostada', price: 'R$ 42', tag: 'Chef\'s Pick' },
    { name: 'Margarita do Cerrado', desc: 'Tequila reposado, licor de maracujá do cerrado, sal rosa do Himalaia', price: 'R$ 36' },
    { name: 'Spritz Imperial', desc: 'Aperol, Prosecco gelado, laranja sanguínea e hortelã fresca', price: 'R$ 28' },
  ],
  Pratos: [
    { name: 'Risoto Negro de Lula', desc: 'Arroz arbóreo no tinteiro de lula, frutos do mar grelhados e azeite trufado', price: 'R$ 78', tag: 'Chef\'s Pick' },
    { name: 'Picanha Ancho Premium', desc: '300g de picanha premium, acompanhada de farofa de tutano e vinagrete especial', price: 'R$ 94' },
    { name: 'Pappardelle de Rabada', desc: 'Massa fresca artesanal com ragú de rabada mineira e parmesão de 24 meses', price: 'R$ 68', tag: 'Popular' },
    { name: 'Salmão Rústico', desc: 'Salmão grelhado com crosta de ervas, purê de aipim e legumes caramelizados', price: 'R$ 82' },
    { name: 'Frango ao Vinho Branco', desc: 'Coxa e sobrecoxa marinadas, molho de vinho branco reduzido e cogumelos', price: 'R$ 62', tag: 'Assinatura' },
  ],
  Petiscos: [
    { name: 'Burrata com Prosciutto', desc: 'Burrata cremosa, presunto de Parma, mel de trufa e torradas artesanais', price: 'R$ 54', tag: 'Popular' },
    { name: 'Polvo ao Azeite', desc: 'Polvo cozido lentamente, azeite extra virgem, alho confitado e salsa fresca', price: 'R$ 68', tag: 'Chef\'s Pick' },
    { name: 'Tábua de Frios Grazadeus', desc: 'Seleção de queijos artesanais, embutidos, geleias especiais e pães', price: 'R$ 86' },
    { name: 'Camarão ao Alho Nero', desc: 'Camarão jumbo salteado, manteiga negra, limão siciliano e pão artesanal', price: 'R$ 72', tag: 'Assinatura' },
    { name: 'Croquete de Costela', desc: 'Croquete crocante de costela bovina desfiada, molho de queijo trufado', price: 'R$ 42' },
    { name: 'Tapioca Recheada', desc: 'Tapioca crocante com camarão, catupiry defumado e molho de pimenta-biquinho', price: 'R$ 38' },
  ],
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

export default function Menu() {
  const [active, setActive] = useState<Category>('Drinks')

  return (
    <section id="menu" className="relative py-32 md:py-44 overflow-hidden">
      {/* Section line top */}
      <div className="section-line mb-0" />

      <div className="absolute inset-0 bg-[#0D0B0C]/50" />
      <div className="orb w-[500px] h-[500px] bg-[#5C1A2A] opacity-10" style={{ top: '30%', left: '-15%' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <FadeIn>
          <div className="flex items-center gap-4 mb-6">
            <span className="gold-line" />
            <span className="font-body text-[10px] tracking-[0.4em] text-[#C9A84C] uppercase">Cardápio</span>
          </div>
        </FadeIn>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <FadeIn delay={0.1}>
            <h2 className="font-display font-light leading-tight" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
              <span className="text-[#F0EAD6]">Uma curadoria</span>
              <br />
              <span className="italic gold-shimmer">de sabores</span>
            </h2>
          </FadeIn>

          {/* Category tabs */}
          <FadeIn delay={0.2}>
            <div className="flex gap-0 border border-[rgba(201,168,76,0.2)]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative px-7 py-3 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                    active === cat
                      ? 'bg-[#C9A84C] text-black'
                      : 'text-[#8A8070] hover:text-[#C9A84C]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Menu grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid md:grid-cols-2 xl:grid-cols-3 gap-px bg-[rgba(201,168,76,0.1)]"
          >
            {menuItems[active].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-[#0D0B0C] p-8 card-glow cursor-default transition-all duration-500 hover:bg-[#141214]"
              >
                {/* Tag */}
                {item.tag && (
                  <span className="inline-block font-body text-[9px] tracking-[0.3em] uppercase text-[#C9A84C] border border-[rgba(201,168,76,0.3)] px-2 py-0.5 mb-4">
                    {item.tag}
                  </span>
                )}

                {/* Name */}
                <h3 className="font-display text-xl text-[#F0EAD6] mb-3 group-hover:text-[#E2C47A] transition-colors duration-300">
                  {item.name}
                </h3>

                {/* Desc */}
                <p className="font-body text-sm text-[#6B6060] leading-relaxed mb-6">
                  {item.desc}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl text-[#C9A84C] font-light">{item.price}</span>
                  <div className="w-8 h-px bg-[rgba(201,168,76,0.3)] group-hover:w-16 group-hover:bg-[#C9A84C] transition-all duration-500" />
                </div>

                {/* Hover accent line */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-[#C9A84C] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer note */}
        <FadeIn delay={0.3} className="mt-12 text-center">
          <p className="font-body text-xs text-[#5A5050] tracking-wider">
            Menu sujeito a alterações sazonais · Consulte disponibilidade
          </p>
        </FadeIn>
      </div>

      <div className="section-line mt-0" />
    </section>
  )
}
