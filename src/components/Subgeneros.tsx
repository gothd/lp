import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const subgeneros = [
  {
    id: 1,
    codigo: "[ UK - 1979 ]",
    titulo: "Trad Goth",
    desc: "A fundação. O som clássico herdado do post-punk britânico com foco no baixo proeminente, guitarras com chorus e vocais teatrais. A estética visual imortalizada pelos frequentadores da The Batcave.",
    artista: "Ex: Bauhaus, Siouxsie and the Banshees",
  },
  {
    id: 2,
    codigo: "[ US - 1980 ]",
    titulo: "Deathrock",
    desc: "A resposta da Costa Oeste americana. Mais rápido, sujo e teatral. Mistura a agressividade do punk californiano com temáticas de filmes de terror B, zumbis e uma atmosfera caótica e fúnebre.",
    artista: "Ex: Christian Death, 45 Grave",
  },
  {
    id: 3,
    codigo: "[ EU - 1985 ]",
    titulo: "Darkwave",
    desc: "Os sintetizadores assumem o controle. O som se torna mais frio, melancólico e dançante, substituindo bateristas humanos por drum machines implacáveis e criando uma atmosfera gélida e sintética.",
    artista: "Ex: Clan of Xymox, Switchblade Symphony",
  },
  {
    id: 4,
    codigo: "[ UK - 1983 ]",
    titulo: "Ethereal Wave",
    desc: "Uma ramificação celestial e sombria. Focada em paisagens sonoras atmosféricas (soundscapes), guitarras repletas de delay e vocais femininos operísticos ou sussurrados, quase fantasmagóricos.",
    artista: "Ex: Cocteau Twins, Dead Can Dance",
  },
  {
    id: 5,
    codigo: "[ FR - 1977 ]",
    titulo: "Coldwave",
    desc: "Nascido na França e espalhado pela Europa. Minimalista, desolador e focado no isolamento emocional. Uso pesado de sintetizadores analógicos crus e vocais robóticos ou desesperançosos.",
    artista: "Ex: Asylum Party, Lebanon Hanover",
  },
];

export function Subgeneros() {
  const targetRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-concrete">
      <div className="sticky top-0 flex flex-col justify-center h-screen overflow-hidden border-t border-white/5">
        {/* Título Fixo */}
        <div className="px-6 md:px-24 mb-10 md:mb-16 z-10 shrink-0">
          <span className="text-gray-500 font-sans tracking-[0.3em] uppercase text-xs border-l border-velvet-crimson pl-3">
            As Ramificações
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-moonlight mt-4">
            A Árvore das <br /> Sombras
          </h2>
        </div>

        {/* Trilha Horizontal */}
        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-24 shrink-0">
          {subgeneros.map((item) => (
            <div
              key={item.id}
              className="w-[85vw] md:w-112.5 h-120 bg-void-black border border-white/10 p-10 flex flex-col justify-between shrink-0 relative overflow-hidden group hover:border-gray-500 transition-colors duration-500"
            >
              {/* Textura brutalista sutil no fundo */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-white/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

              <div className="relative z-10 flex flex-col h-full">
                <span className="text-velvet-crimson font-mono text-xs tracking-widest uppercase mb-6 block">
                  {item.codigo}
                </span>

                <h3 className="text-4xl font-serif font-bold text-moonlight mb-6">{item.titulo}</h3>

                <p className="text-gray-400 font-sans leading-relaxed text-base grow">
                  {item.desc}
                </p>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-sans">
                    Sonoridade Referência
                  </span>
                  <span className="text-gray-300 font-serif italic text-lg">{item.artista}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Barra de Progresso do Scroll no rodapé com estilo Zine/Brutalista */}
        <div className="absolute bottom-10 left-6 md:left-24 right-6 md:right-24 h-px bg-white/10">
          <motion.div
            className="h-full bg-velvet-crimson origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </section>
  );
}
