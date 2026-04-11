import { BlurFade } from "@/magic-ui/components/BlurFade";
import { TiltedCard } from "@/components/ui/tilted-card";
import { InfiniteScroll } from "@/components/ui/infinite-scroll";
import { Star } from "lucide-react";

/* ── Review data ─────────────────────────────────────────── */
const REVIEWS = [
  {
    name: "Aryan Mehta",
    city: "Mumbai, IN",
    text: "Every dish tells a story. The lamb kofta melted in my mouth — an experience I will never forget.",
    rating: 5,
  },
  {
    name: "Sophie Laurent",
    city: "Paris, FR",
    text: "Zafran redefined what fine dining means to me. The ambiance, the service, the food — all flawless.",
    rating: 5,
  },
  {
    name: "James Okafor",
    city: "Lagos, NG",
    text: "I have dined at restaurants across the world. Zafran belongs in that elite conversation.",
    rating: 5,
  },
  {
    name: "Yuki Tanaka",
    city: "Tokyo, JP",
    text: "The saffron risotto was poetry on a plate. Warm, rich, and utterly unforgettable.",
    rating: 5,
  },
  {
    name: "Fatima Al-Rashid",
    city: "Dubai, UAE",
    text: "Brought my parents for their anniversary. The staff made it magical. We will return.",
    rating: 5,
  },
  {
    name: "David Chen",
    city: "Singapore, SG",
    text: "Best dining decision of my trip to Karachi. The nihari was a masterpiece of tradition.",
    rating: 5,
  },
  {
    name: "Isabella Romano",
    city: "Milan, IT",
    text: "The chef personally came to our table. That kind of warmth is rare. Zafran is special.",
    rating: 5,
  },
  {
    name: "Marcus Webb",
    city: "London, UK",
    text: "From the bread basket to dessert — every bite was intentional and beautiful.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    city: "Delhi, IN",
    text: "Zafran has the soul of a family kitchen and the craft of a world-class restaurant.",
    rating: 5,
  },
  {
    name: "Omar Khalil",
    city: "Beirut, LB",
    text: "The dark chocolate fondant alone is worth the reservation. Extraordinary.",
    rating: 5,
  },
];

/* ── Single Review Card ───────────────────────────────────── */
function ReviewCard({
  name,
  city,
  text,
  rating,
}: (typeof REVIEWS)[0]) {
  return (
    <TiltedCard
      containerClassName="w-80 flex-shrink-0"
      className="w-full h-full"
      tiltAmount={7}
    >
      <div
        className="w-80 flex-shrink-0 rounded-2xl p-6 flex flex-col gap-4 select-none"
        style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.12)",
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Quote icon */}
        <span
          className="text-5xl leading-none font-serif"
          style={{ color: "#D4720A", lineHeight: 1 }}
          aria-hidden="true"
        >
          &ldquo;
        </span>

        {/* Stars */}
        <div className="flex gap-0.5 -mt-2">
          {[...Array(rating)].map((_, i) => (
            <Star
              key={i}
              size={15}
              fill="#D4720A"
              stroke="none"
            />
          ))}
        </div>

        {/* Review text */}
        <p
          className="italic leading-relaxed line-clamp-3"
          style={{ color: "#FDF6EC", fontSize: "14px" }}
        >
          {text}
        </p>

        {/* Divider */}
        <div
          className="w-full"
          style={{ height: "1px", background: "rgba(255,255,255,0.10)" }}
        />

        {/* Guest info */}
        <div className="flex flex-col gap-0.5">
          <p className="font-bold text-white text-sm leading-tight">{name}</p>
          <p className="text-xs" style={{ color: "rgba(253,246,236,0.50)" }}>
            {city}
          </p>
        </div>
      </div>
    </TiltedCard>
  );
}

/* ── Section ─────────────────────────────────────────────── */
export function Testimonials() {
  const row1 = REVIEWS.slice(0, 5);
  const row2 = REVIEWS.slice(5);

  const row1Items = row1.map((r) => <ReviewCard key={r.name} {...r} />);
  const row2Items = row2.map((r) => <ReviewCard key={r.name} {...r} />);

  return (
    <section
      id="testimonials"
      className="relative py-24 overflow-hidden"
      style={{ background: "#1E0F05" }}
    >
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(212,114,10,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Heading */}
        <BlurFade inView>
          <div className="text-center mb-16">
            <h2
              className="font-heading text-4xl md:text-5xl font-bold mb-4"
              style={{ color: "#FDF6EC" }}
            >
              Voices of Our Guests
            </h2>
            <p className="text-lg" style={{ color: "rgba(253,246,236,0.55)" }}>
              What people are saying about Zafran
            </p>
          </div>
        </BlurFade>

        {/* Infinite Scroll Rows */}
        <div className="flex flex-col gap-4">
          {/* Row 1 — left → right */}
          <InfiniteScroll
            items={row1Items}
            direction="left"
            speed="normal"
            pauseOnHover
            gap={16}
          />

          {/* Row 2 — right → left */}
          <InfiniteScroll
            items={row2Items}
            direction="right"
            speed="normal"
            pauseOnHover
            gap={16}
          />
        </div>
      </div>
    </section>
  );
}
