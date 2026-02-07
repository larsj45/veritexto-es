import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PricingCard from '@/components/PricingCard'
import HeroDemo from '@/components/HeroDemo'
import { Shield, Brain, FileSearch, BarChart3, Zap, Globe } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-[var(--teal)]/10 text-[var(--teal-dark)] text-sm font-medium px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-[var(--teal)] rounded-full animate-pulse"></span>
                99,9% de precisión verificada
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--navy)] leading-tight">
                El detector de IA que{' '}
                <span className="text-[var(--accent)]">realmente funciona</span>
              </h1>
              <p className="text-xl text-gray-600 mt-6 leading-relaxed">
                Detecta ChatGPT, Claude, Gemini y más con una precisión inigualable.
                Verificado por la Universidad de Maryland. Tasa de falsos positivos casi nula.
              </p>
              
              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 mt-8 justify-center lg:justify-start">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-5 h-5 text-[var(--teal)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Detección IA avanzada
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-5 h-5 text-[var(--teal)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verificado por terceros
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-5 h-5 text-[var(--teal)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Prueba gratuita
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8">
                <Link href="/signup" className="btn-primary text-lg px-8 py-4 rounded-xl shadow-lg shadow-orange-500/20">
                  Probar gratis →
                </Link>
                <Link href="/#features" className="btn-secondary text-lg px-8 py-4 rounded-xl">
                  Cómo funciona
                </Link>
              </div>
            </div>

            {/* Right Column - Demo */}
            <div className="lg:pl-8">
              <HeroDemo />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white py-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-400 text-sm font-medium uppercase tracking-wider mb-6">
            Reconocido por los expertos
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 text-gray-400">
            <span className="text-sm font-medium">University of Maryland</span>
            <span className="text-sm font-medium">Chicago Booth</span>
            <span className="text-sm font-medium">Stony Brook University</span>
            <span className="text-sm font-medium">SOC2 Type 2</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--navy)]">
              Tecnología de detección avanzada
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
              99,9% de precisión donde otros fallan.
              Desarrollada por investigadores de Stanford, Tesla y Google.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Brain className="w-8 h-8" />}
              title="Puntuación de probabilidad IA"
              description="Envía tu contenido y obtén una puntuación precisa que indica si el texto es de origen humano o generado por IA."
            />
            <FeatureCard
              icon={<FileSearch className="w-8 h-8" />}
              title="Identificación del modelo"
              description="Detecta qué modelo se utilizó: ChatGPT, Claude, Gemini, Llama, Perplexity y muchos más."
            />
            <FeatureCard
              icon={<BarChart3 className="w-8 h-8" />}
              title="Análisis por sección"
              description="Comprende si todo el texto es IA, humano o una combinación de ambos, sección por sección."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Detección de plagio"
              description="Búsqueda en miles de millones de páginas web, libros y artículos para detectar plagio además de IA."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Falsos positivos casi nulos"
              description="Verificado independientemente por tener la tasa de falsos positivos más baja del mercado. 100% confiable."
            />
            <FeatureCard
              icon={<Globe className="w-8 h-8" />}
              title="Multilingüe"
              description="Detección precisa en múltiples idiomas, incluyendo español, inglés, francés y alemán."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 bg-[var(--bg-light)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--navy)]">
              Simple como 1, 2, 3
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <StepCard number="1" title="Pega tu texto" description="Copia y pega el contenido a analizar en nuestra interfaz intuitiva." />
            <StepCard number="2" title="Inicia el análisis" description="Nuestro motor IA analiza cada frase en segundos." />
            <StepCard number="3" title="Consulta el informe" description="Obtén una puntuación detallada con identificación del modelo y análisis sección por sección." />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--navy)]">
              Lo que dicen los expertos
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard
              quote="Entre los detectores automáticos, este sistema supera significativamente a todos los demás."
              author="Jenna Russell"
              role="University of Maryland"
            />
            <TestimonialCard
              quote="Un detector casi sobrenaturalmente bueno. Aún no he visto ningún falso positivo ni falso negativo."
              author="Ryan Nicolace"
              role="Cloud Architect"
            />
            <TestimonialCard
              quote="Mis estudiantes están tan convencidos de su precisión que se ha convertido en el mejor elemento disuasorio."
              author="Jarred Phillips"
              role="New Roads School"
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 bg-[var(--bg-light)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--navy)]">
              Precios transparentes y competitivos
            </h2>
            <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
              Tecnología Pangram Labs. Soporte en español. Comienza gratis, escala según tus necesidades.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto items-start">
            <PricingCard
              name="Prueba Gratuita"
              price="0€"
              description="Descubre la precisión"
              features={[
                '50 análisis por mes',
                'Puntuación IA 99,9% precisa',
                'Identificación del modelo',
                'Historial 7 días',
              ]}
              cta="Comenzar"
              href="/signup"
            />
            <PricingCard
              name="Profesional"
              price="25€"
              period="mes"
              description="Para profesores y consultores"
              features={[
                '1.000 análisis por mes',
                'Acceso API (500 llamadas)',
                'Exportar PDF/CSV',
                'Soporte por email',
                'Historial 30 días',
              ]}
              cta="Elegir Pro"
              href="/signup?plan=pro"
              popular
            />
            <PricingCard
              name="Universidad"
              price="149€"
              period="mes"
              description="Para instituciones educativas"
              features={[
                '10.000 análisis por mes',
                'API ilimitada',
                'Integración LMS (Canvas, Moodle, Blackboard, Brightspace, Google Classroom)',
                'Panel de administrador',
                'Soporte prioritario',
              ]}
              cta="Contactar"
              href="mailto:hola@veritexto.com"
            />
            <PricingCard
              name="Enterprise"
              price="499€"
              period="mes"
              description="Para organizaciones nacionales"
              features={[
                'Análisis ilimitados',
                'Integración LMS completa (todos los sistemas)',
                'API white-label',
                'Account manager dedicado',
                'SLA 99,9%',
              ]}
              cta="Contactarnos"
              href="mailto:hola@veritexto.com"
            />
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-500 text-sm">
              Tecnología Pangram • 99,9% de precisión • Cumple RGPD • Soporte en español
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            ¿Listo para detectar contenido IA?
          </h2>
          <p className="text-gray-300 mt-4 text-lg">
            Únete a miles de profesionales que confían en VeriTexto
            para proteger la integridad de sus contenidos.
          </p>
          <Link href="/signup" className="btn-primary text-lg px-8 py-4 mt-8 inline-block">
            Crear cuenta gratuita →
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="card group">
      <div className="w-14 h-14 rounded-xl bg-[var(--accent-light)] text-[var(--accent)] flex items-center justify-center mb-4 group-hover:bg-[var(--accent)] group-hover:text-white transition">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-[var(--navy)] mb-2">{title}</h3>
      <p className="text-gray-500 leading-relaxed">{description}</p>
    </div>
  )
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 rounded-full bg-[var(--accent)] text-white text-xl font-bold flex items-center justify-center mx-auto mb-4">
        {number}
      </div>
      <h3 className="text-lg font-bold text-[var(--navy)] mb-2">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </div>
  )
}

function TestimonialCard({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <div className="card">
      <div className="text-[var(--accent)] text-4xl font-serif mb-4">&ldquo;</div>
      <p className="text-gray-600 leading-relaxed italic">{quote}</p>
      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="font-semibold text-[var(--navy)]">{author}</p>
        <p className="text-sm text-gray-400">{role}</p>
      </div>
    </div>
  )
}
