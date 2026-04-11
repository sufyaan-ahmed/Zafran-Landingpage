import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagicCard } from "@/magic-ui/components/MagicCard";
import { BlurFade } from "@/magic-ui/components/BlurFade";
import { ShimmerButton } from "@/magic-ui/components/ShimmerButton";
import { cn } from "@/magic-ui/lib/utils";
import BorderGlow from "@/components/ui/BorderGlow";

const CATEGORIES = ["All", "Starters", "Mains", "Desserts", "Drinks"];

const MENU_ITEMS = [
  {
    id: 1,
    name: "Golden Calamari",
    category: "Starters",
    price: "$22",
    desc: "Crispy atlantic squid, lemon aioli, fresh parsley",
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    name: "Classic Burrata",
    category: "Starters",
    price: "$24",
    desc: "Heirloom tomatoes, basil oil, balsamic reduction",
    img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    name: "Herb Crusted Rack",
    category: "Mains",
    price: "$68",
    desc: "Spring lamb, mint pea puree, fondant potatoes",
    img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    name: "Wild Mushroom Gnocchi",
    category: "Mains",
    price: "$38",
    desc: "Hand-rolled potato gnocchi, sage butter, parmesan",
    img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 5,
    name: "Lava Cake",
    category: "Desserts",
    price: "$18",
    desc: "Warm chocolate heart, vanilla bean gelato",
    img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 6,
    name: "Spiced Old Fashioned",
    category: "Drinks",
    price: "$16",
    desc: "House-spiced bourbon, orange peel, angostura",
    img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600"
  }
];

export function MenuGallery() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems = MENU_ITEMS.filter(
    item => activeTab === "All" || item.category === activeTab
  );

  return (
    <section className="py-24 bg-[#FDF6EC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <BlurFade delay={0.1} inView>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-espresso mb-8">
              Explore Our Menu
            </h2>
          </BlurFade>

          {/* Animated Tabs */}
          <div className="flex overflow-x-auto no-scrollbar md:flex-wrap justify-start md:justify-center gap-2 md:gap-8 border-b border-espresso/10 pb-4 px-2">
            {CATEGORIES.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative px-4 py-2 text-base md:text-lg font-medium transition-colors duration-300 cursor-pointer whitespace-nowrap",
                  activeTab === tab ? "text-saffron" : "text-espresso/60 hover:text-espresso"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-saffron"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid cursor-pointer grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[600px]">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <BlurFade delay={idx * 0.05} inView>
                  <BorderGlow
                    colors={["#D4720A", "#1E0F05", "#EDE0CC"]}
                    glowColor="31 92% 43%"
                    backgroundColor="#FDF6EC"
                    borderRadius={16}
                    glowRadius={50}
                    glowIntensity={0.8}
                    className="h-full"
                  >
                   <MagicCard
                    gradientColor="rgba(212,114,10,0.1)"
                    className="group flex flex-col h-full bg-cream border-none shadow-sm overflow-hidden"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 bg-saffron text-white px-3 py-1 rounded-full font-bold shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        {item.price}
                      </div>
                    </div>
                    
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="font-heading text-2xl font-bold text-espresso mb-2">
                        {item.name}
                      </h3>
                      <p className="text-espresso/70 text-sm leading-relaxed mb-4">
                        {item.desc}
                      </p>
                      
                      <div className="mt-auto pt-4 border-t border-espresso/5 flex items-center justify-between">
                         <span className="text-xs font-bold uppercase tracking-widest text-saffron opacity-0 group-hover:opacity-100 transition-opacity">
                           {item.category}
                         </span>
                      </div>
                    </div>
                  </MagicCard>
                  </BorderGlow>
                </BlurFade>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 flex justify-center">
           <BlurFade delay={0.3} inView>
            <ShimmerButton className="!px-10 !py-4 text-lg">
              View Full Menu
            </ShimmerButton>
           </BlurFade>
        </div>
      </div>
    </section>
  );
}
