import { useEffect, useState } from "react";
import { Menu, X, MapPin, Phone, Mail, Instagram, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SiWhatsapp } from "react-icons/si";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent ${
          isScrolled ? "bg-background/95 backdrop-blur-sm border-border py-4" : "bg-transparent py-8"
        }`}
      >
        <div className="container mx-auto px-8 md:px-16 flex justify-between items-center">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`text-xl md:text-2xl font-serif tracking-[0.2em] transition-colors duration-500 ${isScrolled ? "text-foreground" : "text-background"}`}
          >
            KOCHIKAR
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12">
            {["About", "Menu", "Order", "Gallery", "Reviews", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`text-xs uppercase tracking-[0.15em] transition-colors duration-300 hover:text-primary ${isScrolled ? "text-foreground" : "text-background/90"}`}
              >
                {item}
              </button>
            ))}
            <a
              href="https://instagram.com/kochikar"
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors duration-300 hover:text-primary ${isScrolled ? "text-foreground" : "text-background/90"}`}
            >
              <Instagram size={16} strokeWidth={1.5} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden transition-colors duration-500 ${isScrolled ? "text-foreground" : "text-background"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background border-t border-border py-8 px-8 flex flex-col space-y-6">
            {["About", "Menu", "Order", "Gallery", "Reviews", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-left text-sm uppercase tracking-[0.15em] text-foreground/80 hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Floating Buttons */}
      <a
        href="https://wa.me/48123456789"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 left-8 z-40 bg-[#25D366] text-white p-3 rounded-full shadow-sm hover:scale-105 transition-transform"
      >
        <SiWhatsapp size={20} />
      </a>

      {isScrolled && (
        <button
          onClick={() => scrollTo("order")}
          className="fixed bottom-8 right-8 z-40 bg-transparent text-primary border border-primary/30 backdrop-blur-md px-6 py-3 rounded-full text-xs uppercase tracking-widest hover:bg-primary/5 transition-colors"
        >
          Order Now
        </button>
      )}

      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center overflow-hidden bg-foreground"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero.png"
            alt="Kochikar Restaurant Interior"
            className="w-full h-full object-cover object-center animate-in fade-in duration-1000 opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAF8] via-transparent to-transparent opacity-15" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center pt-24">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-background font-light tracking-[0.05em] mb-8 animate-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both drop-shadow-sm">
            KOCHIKAR
          </h1>
          <p className="text-xl md:text-2xl font-serif italic text-background/90 font-light tracking-wide mb-16 animate-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
            The Refined Taste of Two Worlds
          </p>
          <div className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-8 animate-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-both">
            <button
              onClick={() => scrollTo("menu")}
              className="text-xs uppercase tracking-[0.2em] text-background border border-background/30 px-10 py-4 hover:bg-background/5 transition-colors"
            >
              View Menu
            </button>
            <button
              onClick={() => scrollTo("order")}
              className="text-xs uppercase tracking-[0.2em] text-primary border border-primary/50 px-10 py-4 hover:bg-primary/5 transition-colors bg-background/5 backdrop-blur-sm"
            >
              Order Online
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 md:py-48 px-8 md:px-16 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-24">
            <div className="flex-1 space-y-12">
              <h2 className="text-5xl md:text-6xl font-serif text-foreground font-light leading-tight tracking-wide">
                A Tale of Two Coasts.
              </h2>
              <div className="space-y-8 max-w-md">
                <p className="text-lg text-secondary leading-loose font-light">
                  Born at the crossroads of two great culinary traditions — the spice-rich backwaters of Kerala and the fragrant hearths of the Arabian Peninsula — Kochikar brings together the finest of both worlds.
                </p>
                <p className="text-lg text-secondary leading-loose font-light">
                  Every dish is a conversation between traditions, crafted with care in the heart of Poland. Welcome to a table where East meets East.
                </p>
              </div>
            </div>
            <div className="flex-1 w-full md:w-1/2">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="/images/about.png"
                  alt="Kochikar Ambience"
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Menu Section */}
      <section className="py-32 md:py-48 px-8 md:px-16 bg-card">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground font-light mb-8 tracking-wide">Signature Curations</h2>
            <div className="h-[1px] w-12 bg-primary/40 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
            {[
              {
                name: "Kochi Special Erachi Chore",
                desc: "Slow-cooked lamb rice, Kerala spices, golden saffron broth, crispy shallots",
                img: "/images/erachi-chore.png"
              },
              {
                name: "Alfahm Chicken",
                desc: "Whole charcoal-grilled chicken, Arabian marinade, garlic sauce, flatbread",
                img: "/images/alfahm.png"
              },
              {
                name: "Kerala Porotta & Beef Fry",
                desc: "Flaky layered bread, tender spiced beef, coconut-fried shallots",
                img: "/images/porotta-beef.png"
              },
              {
                name: "Kannur Cocktail",
                desc: "Fresh coconut water, rose syrup, lime, mint, lychee — a signature non-alcoholic drink",
                img: "/images/kannur-cocktail.png"
              },
              {
                name: "Coconut Pale Shake",
                desc: "House-made coconut milk, palm jaggery, cardamom ice cream, chilled",
                img: "/images/pale-shake.png"
              }
            ].map((dish, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden mb-8">
                  <img 
                    src={dish.img} 
                    alt={dish.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" 
                  />
                </div>
                <div className="space-y-4 px-2">
                  <h3 className="text-2xl font-serif text-foreground font-light tracking-wide">{dish.name}</h3>
                  <p className="text-secondary text-base leading-relaxed font-light">{dish.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Menu Section */}
      <section id="menu" className="py-32 md:py-48 px-8 md:px-16 bg-background">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground font-light mb-8 tracking-wide">The Menu</h2>
            <div className="h-[1px] w-12 bg-primary/40 mx-auto"></div>
          </div>

          <Tabs defaultValue="starters" className="w-full">
            <TabsList className="w-full flex flex-wrap justify-center gap-8 mb-24 h-auto bg-transparent border-none p-0">
              {["Starters", "Main Course", "Breads", "Curries", "Drinks"].map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat.toLowerCase()}
                  className="text-sm uppercase tracking-[0.15em] text-secondary data-[state=active]:text-foreground bg-transparent data-[state=active]:bg-transparent border-b border-transparent data-[state=active]:border-primary rounded-none px-0 py-2 data-[state=active]:shadow-none transition-colors"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>

            {[
              {
                value: "starters",
                items: [
                  { name: "Samosa", price: "12" },
                  { name: "Hummus & Pita", price: "18" },
                  { name: "Mutton Cutlet", price: "22" },
                  { name: "Mezze Platter", price: "35" },
                  { name: "Kochikar Soup", price: "15" },
                ]
              },
              {
                value: "main course",
                items: [
                  { name: "Kochi Special Erachi Chore", price: "65" },
                  { name: "Alfahm Chicken Full", price: "75" },
                  { name: "Alfahm Chicken Half", price: "45" },
                  { name: "Mandi Lamb", price: "85" },
                  { name: "Kerala Fish Curry", price: "55" },
                  { name: "Chicken Biryani", price: "42" },
                  { name: "Mutton Biryani", price: "55" },
                ]
              },
              {
                value: "breads",
                items: [
                  { name: "Kerala Porotta", price: "8" },
                  { name: "Arabic Khubz", price: "6" },
                  { name: "Naan", price: "7" },
                  { name: "Peshwari Naan", price: "9" },
                ]
              },
              {
                value: "curries",
                items: [
                  { name: "Beef Curry", price: "38" },
                  { name: "Chicken Masala", price: "32" },
                  { name: "Paneer Tikka Masala", price: "30" },
                  { name: "Dal Tadka", price: "22" },
                  { name: "Kerala Egg Roast", price: "25" },
                ]
              },
              {
                value: "drinks",
                items: [
                  { name: "Coconut Pale Shake", price: "18" },
                  { name: "Kannur Cocktail", price: "16" },
                  { name: "Mango Lassi", price: "14" },
                  { name: "Masala Chai", price: "8" },
                  { name: "Fresh Juice", price: "12" },
                ]
              }
            ].map((category) => (
              <TabsContent key={category.value} value={category.value} className="mt-0 animate-in fade-in duration-700">
                <div className="space-y-8">
                  {category.items.map((item, idx) => (
                    <div key={idx} className="flex items-baseline justify-between group">
                      <span className="text-xl font-serif text-foreground font-light">{item.name}</span>
                      <div className="flex-1 border-b border-border border-dotted mx-6 opacity-30"></div>
                      <span className="text-lg font-serif text-secondary font-light">{item.price} <span className="text-sm">zł</span></span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Online Ordering Section */}
      <section id="order" className="py-32 md:py-48 px-8 md:px-16 bg-card flex flex-col items-center">
        <div className="inline-flex items-center space-x-3 border border-border px-6 py-2 mb-12 rounded-full">
          <Clock size={14} className="text-primary" strokeWidth={1.5} />
          <span className="text-xs uppercase tracking-[0.15em] text-secondary">30-45 min delivery</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif text-foreground font-light mb-16 tracking-wide text-center">Enjoy at Home</h2>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-8">
          <a href="https://bolt.eu/food" target="_blank" rel="noopener noreferrer">
            <button className="text-xs uppercase tracking-[0.2em] text-foreground border border-border px-12 py-5 hover:border-primary/50 hover:text-primary transition-colors min-w-[240px]">
              Bolt Food
            </button>
          </a>
          <a href="https://www.ubereats.com" target="_blank" rel="noopener noreferrer">
            <button className="text-xs uppercase tracking-[0.2em] text-foreground border border-border px-12 py-5 hover:border-primary/50 hover:text-primary transition-colors min-w-[240px]">
              Uber Eats
            </button>
          </a>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 md:py-48 bg-background">
        <div className="container mx-auto px-8 md:px-16 mb-24 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground font-light mb-8 tracking-wide">Atmosphere</h2>
          <div className="h-[1px] w-12 bg-primary/40 mx-auto"></div>
        </div>
        
        {/* Unequal Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-2">
          <div className="col-span-2 row-span-2 aspect-square md:aspect-auto overflow-hidden group relative">
             <img src="/images/gallery-1.png" alt="Gallery" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
          </div>
          <div className="col-span-1 row-span-1 aspect-square overflow-hidden group relative">
             <img src="/images/gallery-2.png" alt="Gallery" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
          </div>
          <div className="col-span-1 row-span-1 aspect-square overflow-hidden group relative">
             <img src="/images/gallery-3.png" alt="Gallery" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
          </div>
          <div className="col-span-1 row-span-1 aspect-square overflow-hidden group relative">
             <img src="/images/gallery-4.png" alt="Gallery" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
          </div>
          <div className="col-span-1 row-span-1 aspect-square overflow-hidden group relative">
             <img src="/images/gallery-5.png" alt="Gallery" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 md:py-48 px-8 md:px-16 bg-card">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground font-light mb-8 tracking-wide">Guest Words</h2>
            <div className="h-[1px] w-12 bg-primary/40 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16">
            {[
              { name: "Karolina W.", text: "The best fusion food I have ever had in Poland. The Erachi Chore was incredibly fragrant and the service was impeccable." },
              { name: "Ahmed M.", text: "Alfahm chicken reminds me of home. Perfectly grilled, perfectly seasoned. A hidden gem in this city." },
              { name: "Monika J.", text: "The ambience is stunning — like being transported to another world. The Coconut Pale Shake is divine." },
              { name: "Rafal K.", text: "Went for a work dinner and everyone was speechless. The Mezze Platter and Mandi Lamb were outstanding." }
            ].map((review, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <p className="text-xl md:text-2xl font-serif text-secondary italic mb-8 font-light leading-relaxed">"{review.text}"</p>
                <p className="text-sm uppercase tracking-[0.15em] text-foreground">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 md:py-48 px-8 md:px-16 bg-background border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div className="space-y-16">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif text-foreground font-light mb-8 tracking-wide">Visit Us</h2>
                <div className="h-[1px] w-12 bg-primary/40"></div>
              </div>
              
              <div className="space-y-12">
                <div className="flex flex-col space-y-2">
                  <p className="text-xs uppercase tracking-[0.15em] text-secondary mb-2">Location</p>
                  <p className="text-xl font-serif text-foreground font-light">ul. Nowy Świat 12</p>
                  <p className="text-xl font-serif text-foreground font-light">00-400 Warsaw, Poland</p>
                </div>
                
                <div className="flex flex-col space-y-2">
                  <p className="text-xs uppercase tracking-[0.15em] text-secondary mb-2">Hours</p>
                  <p className="text-xl font-serif text-foreground font-light">Monday — Sunday</p>
                  <p className="text-xl font-serif text-foreground font-light">12:00 – 22:00</p>
                </div>

                <div className="flex flex-col space-y-2">
                  <p className="text-xs uppercase tracking-[0.15em] text-secondary mb-2">Contact</p>
                  <p className="text-xl font-serif text-foreground font-light">+48 123 456 789</p>
                  <p className="text-xl font-serif text-foreground font-light">info@kochikar.pl</p>
                </div>
              </div>
            </div>

            <div className="h-[500px] lg:h-auto overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d156388.35458578238!2d20.921787093750003!3d52.22967965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc669a869f01%3A0x72f0be2a488aca76!2sWarsaw%2C%20Poland!5e0!3m2!1sen!2spl!4v1699000000000!5m2!1sen!2spl" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[80%] hover:grayscale-0 transition-all duration-700"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-12 px-8 md:px-16 border-t border-border">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-6">
            <span className="text-lg font-serif tracking-[0.2em] text-foreground">KOCHIKAR</span>
            <span className="hidden md:inline text-border">|</span>
            <span className="text-sm font-serif italic text-secondary font-light">The Refined Taste of Two Worlds</span>
          </div>
          
          <div className="flex items-center space-x-8">
            <div className="flex space-x-6">
              <a href="https://instagram.com/kochikar" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors">
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a href="https://wa.me/48123456789" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors">
                <SiWhatsapp size={18} />
              </a>
            </div>
            <span className="text-xs uppercase tracking-widest text-secondary/60">
              &copy; 2024
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}