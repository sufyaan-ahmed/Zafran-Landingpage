const Facebook = ({ size = 24 }: { size?: number | string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const Instagram = ({ size = 24 }: { size?: number | string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const Twitter = ({ size = 24 }: { size?: number | string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

export function Footer() {
  return (
    <footer className="bg-espresso text-cream/70 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <a href="#" className="font-heading text-3xl font-bold italic tracking-wider text-cream">
          Zafran
        </a>
        
        <div className="flex gap-8 text-sm font-medium">
          <a href="#menu" className="hover:text-saffron transition-colors">Menu</a>
          <a href="#our-story" className="hover:text-saffron transition-colors">Our Story</a>
          <a href="#reservation" className="hover:text-saffron transition-colors">Reservation</a>
          <a href="#contact" className="hover:text-saffron transition-colors">Privacy Policy</a>
        </div>
        
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors">
            <Instagram size={18} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors">
            <Facebook size={18} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors">
            <Twitter size={18} />
          </a>
        </div>
      </div>
      
      <div className="text-center text-sm mt-12 pt-8 border-t border-white/5">
        © 2025 Zafran Restaurant, All Rights Reserved.<br/>
        Developed by <i>Sufyan Ahmed</i>
      </div>
    </footer>
  );
}
