export function Footer() {
  return (
    <footer className="w-full bg-deep-dark text-holy-white py-16 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-8">
        {/* Reflexão */}
        <div className="space-y-4">
          <h2 className="text-3xl font-serif font-bold text-vatican-gold">A Verdade Permanece</h2>
          <p className="font-sans text-gray-400 leading-relaxed text-lg">
            "Eu sou o Alfa e o Ômega, o Princípio e o Fim, diz o Senhor Deus, o que é, o que era e o
            que há de vir, o Todo-Poderoso."
          </p>
          <span className="block text-sm uppercase tracking-[0.2em] text-liturgical-red mt-4">
            Apocalipse 1, 8
          </span>
        </div>

        {/* Linha Divisória */}
        <div className="w-24 h-px bg-white/10 my-4"></div>

        {/* Créditos do Portfólio */}
        <div className="text-sm text-gray-500 font-sans tracking-wide">
          <p>
            Construído com excelência para exploração histórica e técnica. <br />©{" "}
            {new Date().getFullYear()} — Landing Page Concept.
          </p>
        </div>
      </div>
    </footer>
  );
}
