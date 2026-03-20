// src/components/Legado.tsx
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";

// Componente isolado para animar os números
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
    // 1. Chegou ao final: exibe o valor alvo exato ("o que sobrar")
    if (latest >= value) {
      return Number.isInteger(value)
        ? value.toLocaleString("pt-BR")
        : value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }

    // 2. Para valores muito baixos (ex: 7 ou 1.3) ignora a dezena para não ficar travado no 0
    if (value <= 10) {
      return Number.isInteger(value)
        ? Math.floor(latest).toLocaleString("pt-BR")
        : latest.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }

    // 3. Contagem de 10 em 10 durante a animação
    return (Math.floor(latest / 10) * 10).toLocaleString("pt-BR");
  });

  const [hasAnimated, setHasAnimated] = useState(false);

  return (
    <motion.span
      className="text-5xl md:text-7xl font-serif font-bold text-vatican-gold"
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
    <section className="w-full bg-deep-dark text-holy-white py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-liturgical-red font-semibold tracking-widest uppercase text-sm mb-4 block">
            A Igreja e os Sacramentos
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            O Corpo Místico de Cristo
          </h2>
          <p className="max-w-3xl mx-auto text-gray-400 font-sans text-lg leading-relaxed">
            De Jerusalém até os confins da Terra, através da Sucessão Apostólica ininterrupta desde
            São Pedro. A presença real de Cristo permanece viva na Eucaristia e nos Sacramentos,
            sustentando bilhões ao longo dos séculos.
          </p>
        </div>

        {/* Grid de Contadores Animados */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <Counter value={2000} suffix="+" duration={2.5} />
            <span className="text-gray-400 uppercase tracking-widest text-sm">
              Anos de História
            </span>
          </div>

          <div className="flex flex-col items-center gap-4">
            <Counter value={266} duration={2} />
            <span className="text-gray-400 uppercase tracking-widest text-sm">
              Papas na Sucessão
            </span>
          </div>

          <div className="flex flex-col items-center gap-4">
            <Counter value={7} duration={1.5} />
            <span className="text-gray-400 uppercase tracking-widest text-sm">Sacramentos</span>
          </div>

          <div className="flex flex-col items-center gap-4">
            <Counter value={1.3} suffix=" Bi" duration={3} />
            <span className="text-gray-400 uppercase tracking-widest text-sm">
              Católicos no Mundo
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
