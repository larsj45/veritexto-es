import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VeriTexto — El detector de IA más preciso del mercado',
  description: 'Detecta contenido generado por inteligencia artificial con una precisión del 99,9%. ChatGPT, Claude, Gemini y más. Verificación por terceros, tasa de falsos positivos casi nula.',
  keywords: ['detección IA', 'detector ChatGPT', 'detección plagio IA', 'integridad académica', 'VeriTexto'],
  openGraph: {
    title: 'VeriTexto — El detector de IA más preciso del mercado',
    description: 'Detecta contenido IA con una precisión del 99,9%. Resultados verificados por terceros.',
    type: 'website',
    locale: 'es_ES',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
