import { Contexto } from "./components/Contexto";
import { Estigmatizacao } from "./components/Estigmatizacao";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Legado } from "./components/Legado";
import { Subgeneros } from "./components/Subgeneros";

function App() {
  return (
    <main className="w-full bg-holy-white antialiased selection:bg-liturgical-red selection:text-holy-white">
      <Hero />
      <Contexto />
      <Subgeneros />
      <Estigmatizacao />
      <Legado />
      <Footer />
    </main>
  );
}

export default App;
