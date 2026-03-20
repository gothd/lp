import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function MisterioPascal() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Captura o progresso do scroll apenas dentro desta seção
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Mapeamento de Cores:
  // 0% (Início/Ceia): holy-white
  // 40% a 60% (Paixão): deep-dark absoluto
  // 90% a 100% (Ressurreição): holy-white radiante
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 0.9, 1],
    ["#F9F8F6", "#0A0A0A", "#0A0A0A", "#F9F8F6", "#F9F8F6"],
  );

  // Cor do texto inverte para garantir legibilidade
  const textColor = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 0.9],
    ["#0A0A0A", "#F9F8F6", "#F9F8F6", "#0A0A0A"],
  );

  // Opacidades de cada bloco para fazer fade in/out cruzado
  const ceiaOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const paixaoOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
  const ressurreicaoOpacity = useTransform(scrollYProgress, [0.7, 0.8, 1], [0, 1, 1]);

  return (
    <motion.section
      ref={containerRef}
      style={{ backgroundColor, color: textColor }}
      className="relative h-[400vh]" // 4 telas de altura para um scroll dramático e lento
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        {/* Bloco 1: A Última Ceia */}
        <motion.div
          style={{ opacity: ceiaOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center p-6"
        >
          <span className="text-liturgical-red font-semibold tracking-widest uppercase mb-4">
            A Preparação
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6">A Última Ceia</h2>
          <p className="max-w-2xl text-lg md:text-xl font-sans leading-relaxed">
            "Fazei isto em memória de mim." <br /> A instituição da Eucaristia e do Sacerdócio. O
            Cordeiro de Deus se oferece como alimento antes de se oferecer como sacrifício.
          </p>
        </motion.div>

        {/* Bloco 2: A Paixão */}
        <motion.div
          style={{ opacity: paixaoOpacity, y: "-50%", top: "50%" }}
          className="absolute w-full flex flex-col items-center justify-center p-6"
        >
          <span className="text-liturgical-red font-semibold tracking-widest uppercase mb-4">
            O Sacrifício
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-holy-white">
            A Paixão e Morte
          </h2>
          <p className="max-w-2xl text-lg md:text-xl font-sans leading-relaxed text-gray-300">
            O preço do pecado pago voluntariamente no Calvário. <br /> "Ninguém tem maior amor do
            que aquele que dá a vida por seus amigos." (João 15, 13)
          </p>
        </motion.div>

        {/* Bloco 3: A Ressurreição */}
        <motion.div
          style={{ opacity: ressurreicaoOpacity, y: "-50%", top: "50%" }}
          className="absolute w-full flex flex-col items-center justify-center p-6"
        >
          <span className="text-vatican-gold font-semibold tracking-widest uppercase mb-4">
            A Vitória
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-vatican-gold drop-shadow-md">
            A Ressurreição
          </h2>
          <p className="max-w-2xl text-lg md:text-xl font-sans leading-relaxed text-deep-dark">
            O túmulo vazio é o fato histórico fundamental do Cristianismo. A morte foi vencida.{" "}
            <br /> "Eu sou a ressurreição e a vida." (João 11, 25)
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
