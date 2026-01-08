

import Navbar from "./components/navbar";
import Hero from "./components/hero";
import CrossingArrows from "./components/crossing-arrows";


export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pt-4">
        <Navbar />
        <Hero />
      </div>
      <CrossingArrows />
      
    </main>
  );
}
