export function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-void-black text-moonlight">
      {/* Background Gradient/Glow - Atmosfera densa */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-velvet-crimson/15 rounded-full blur-[150px] opacity-70 pointer-events-none"></div>
      </div>

      {/* Glassmorphism Card (Dark Mode Edition) */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="bg-concrete/40 backdrop-blur-2xl border border-white/5 rounded-none md:rounded-2xl p-10 md:p-16 shadow-[0_0_50px_rgba(0,0,0,0.8)] animate-fade-in-up flex flex-col items-center text-center">
          <span className="text-gray-400 text-sm md:text-base font-sans tracking-[0.3em] uppercase mb-4 opacity-0 animate-[fade-in-up_1s_ease-out_0.5s_forwards]">
            1979 — O Fim do Verão do Amor
          </span>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-moonlight mb-8 animate-tracking-in drop-shadow-2xl leading-none text-balance">
            A Subcultura <br />
            <span className="text-transparent bg-clip-text bg-linear-to-b from-moonlight to-gray-600">
              Gótica
            </span>
          </h1>

          {/* Dados Concisos */}
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full mt-10 opacity-0 animate-[fade-in-up_1s_ease-out_1s_forwards] border-t border-white/5 pt-12">
            <div className="flex flex-col gap-3 text-left md:text-center">
              <dt className="text-gray-200 font-serif text-2xl tracking-wide">A Gênese</dt>
              <dd className="text-gray-400 font-sans leading-relaxed text-sm md:text-base">
                Nascida no <strong>Reino Unido</strong> nas cinzas do movimento punk. Uma transição
                da agressão externa para a introspecção melancólica e atmosfera densa.
              </dd>
            </div>

            <div className="flex flex-col gap-3 text-left md:text-center md:border-l md:border-r border-white/5 md:px-6">
              <dt className="text-gray-200 font-serif text-2xl tracking-wide">A Estética</dt>
              <dd className="text-gray-400 font-sans leading-relaxed text-sm md:text-base">
                Do <strong>Romantismo Vitoriano</strong> ao visual andrógino do <em>Deathrock</em>.
                O uso do luto, do veludo e da paleta monocromática como forma de protesto e arte.
              </dd>
            </div>

            <div className="flex flex-col gap-3 text-left md:text-center">
              <dt className="text-gray-200 font-serif text-2xl tracking-wide">O Som</dt>
              <dd className="text-gray-400 font-sans leading-relaxed text-sm md:text-base">
                Guitarras com chorus, baixos proeminentes e baterias tribais. A fundação sonora
                consolidada na lendária boate <strong>The Batcave</strong> em Londres.
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Scroll Indicator minimalista */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-[fade-in-up_1s_ease-out_1.5s_forwards] flex flex-col items-center gap-3">
        <span className="text-xs text-gray-500 font-sans uppercase tracking-[0.2em]">
          Desça à Cripta
        </span>
        <div className="w-px h-16 bg-linear-to-b from-gray-500 to-transparent"></div>
      </div>
    </section>
  );
}
