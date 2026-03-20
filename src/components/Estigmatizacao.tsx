import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Estigmatizacao() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Mapeamento de Cores de Fundo:
  // Início: Cinza Concreto
  // Meio (O Pânico): Preto Absoluto (Void Black)
  // Fim (O Refúgio): Retorno ao Concreto, mas com tom mais frio
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    ["#121212", "#000000", "#000000", "#0A0A0A"],
  );

  // Opacidades cruzadas para os 3 atos da narrativa
  const anos90Opacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const panicoOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
  const refugioOpacity = useTransform(scrollYProgress, [0.7, 0.8, 1], [0, 1, 1]);

  // Efeito de escala dramática apenas no título do pânico
  const panicoScale = useTransform(scrollYProgress, [0.3, 0.5], [0.8, 1]);

  return (
    <motion.section
      ref={containerRef}
      style={{ backgroundColor }}
      className="relative h-[400vh] border-t border-white/5"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        {/* Bloco 1: A Exposição e o Estereótipo */}
        <motion.div
          style={{ opacity: anos90Opacity }}
          className="absolute w-full max-w-4xl mx-auto flex flex-col items-center justify-center p-6"
        >
          <span className="text-gray-500 font-sans tracking-[0.3em] uppercase mb-4 text-xs border-l border-white/20 pl-3">
            Anos 90
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-moonlight text-balance">
            A Caricatura Mainstream
          </h2>
          <p className="max-w-2xl text-lg md:text-xl font-sans leading-relaxed text-gray-400">
            A mídia de massa transforma a introspecção em mercadoria. A estética gótica é diluída em
            filmes de Hollywood, vitrines de shopping e tropos de rebeldia adolescente, esvaziando
            sua profundidade original.
          </p>
        </motion.div>

        {/* Bloco 2: O Pânico Moral */}
        <motion.div
          style={{ opacity: panicoOpacity, scale: panicoScale }}
          className="absolute w-full max-w-4xl mx-auto flex flex-col items-center justify-center p-6"
        >
          <span className="text-velvet-crimson font-sans tracking-[0.3em] uppercase mb-4 text-xs font-bold">
            O Estigma
          </span>
          <h2 className="text-6xl md:text-8xl font-serif font-bold mb-6 text-moonlight tracking-tighter">
            O Pânico Moral
          </h2>
          <p className="max-w-2xl text-lg md:text-xl font-sans leading-relaxed text-gray-500">
            Tragédias são erroneamente associadas à cultura. O luto é confundido com ameaça. A
            sociedade marginaliza e ataca fisicamente aqueles que vestem preto, culminando em uma
            era de medo, desinformação e perseguição contra a subcultura.
          </p>
        </motion.div>

        {/* Bloco 3: O Retorno ao Underground */}
        <motion.div
          style={{ opacity: refugioOpacity }}
          className="absolute w-full max-w-4xl mx-auto flex flex-col items-center justify-center p-6"
        >
          <span className="text-gray-500 font-sans tracking-[0.3em] uppercase mb-4 text-xs border-l border-velvet-crimson pl-3">
            A Resiliência
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-moonlight text-balance">
            O Refúgio nas Sombras
          </h2>
          <p className="max-w-2xl text-lg md:text-xl font-sans leading-relaxed text-gray-400">
            Expurgados da superfície, os verdadeiros adeptos retornam às criptas. O *underground*
            volta a ser um espaço seguro de expressão artística, literatura e música livre do olhar
            julgador externo. A escuridão volta a confortar.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
