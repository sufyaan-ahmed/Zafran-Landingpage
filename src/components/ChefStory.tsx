import { BlurFade } from "@/magic-ui/components/BlurFade";
import { NumberTicker } from "@/magic-ui/components/NumberTicker";
import { ShineBorder } from "@/magic-ui/components/ShineBorder";
import { Quote } from "lucide-react";

export function ChefStory() {
  return (
    <section id="our-story" className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Image with ShineBorder */}
        <BlurFade inView>
          <div className="relative">
            <ShineBorder borderRadius={16} borderWidth={2} color={["#D4720A", "#EDE0CC", "#1E0F05"]}>
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800"
                alt="Head Chef"
                className="w-full h-[350px] md:h-[500px] object-cover rounded-xl"
              />
            </ShineBorder>
            
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl max-w-xs border border-espresso/5 hidden md:block">
              <Quote className="text-saffron mb-2" size={28} />
              <p className="font-heading italic text-espresso text-lg leading-relaxed">
                "Cooking is not about strict rules. It is about soul, memory, and the courage to blend traditions."
              </p>
            </div>
          </div>
        </BlurFade>

        {/* Right Content */}
        <BlurFade delay={0.2} inView>
          <div className="flex flex-col items-center lg:items-start gap-6 text-center lg:text-left">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-saffron" />
              <span className="text-sm font-bold tracking-widest text-saffron uppercase">Our Story</span>
              <div className="h-[1px] w-12 bg-saffron lg:hidden" />
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold text-espresso leading-tight">
              A Legacy of Taste, Rooted in Passion
            </h2>

            <div className="text-espresso/80 text-lg space-y-4">
              <p>
                Founded in 2008 by visionary Chef Marco Zafran, our restaurant began as an intimate 12-seat room dedicated to exploring the boundaries of modern gastronomy while honoring ancestral cooking techniques.
              </p>
              <p>
                Today, Zafran stands as a culinary landmark. Our philosophy is simple: source the finest ingredients globally, treat them with absolute respect, and serve them in an environment that feels like home, yet feels extraordinary.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-8 pt-8 border-t border-espresso/10">
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                <span className="font-heading text-4xl font-bold text-espresso flex items-center">
                  <NumberTicker value={15} />+
                </span>
                <span className="text-sm text-espresso/60 font-medium uppercase tracking-wider">Years Active</span>
              </div>
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                <span className="font-heading text-4xl font-bold text-espresso flex items-center">
                  <NumberTicker value={50} />k+
                </span>
                <span className="text-sm text-espresso/60 font-medium uppercase tracking-wider">Happy Guests</span>
              </div>
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                <span className="font-heading text-4xl font-bold text-espresso">
                  <NumberTicker value={3} />
                </span>
                <span className="text-sm text-espresso/60 font-medium uppercase tracking-wider">Michelin Stars</span>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
