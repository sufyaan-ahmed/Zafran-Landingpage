import { AnimatedGradientText } from "@/magic-ui/components/AnimatedGradientText";
import { WordRotate } from "@/magic-ui/components/WordRotate";
import { ShimmerButton } from "@/magic-ui/components/ShimmerButton";
import { Clock, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="flex flex-col items-start gap-6 relative z-10">
          <AnimatedGradientText className="text-sm shadow-xl bg-white/80 backdrop-blur-md border-saffron/30 py-2 px-5">
            <span className="font-semibold bg-gradient-to-r from-amber-700 to-orange-300 bg-clip-text text-transparent">✨ Est. 2008 &middot; Award Winning</span>
          </AnimatedGradientText>

          <h1 className="font-heading text-5xl md:text-7xl font-bold text-espresso leading-tight">
            A Symphony of <br />
            <span className="text-saffron italic">Exquisite Flavors</span>
          </h1>

          <div className="text-xl md:text-2xl text-espresso/70 font-medium">
            <WordRotate words={["Crafted with Passion", "Rooted in Tradition", "Made for Memories"]} />
          </div>

          <p className="text-espresso/70 max-w-md text-lg mt-2">
            Experience Michelin-star dining where culinary artistry meets warm, inviting ambiance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full">
            <a href="#reservation" className="w-full sm:w-auto">
              <ShimmerButton className="w-full sm:px-8 py-3.5 text-white border-2 font-medium border-espresso text-lg shadow-lg bg-espresso hover:bg-saffron hover:border-saffron transition-all">
                Reserve a Table
              </ShimmerButton>
            </a>
            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-3.5 text-lg font-medium text-espresso border-2 border-espresso/40 rounded-full hover:border-saffron hover:text-saffron hover:bg-saffron/5 transition-all text-center"
            >
              View Menu
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 mt-8 pt-6 border-t border-espresso/10 w-full">
            <div className="flex items-center gap-2 text-espresso/70">
              <Clock className="text-saffron" size={20} />
              <span className="text-sm font-medium whitespace-nowrap">Open Daily 11AM–11PM</span>
            </div>
            <div className="flex items-center gap-2 text-espresso/70">
              <MapPin className="text-saffron" size={20} />
              <span className="text-sm font-medium whitespace-nowrap">Karachi, PK</span>
            </div>
          </div>
        </div>

        {/* Right Collage */}
        <div className="relative h-[600px] w-full hidden lg:block">
          {/* Main big image */}
          <div className="absolute top-0 right-0 w-3/4 h-[80%] rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-cream">
            <img
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800"
              alt="Signature dish"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Bottom left overlap */}
          <div className="absolute bottom-12 left-0 w-2/3 h-[50%] rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-cream">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
              alt="Restaurant interior"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Top small image */}
          <div className="absolute top-12 left-8 w-1/3 h-[30%] rounded-2xl overflow-hidden shadow-xl z-30 border-4 border-cream">
            <img
              src="https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=400"
              alt="Chef plating"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Stat box */}
          <div className="absolute -bottom-4 right-10 z-40 bg-saffron text-cream p-6 rounded-xl shadow-xl">
            <p className="font-heading text-3xl font-bold">15+</p>
            <p className="text-sm font-medium opacity-90">Years of<br/>Excellence</p>
          </div>
        </div>
      </div>
    </section>
  );
}
