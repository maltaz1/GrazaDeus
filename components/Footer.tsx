'use client'

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(201,168,76,0.1)] py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start leading-none">
            <span className="font-display text-2xl tracking-[0.15em] gold-shimmer uppercase">Grazadeus</span>
            <span className="font-body text-[9px] tracking-[0.4em] text-[#8A6E30] uppercase mt-1">Gastrobar</span>
          </div>

          {/* Center links */}
          <div className="flex gap-8">
            {['Sobre', 'Menu', 'Avaliações', 'Localização'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace('ç', 'c').replace('ã', 'a').replace('é', 'e')}`}
                className="font-body text-[10px] tracking-[0.25em] uppercase text-[#5A5050] hover:text-[#C9A84C] transition-colors duration-300"
              >
                {l}
              </a>
            ))}
          </div>

          {/* Right — copy */}
          <p className="font-body text-[10px] tracking-wider text-[#3A3030]">
            © {new Date().getFullYear()} Grazadeus Gastrobar
          </p>
        </div>

        {/* Bottom line */}
        <div className="section-line mt-12" />

        <p className="text-center font-body text-[9px] tracking-[0.3em] text-[#2A2020] uppercase mt-6">
          Contagem · Minas Gerais · Brasil
        </p>
      </div>
    </footer>
  )
}
