import { MagicCard } from "@/magic-ui/components/MagicCard";
import { BlurFade } from "@/magic-ui/components/BlurFade";

const DISHES = [
  {
    name: "Truffle Wagyu Ribeye",
    desc: "A5 grade wagyu, black truffle butter, charred asparagus",
    price: "$125",
    img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Saffron Lobster Risotto",
    desc: "Carnaroli rice, Maine lobster, parmigiano reggiano",
    price: "$85",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Seared Hokkaido Scallops",
    desc: "Cauliflower purée, brown butter, capers, micro greens",
    price: "$48",
    img: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Wood-Fired Octopus",
    desc: "Smoked paprika fingerlings, romesco sauce, chorico",
    price: "$52",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Dark Chocolate Tart",
    desc: "Valrhona chocolate, gold leaf, raspberry coulis",
    price: "$28",
    img: "https://images.unsplash.com/photo-1511911063855-2bf39afa5b2e?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Citrus Panna Cotta",
    desc: "Blood orange, pistachio dust, honeycomb",
    price: "$24",
    img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800"
  }
];

export function MenuPreview() {
  return (
    <section id="menu" className="py-24 bg-parchment/30">
      <div className="max-w-7xl mx-auto px-6">
        <BlurFade yOffset={20} inView>
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-saffron uppercase mb-3">Culinary Art</h2>
            <h3 className="font-heading text-4xl md:text-5xl text-espresso font-bold">Our Signature Dishes</h3>
          </div>
        </BlurFade>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DISHES.map((dish, idx) => (
            <BlurFade key={dish.name} delay={idx * 0.1} inView>
              <MagicCard
                gradientColor="rgba(212,114,10,0.15)"
                className="bg-white dark:bg-white flex flex-col h-full border-none shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="h-64 overflow-hidden rounded-t-xl">
                  <img
                    src={dish.img}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-heading text-2xl font-bold text-espresso">{dish.name}</h4>
                    <span className="text-saffron font-bold text-xl">{dish.price}</span>
                  </div>
                  <p className="text-espresso/70 mt-auto pt-2">{dish.desc}</p>
                </div>
              </MagicCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
