import { BorderBeam } from "@/magic-ui/components/BorderBeam";
import { DotPattern } from "@/magic-ui/components/DotPattern";
import { ShimmerButton } from "@/magic-ui/components/ShimmerButton";
import { Phone, Mail, MapPin } from "lucide-react";

export function ReservationSection() {
  return (
    <section id="reservation" className="relative py-24 bg-espresso text-cream overflow-hidden">
      <DotPattern width={24} height={24} cx={2} cy={2} cr={2} className="opacity-30" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Column */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-saffron" />
            <span className="text-sm font-bold tracking-widest text-saffron uppercase">Reservations</span>
            <div className="h-[1px] w-12 bg-saffron md:hidden" />
          </div>
          
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Book Your Table
          </h2>
          
          <p className="text-cream/70 text-lg mb-10 max-w-md">
            Join us for an unforgettable dining experience. We recommend booking at least two weeks in advance.
          </p>
          
          <div className="flex flex-col gap-6 mb-10 items-center md:items-start">
            <div className="flex items-center gap-4 text-cream/90">
              <div className="w-12 h-12 bg-saffron/20 rounded-full flex items-center justify-center text-saffron">
                <Phone size={20} />
              </div>
              <span className="text-lg">+92 (0) 21 1234 5678</span>
            </div>
            <div className="flex items-center gap-4 text-cream/90">
              <div className="w-12 h-12 bg-saffron/20 rounded-full flex items-center justify-center text-saffron">
                <Mail size={20} />
              </div>
              <span className="text-lg">reservations@zafran.com</span>
            </div>
            <div className="flex items-center gap-4 text-cream/90">
              <div className="w-12 h-12 bg-saffron/20 rounded-full flex items-center justify-center text-saffron">
                <MapPin size={20} />
              </div>
              <span className="text-lg">Clifton Block 4, Karachi, Pakistan</span>
            </div>
          </div>
          
          <div className="p-6 rounded-xl border border-cream/10 bg-white/5 inline-block">
            <h4 className="font-heading text-xl font-bold mb-2">Opening Hours</h4>
            <p className="text-cream/70">Mon - Sun: 11:00 AM - 11:00 PM</p>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="relative">
          <div className="relative w-full rounded-2xl bg-white p-8 md:p-10 shadow-2xl overflow-hidden flex flex-col items-center justify-center text-espresso">
            <BorderBeam size={150} duration={8} delay={0} colorFrom="#1E0F05" colorTo="#D4720A" />
            
            <form className="w-full relative z-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold tracking-wide text-espresso mb-2">NAME</label>
                  <input type="text" className="w-full border-b-2 border-espresso/20 p-2 focus:outline-none focus:border-saffron bg-transparent transition-colors" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-bold tracking-wide text-espresso mb-2">PHONE</label>
                  <input type="tel" className="w-full border-b-2 border-espresso/20 p-2 focus:outline-none focus:border-saffron bg-transparent transition-colors" placeholder="Phone number" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold tracking-wide text-espresso mb-2">DATE</label>
                  <input type="date" className="w-full border-b-2 border-espresso/20 p-2 focus:outline-none focus:border-saffron bg-transparent transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold tracking-wide text-espresso mb-2">TIME</label>
                  <input type="time" className="w-full border-b-2 border-espresso/20 p-2 focus:outline-none focus:border-saffron bg-transparent transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold tracking-wide text-espresso mb-2">PARTY SIZE</label>
                <select className="w-full border-b-2 border-espresso/20 p-2 focus:outline-none focus:border-saffron bg-transparent transition-colors cursor-pointer">
                  <option>1 Person</option>
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5+ People</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold tracking-wide text-espresso mb-2">SPECIAL REQUESTS</label>
                <textarea rows={3} className="w-full border-b-2 border-espresso/20 p-2 focus:outline-none focus:border-saffron bg-transparent transition-colors resize-none" placeholder="Dietary requirements or occasions"></textarea>
              </div>

              <ShimmerButton className="w-full mt-4 !py-4 shadow-xl">
                Confirm Reservation
              </ShimmerButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
