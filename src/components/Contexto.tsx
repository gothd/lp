import { motion } from "framer-motion";

const marcoSonoros = [
  {
    id: 1,
    ano: "1979",
    banda: "Bauhaus",
    obra: "Bela Lugosi's Dead",
    desc: "Considerado o marco zero do rock gótico. Nove minutos de dub denso, guitarras arranhadas, ecos fantasmagóricos e a performance teatral de Peter Murphy. O punk desacelerava e olhava para as sombras.",
  },
  {
    id: 2,
    ano: "1981",
    banda: "Siouxsie and the Banshees",
    obra: "Juju",
    desc: "A consolidação da guitarra carregada de flanger e da bateria tribal. Siouxsie Sioux definiu não apenas uma nova fronteira sonora, mas estabeleceu a estética visual de maquiagem pesada e cabelos desfiados que moldaria a subcultura.",
  },
  {
    id: 3,
    ano: "1982",
    banda: "The Cure",
    obra: "Pornography",
    desc: "O ápice da melancolia e do desespero existencial. Robert Smith entrega uma obra-prima claustrofóbica, afogada em sintetizadores fúnebres e baixos hipnóticos, capturando a essência da introspecção gótica.",
  },
  {
    id: 4,
    ano: "1985",
    banda: "The Sisters of Mercy",
    obra: "First and Last and Always",
    desc: "O rock gótico encontra as pistas de dança. A introdução da bateria eletrônica (apelidada de Doktor Avalanche) guiando linhas de baixo implacáveis e os vocais barítonos de Andrew Eldritch. O som clássico estava cimentado.",
  },
];

export function Contexto() {
  return (
    <section className="relative w-full bg-void-black text-moonlight py-24 md:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-start">
        {/* Lado Esquerdo - Sticky */}
        <div className="w-full md:w-1/3 md:sticky md:top-32 space-y-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gray-500 font-sans tracking-[0.2em] uppercase text-xs md:text-sm block mb-4 border-l border-velvet-crimson pl-3">
              A Evolução Sonora
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mt-2 mb-6 leading-none tracking-tight">
              Do Post-Punk <br /> às Sombras
            </h2>
            <p className="text-gray-400 font-sans leading-relaxed text-balance">
              O movimento não nasceu de um manifesto, mas de uma atmosfera. Enquanto o punk queimava
              rápido com sua agressão política, uma nova vanguarda britânica decidiu desacelerar o
              ritmo, aumentar o chorus nas guitarras e explorar o macabro, a literatura romântica e
              a morbidez da condição humana.
            </p>
          </motion.div>
        </div>

        {/* Lado Direito - Scroll Cards */}
        <div className="w-full md:w-2/3 space-y-12 md:space-y-24">
          {marcoSonoros.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-150px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="bg-concrete/30 backdrop-blur-md p-8 md:p-12 rounded-none md:rounded-xl border border-white/5 flex flex-col gap-6 relative group hover:border-white/10 transition-colors"
            >
              {/* Detalhe de Design Brutalista */}
              <div className="absolute top-0 left-0 w-2 h-full bg-linear-to-b from-velvet-crimson to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>

              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-5xl font-serif font-bold text-white/10 group-hover:text-white/20 transition-colors">
                  {item.ano}
                </span>
                <h3 className="text-3xl font-serif font-bold text-moonlight">{item.banda}</h3>
              </div>

              <div className="bg-void-black/50 p-6 border border-white/5 border-l-4 border-l-gray-600 group-hover:border-l-velvet-crimson transition-colors">
                <span className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-sans">
                  Obra Fundamental
                </span>
                <p className="font-serif italic text-xl text-gray-300 mb-4">"{item.obra}"</p>
                <p className="font-sans text-gray-400 leading-relaxed text-sm md:text-base">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
