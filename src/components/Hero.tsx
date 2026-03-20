export function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-deep-dark text-holy-white">
      {/* Background Gradient/Glow - Efeito de luz sutil no fundo */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-liturgical-red/20 rounded-full blur-[120px] opacity-60"></div>
      </div>

      {/* Glassmorphism Card principal */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 md:p-16 shadow-2xl animate-fade-in-up flex flex-col items-center text-center">
          <span className="text-vatican-gold text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-4 opacity-0 animate-[fade-in-up_1s_ease-out_0.5s_forwards]">
            João 1, 14 — "E o Verbo se fez carne"
          </span>

          <h1 className="text-5xl md:text-7xl text-balance font-serif font-bold text-holy-white mb-8 animate-tracking-in drop-shadow-lg leading-tight">
            Jesus Cristo: <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-holy-white to-gray-400">
              Verdadeiro Deus e Verdadeiro Homem
            </span>
          </h1>

          {/* Dados Concisos (Data Definition List para semântica correta) */}
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-8 opacity-0 animate-[fade-in-up_1s_ease-out_1s_forwards] border-t border-white/10 pt-10">
            <div className="flex flex-col gap-2">
              <dt className="text-vatican-gold font-serif text-xl">Nome</dt>
              <dd className="text-gray-300 font-sans leading-relaxed">
                <strong>Yeshua</strong> (Do hebraico: "Deus Salva"). A identidade que define sua
                missão na Terra.
              </dd>
            </div>

            <div className="flex flex-col gap-2">
              <dt className="text-vatican-gold font-serif text-xl">Natureza</dt>
              <dd className="text-gray-300 font-sans leading-relaxed">
                <strong>União Hipostática</strong>. A união inseparável da natureza divina e humana
                em uma só pessoa.
              </dd>
            </div>

            <div className="flex flex-col gap-2">
              <dt className="text-vatican-gold font-serif text-xl">Propósito</dt>
              <dd className="text-gray-300 font-sans leading-relaxed">
                <strong>A Redenção</strong>. O sacrifício perfeito que religou a humanidade rompida
                ao seu Criador.
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-[fade-in-up_1s_ease-out_1.5s_forwards] flex flex-col items-center gap-2">
        <span className="text-xs text-gray-400 uppercase tracking-widest">Descubra</span>
        <div className="w-px h-12 bg-linear-to-b from-vatican-gold to-transparent"></div>
      </div>
    </section>
  );
}
