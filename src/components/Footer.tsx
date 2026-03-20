export function Footer() {
  return (
    <footer className="w-full bg-void-black text-moonlight py-20 border-t border-white/5 relative overflow-hidden">
      {/* Glow de fundo muito sutil para dar profundidade */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-150 h-75 bg-velvet-crimson/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-10">
        {/* Reflexão / Citação */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-300 tracking-wide">
            A Beleza nas Sombras
          </h2>
          <p className="font-serif italic text-gray-500 leading-relaxed text-xl md:text-2xl text-balance">
            "Aqueles que sonham de dia são conhecidos por muitas coisas que escapam aos que sonham
            apenas de noite."
          </p>
          <span className="block text-xs uppercase tracking-[0.3em] text-velvet-crimson mt-6 font-sans font-bold">
            — Edgar Allan Poe
          </span>
        </div>

        {/* Linha Divisória Brutalista (Fade nas pontas) */}
        <div className="w-full max-w-sm h-px bg-linear-to-r from-transparent via-white/10 to-transparent my-4"></div>

        {/* Créditos do Portfólio */}
        <div className="text-[10px] md:text-xs text-gray-600 font-sans tracking-[0.2em] uppercase leading-loose">
          <p>
            Arquitetura de Código & Design Brutalista por{" "}
            <a
              href="https://gothd.dev"
              className="text-gray-400 hover:text-velvet-crimson transition-colors"
            >
              gothd
            </a>
            . <br />© {new Date().getFullYear()} — Imersão Subcultural.
          </p>
        </div>
      </div>
    </footer>
  );
}
