import { motion } from "framer-motion";

const profecias = [
  {
    id: 1,
    titulo: "A Linhagem Real",
    antigo:
      'Suscitar-lhe-ei um descendente... e firmarei o seu trono para sempre." — 2 Samuel 7, 12-13',
    novo: '"Livro da origem de Jesus Cristo, filho de Davi, filho de Abraão." — Mateus 1, 1',
  },
  {
    id: 2,
    titulo: "O Local do Nascimento",
    antigo:
      '"E tu, Belém de Efrata... de ti me sairá aquele que há de reinar em Israel." — Miquéias 5, 2',
    novo: '"Tendo Jesus nascido em Belém da Judeia, em dias do rei Herodes..." — Mateus 2, 1',
  },
  {
    id: 3,
    titulo: "O Nascimento Virginal",
    antigo:
      '"Eis que a virgem conceberá, e dará à luz um filho, e chamará o seu nome Emanuel." — Isaías 7, 14',
    novo: '"Maria, sua mãe... antes de coabitarem, achou-se grávida pelo Espírito Santo." — Mateus 1, 18',
  },
];

export function Contexto() {
  return (
    <section className="relative w-full bg-holy-white text-deep-dark py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-start">
        {/* Lado Esquerdo - Sticky */}
        <div className="w-full md:w-1/3 md:sticky md:top-32 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-liturgical-red font-semibold tracking-widest uppercase text-sm">
              A Fundação
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 mb-4 leading-tight">
              O Cumprimento das Profecias
            </h2>
            <p className="text-gray-600 font-sans leading-relaxed">
              O advento de Cristo não foi um evento isolado, mas a culminação de promessas tecidas
              ao longo de milênios. A história de Israel serviu como o grande prefácio para a
              Encarnação.
            </p>
          </motion.div>
        </div>

        {/* Lado Direito - Scroll Cards */}
        <div className="w-full md:w-2/3 space-y-12 md:space-y-24">
          {profecias.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-150px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6"
            >
              <h3 className="text-2xl font-serif font-bold text-vatican-gold">{item.titulo}</h3>

              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 bg-gray-50 p-6 rounded-xl border-l-4 border-gray-300">
                  <span className="block text-xs uppercase tracking-widest text-gray-500 mb-3">
                    Antigo Testamento
                  </span>
                  <p className="font-serif italic text-gray-700 font-semibold leading-relaxed whitespace-break-spaces">
                    {item.antigo}
                  </p>
                </div>

                {/* Ícone de Conexão (seta) visível apenas no desktop */}
                <div className="hidden md:flex items-center justify-center text-vatican-gold">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </div>

                <div className="flex-1 bg-liturgical-red/5 p-6 rounded-xl border-l-4 border-liturgical-red">
                  <span className="block text-xs uppercase tracking-widest text-liturgical-red mb-3">
                    O Cumprimento
                  </span>
                  <p className="font-serif italic text-deep-dark font-semibold leading-relaxed whitespace-break-spaces">
                    {item.novo}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
