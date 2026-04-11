import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MarqueeStrip } from "./components/MarqueeStrip";
import { MenuGallery } from "./components/MenuGallery";
import { ChefStory } from "./components/ChefStory";
import { Testimonials } from "./components/Testimonials";
import { ReservationSection } from "./components/ReservationSection";
import { LocationMap } from "./components/LocationMap";
import { Footer } from "./components/Footer";
import { SmoothCursor } from "./components/ui/SmoothCursor";

function App() {
  return (
    <div className="font-sans antialiased text-espresso bg-cream min-h-screen overflow-x-hidden">
      <div className="overflow-x-hidden">
        <SmoothCursor />
        <Navbar />
        <main className="overflow-x-hidden">
          <Hero />
          <MarqueeStrip />
          <MenuGallery />
          <ChefStory />
          <Testimonials />
          <ReservationSection />
          <LocationMap />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
