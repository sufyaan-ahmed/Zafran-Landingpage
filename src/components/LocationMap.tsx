export function LocationMap() {
  return (
    <section id="contact" className="py-24 bg-parchment/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-widest text-saffron uppercase mb-3">Find Us</h2>
          <p className="font-heading text-4xl font-bold text-espresso">Clifton Block 4, Karachi</p>
        </div>
        
        <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-xl border border-espresso/10">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14483.916843477817!2d67.01804599999999!3d24.829562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33dc0ebfb84a1%3A0x6b4478146747d96c!2sBlock%204%20Clifton%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2sae!4v1714081076043!5m2!1sen!2sae" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
