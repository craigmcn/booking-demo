import { Hero } from "./components/Hero";
import { MenuHighlights } from "./components/MenuHighlights";
import { ReservationFlow } from "./components/reservation/ReservationFlow";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Hero />
      <MenuHighlights />
      <section
        id="reserve"
        className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24"
      >
        <h2 className="font-display text-3xl text-ink sm:text-4xl">
          Reserve a table
        </h2>
        <p className="mt-2 text-ink-soft">Four quick steps and you're set.</p>
        <div className="mt-8">
          <ReservationFlow />
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default App;
