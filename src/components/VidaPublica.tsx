import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const misterios = [
  {
    id: 1,
    fase: "30 Anos",
    titulo: "A Vida Oculta",
    desc: "Em Nazaré, sob a tutela de Maria e José, o Deus encarnado santifica a vida cotidiana comum, o trabalho manual e o silêncio antes de sua manifestação.",
    icone: "⚒️",
  },
  {
    id: 2,
    fase: "O Princípio",
    titulo: "O Batismo",
    desc: "No Rio Jordão, a Santíssima Trindade se manifesta publicamente: O Pai fala, o Filho é batizado por João e o Espírito Santo desce em forma de pomba.",
    icone: "💧",
  },
  {
    id: 3,
    fase: "3 Anos",
    titulo: "O Ministério",
    desc: "Percorrendo a Galileia e a Judeia, Jesus prega o Reino de Deus, perdoa pecados e realiza milagres, provando seu domínio sobre a natureza, a doença e a morte.",
    icone: "✨",
  },
  {
    id: 4,
    fase: "A Revelação",
    titulo: "A Transfiguração",
    desc: "No Monte Tabor, Sua face brilha como o sol diante de Pedro, Tiago e João. A glória divina, até então oculta na carne, é revelada por um breve instante.",
    icone: "⛰️",
  },
  {
    id: 5,
    fase: "A Estrutura",
    titulo: "A Fundação",
    desc: "A escolha dos Doze Apóstolos. Ele institui a hierarquia da Sua Igreja, entregando a Pedro as 'Chaves do Reino', a fundação inabalável que perdura até hoje.",
    icone: "🗝️",
  },
];

export function VidaPublica() {
  // Referência para o container que terá a altura extra para permitir o scroll longo
  const targetRef = useRef<HTMLDivElement | null>(null);

  // Hook do Framer Motion para capturar o progresso do scroll vertical neste container
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Transforma o scroll vertical (0 a 1) em um movimento horizontal (0% a -75%)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    // O h-[300vh] cria a pista de rolagem. A tela fica "presa" por 3 alturas de tela.
    <section ref={targetRef} className="relative h-[300vh] bg-deep-dark">
      {/* Container Sticky: Fica fixo na tela enquanto o scroll acontece no h-[300vh] */}
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* Título Fixo no topo da tela */}
        <div className="absolute top-16 md:top-24 left-6 md:left-24 z-10">
          <span className="text-vatican-gold font-semibold tracking-widest uppercase text-sm">
            O Caminho, a Verdade e a Vida
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-holy-white mt-2">
            Vida Oculta e Ministério
          </h2>
        </div>

        {/* Trilha que se move horizontalmente */}
        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-24 mt-20">
          {misterios.map((mist) => (
            <div
              key={mist.id}
              className="w-[85vw] md:w-112.5 h-112.5 bg-white/5 backdrop-blur-xl border border-white/10 p-10 flex flex-col justify-between shrink-0 rounded-3xl shadow-2xl relative overflow-hidden group"
            >
              {/* Efeito de Hover no Card */}
              <div className="absolute inset-0 bg-linear-to-br from-liturgical-red/0 to-liturgical-red/0 group-hover:from-liturgical-red/10 group-hover:to-transparent transition-colors duration-500"></div>

              <div className="relative z-10">
                <span className="text-white/40 font-mono text-sm tracking-widest uppercase mb-6 block">
                  {mist.fase}
                </span>
                <h3 className="text-3xl font-serif font-bold text-vatican-gold mb-6">
                  {mist.titulo}
                </h3>
                <p className="text-gray-300 font-sans leading-relaxed whitespace-pre-line text-lg">
                  {mist.desc}
                </p>
              </div>

              <div className="relative z-10 text-4xl opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
                {mist.icone}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Barra de Progresso do Scroll no rodapé */}
        <div className="absolute bottom-10 left-6 md:left-24 right-6 md:right-24 h-0.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-vatican-gold origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </section>
  );
}
