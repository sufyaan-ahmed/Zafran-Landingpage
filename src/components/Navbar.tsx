import { ShimmerButton } from "@/magic-ui/components/ShimmerButton";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-cream border-b border-espresso/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-heading text-3xl font-bold italic tracking-wider text-espresso">
          Zafran
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {["Menu", "Our Story", "Reservation", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-espresso/80 hover:text-saffron font-medium relative group transition-colors"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-saffron transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <a href="#reservation">
            <ShimmerButton className="px-6 py-2.5 text-white bg-saffron shadow-lg border-saffron text-sm font-semibold rounded-full max-h-12 hover:bg-espresso hover:border-espresso transition-all">
              Book a Table
            </ShimmerButton>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-espresso" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white/80 absolute top-[64px] left-0 w-full bg-cream border-b border-espresso/10 p-6 flex flex-col gap-6 shadow-xl animate-in slide-in-from-top duration-300">
          {["Menu", "Our Story", "Reservation", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-espresso font-medium text-lg hover:text-saffron"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
          <a href="#reservation" onClick={() => setIsOpen(false)}>
            <ShimmerButton className="w-full !py-3">Book a Table</ShimmerButton>
          </a>
        </div>
      )}
    </nav>
  );
}
