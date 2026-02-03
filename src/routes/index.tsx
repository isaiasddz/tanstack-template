import { createFileRoute } from '@tanstack/react-router'

function Home() {
  return (
    <div className="min-h-screen bg-obsidian text-white">
      <div className="hero-grid absolute inset-0 -z-10 opacity-80" aria-hidden="true" />
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-electric text-obsidian font-semibold">
            IA
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Laboratorio</p>
            <p className="font-display text-lg">IA DZ</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          <a className="hover:text-white transition" href="#soluciones">Soluciones</a>
          <a className="hover:text-white transition" href="#flujo">Flujo IA</a>
          <a className="hover:text-white transition" href="#impacto">Impacto</a>
          <a className="rounded-full border border-white/20 px-4 py-2 text-white hover:border-white/60 transition" href="#contacto">
            Hablar con IA DZ
          </a>
        </nav>
      </header>

      <main>
        <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-20 pt-8 md:flex-row md:items-center">
          <div className="flex-1">
            <p className="tag-inline">IA aplicada a negocios reales</p>
            <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              IA DZ crea inteligencia artificial que se siente humana y acelera decisiones.
            </h1>
            <p className="mt-6 text-lg text-white/70">
              Desde copilotos internos hasta automatizacion de procesos, el estudio disena modelos, flujos y
              experiencias que convierten datos en accion. Sin humo, solo impacto medible.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                className="rounded-full bg-electric px-6 py-3 text-sm font-semibold text-obsidian transition hover:translate-y-[-2px]"
                href="#contacto"
              >
                Agendar demo
              </a>
              <a
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/60"
                href="#soluciones"
              >
                Ver soluciones
              </a>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 text-sm text-white/70 sm:grid-cols-3">
              <div>
                <p className="text-2xl font-semibold text-white">48h</p>
                <p>Prototipo funcional</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">12x</p>
                <p>Velocidad operacional</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">99%</p>
                <p>Calidad de respuestas</p>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="glass-panel">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">Panel vivo</p>
                  <p className="font-display text-2xl">Central IA DZ</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">En tiempo real</span>
              </div>
              <div className="mt-8 space-y-6 text-sm text-white/70">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-white/90">Prediccion de demanda</p>
                  <p className="mt-2">
                    Modelo entrenado con estacionalidad local. Ajuste sugerido: +18% inventario premium.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-white/90">Asistente operativo</p>
                  <p className="mt-2">
                    14 agentes especializados resolvieron 322 tickets en 24h sin escalar.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-white/90">Radar de riesgo</p>
                  <p className="mt-2">
                    Alertas activas: 3. Recomendacion inmediata: renegociar proveedores criticos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="soluciones" className="mx-auto w-full max-w-6xl px-6 pb-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="tag-inline">Soluciones IA DZ</p>
              <h2 className="font-display text-3xl sm:text-4xl">Tecnologia aplicada, no promesas</h2>
            </div>
            <p className="max-w-xl text-sm text-white/60">
              IA DZ integra estrategia, datos y diseno para construir soluciones que se sienten naturales y
              entregan resultados desde la primera semana.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Copilotos inteligentes',
                desc: 'Asistentes entrenados con tu conocimiento interno que guian equipos y automatizan decisiones.'
              },
              {
                title: 'Automatizacion creativa',
                desc: 'Flujos generativos para marketing, ventas y operaciones que escalan contenido sin perder tono.'
              },
              {
                title: 'Analitica predictiva',
                desc: 'Modelos que anticipan demanda, riesgo y oportunidad con dashboards listos para accion.'
              }
            ].map((item) => (
              <div key={item.title} className="feature-card">
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="mt-3 text-sm text-white/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="flujo" className="mx-auto w-full max-w-6xl px-6 pb-20">
          <div className="glass-panel">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="tag-inline">Flujo IA DZ</p>
                <h2 className="font-display text-3xl sm:text-4xl">De la idea a la ejecucion en semanas</h2>
              </div>
              <p className="max-w-xl text-sm text-white/60">
                Un proceso agil que combina workshops, prototipos rapidos y puesta en produccion con seguridad.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-4">
              {[
                { step: '01', title: 'Diagnostico', desc: 'Mapeo de procesos y oportunidades con impacto directo.' },
                { step: '02', title: 'Prototipo', desc: 'Experiencias funcionales y validacion con usuarios reales.' },
                { step: '03', title: 'Entrenamiento', desc: 'Modelos ajustados con datos propios y governance.' },
                { step: '04', title: 'Despliegue', desc: 'Entrega segura, monitoreo y optimizacion continua.' }
              ].map((item) => (
                <div key={item.step} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs text-white/50">{item.step}</p>
                  <h3 className="font-display text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="impacto" className="mx-auto w-full max-w-6xl px-6 pb-20">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="tag-inline">Impacto medible</p>
              <h2 className="font-display text-3xl sm:text-4xl">IA DZ eleva la performance de equipos completos</h2>
              <p className="mt-4 text-sm text-white/70">
                Cada implementacion se acompana con metricas claras: productividad, ahorro y calidad. El objetivo
                es que la inteligencia artificial se convierta en una ventaja competitiva sostenible.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  'Reduccion de tiempos en operaciones criticas.',
                  'Respuesta en tiempo real para decisiones de negocio.',
                  'Personalizacion a escala para clientes y equipos.',
                  'Cumplimiento y seguridad integrados desde el inicio.'
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-electric/20 via-white/10 to-transparent p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Benchmarks</p>
              <div className="mt-6 space-y-6">
                {[
                  { label: 'Ahorro anual', value: '$420K' },
                  { label: 'Tiempo de respuesta', value: '-62%' },
                  { label: 'Satisfaccion equipo', value: '9.3/10' }
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between border-b border-white/10 pb-4">
                    <p className="text-sm text-white/60">{item.label}</p>
                    <p className="font-display text-2xl">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="mx-auto w-full max-w-6xl px-6 pb-24">
          <div className="cta-panel">
            <div>
              <p className="tag-inline">Hablemos</p>
              <h2 className="font-display text-3xl sm:text-4xl">
                IA DZ esta lista para construir tu siguiente salto con inteligencia artificial.
              </h2>
              <p className="mt-4 text-sm text-white/70">
                Agenda una sesion de descubrimiento y recibe un roadmap personalizado en 72 horas.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-obsidian transition hover:translate-y-[-2px]">
                Agendar ahora
              </button>
              <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white">
                Descargar dossier
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-10 text-sm text-white/50">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg text-white">IA DZ</p>
            <p>Estudio de inteligencia artificial aplicada.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-white/60">
            <span>CDMX - LATAM</span>
            <span>hello@iadz.ai</span>
            <span>+52 55 0000 0000</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})
