import { Contexto } from "./components/Contexto";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Legado } from "./components/Legado";
import { MisterioPascal } from "./components/MisterioPascal";
import { VidaPublica } from "./components/VidaPublica";

function App() {
  return (
    <main className="w-full bg-holy-white antialiased selection:bg-liturgical-red selection:text-holy-white">
      <Hero />
      <Contexto />
      <VidaPublica />
      <MisterioPascal />
      <Legado />
      <Footer />
    </main>
  );
}

export default App;
