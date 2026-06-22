import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Grazadeus Gastrobar — Mais que um gastrobar. Uma experiência.',
  description: 'Drinks autorais, gastronomia criativa e música ao vivo em Contagem, MG.',
  openGraph: {
    title: 'Grazadeus Gastrobar',
    description: 'Drinks autorais, gastronomia criativa e música ao vivo em Contagem, MG.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
