import CurvedLoop from "@/components/ui/CurvedLoop";

const CATEGORIES = [
  "Starters", "Mains", "Desserts", "Wine", "Cocktails", "Seasonal Specials", "Tasting Menu", "Private Dining"
];

export function MarqueeStrip() {
  const marqueeText = CATEGORIES.join(" ✦ ") + " ✦ ";

  return (
    <div className="w-full bg-espresso text-cream py-1 md:py-24 flex items-center shadow-inner relative z-20 border-y border-white/5 overflow-hidden min-h-[200px] md:min-h-[260px]">
      <CurvedLoop
        marqueeText={marqueeText}
        speed={1}
        curveAmount={80}
        direction="left"
        className="text-5xl md:text-8xl font-heading text-saffron/90 uppercase tracking-[0.2em]"
      />
    </div>
  );
}
