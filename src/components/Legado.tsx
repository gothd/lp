import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";

// Componente isolado com a sua lógica avançada de formatação
function Counter({
  value,
  suffix = "",
  duration = 2,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (latest >= value) {
      return Number.isInteger(value)
        ? value.toLocaleString("pt-BR")
        : value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }

    if (value <= 10) {
      return Number.isInteger(value)
        ? Math.floor(latest).toLocaleString("pt-BR")
        : latest.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }

    return (Math.floor(latest / 10) * 10).toLocaleString("pt-BR");
  });

  const [hasAnimated, setHasAnimated] = useState(false);

  return (
    <motion.span
      className="text-5xl md:text-7xl font-serif font-bold text-moonlight drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]"
      onViewportEnter={() => {
        if (!hasAnimated) {
          animate(count, value, { duration: duration, ease: "easeOut" });
          setHasAnimated(true);
        }
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <motion.span>{rounded}</motion.span>
      {suffix}
    </motion.span>
  );
}

export function Legado() {
  return (
    <section className="w-full bg-void-black text-moonlight py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-velvet-crimson font-sans tracking-[0.3em] uppercase text-xs mb-4 inline-block font-bold border-l-2 border-velvet-crimson pl-3">
            A Cena Contemporânea
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 tracking-tight text-balance">
            A Resistência Global
          </h2>
          <p className="max-w-3xl mx-auto text-gray-400 font-sans text-lg leading-relaxed text-balance">
            Longe de ser apenas uma relíquia dos anos 80, a subcultura gótica prospera nas sombras
            globais. O underground contemporâneo mantém viva a literatura, a estética e a música em
            abadias convertidas em clubes e em festivais que reúnem dezenas de milhares de adeptos
            todos os anos.
          </p>
        </div>

        {/* Grid de Contadores Animados com temática Brutalista */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <div className="flex flex-col items-center gap-4 group">
            <Counter value={47} suffix="+" duration={2.5} />
            <span className="text-gray-500 uppercase tracking-widest text-xs font-sans group-hover:text-velvet-crimson transition-colors">
              Anos de Resistência
            </span>
          </div>

          <div className="flex flex-col items-center gap-4 group">
            <Counter value={20} suffix="k+" duration={2} />
            <span className="text-gray-500 uppercase tracking-widest text-xs font-sans group-hover:text-velvet-crimson transition-colors">
              Público no WGT (Leipzig)
            </span>
          </div>

          <div className="flex flex-col items-center gap-4 group">
            <Counter value={50} suffix="+" duration={1.5} />
            <span className="text-gray-500 uppercase tracking-widest text-xs font-sans group-hover:text-velvet-crimson transition-colors">
              Vertentes e Subgêneros
            </span>
          </div>

          <div className="flex flex-col items-center gap-4 group">
            <Counter value={100} suffix="+" duration={3} />
            <span className="text-gray-500 uppercase tracking-widest text-xs font-sans group-hover:text-velvet-crimson transition-colors">
              Clubes e Festivais Ativos
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
