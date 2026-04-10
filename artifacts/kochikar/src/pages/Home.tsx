import { useEffect, useState } from "react";
import { Menu, X, Star, MapPin, Phone, Mail, Clock, Instagram, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-2xl md:text-3xl font-serif font-bold text-primary tracking-wider"
          >
            KOCHIKAR
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {["About", "Menu", "Order", "Gallery", "Reviews", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-sm uppercase tracking-widest text-foreground hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
            <a
              href="https://instagram.com/kochikar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors"
            >
              <Instagram size={20} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background border-t border-border shadow-lg py-4 px-6 flex flex-col space-y-4">
            {["About", "Menu", "Order", "Gallery", "Reviews", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-left py-2 text-lg uppercase tracking-wider text-foreground hover:text-primary"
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
        className="fixed bottom-6 left-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
      >
        <SiWhatsapp size={28} />
      </a>

      {isScrolled && (
        <button
          onClick={() => scrollTo("order")}
          className="fixed bottom-6 right-6 z-40 bg-primary text-primary-foreground py-3 px-6 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform flex items-center space-x-2"
        >
          <ShoppingBag size={20} />
          <span>Order Now</span>
        </button>
      )}

      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero.png"
            alt="Kochikar Restaurant Interior"
            className="w-full h-full object-cover object-center animate-in fade-in duration-1000"
          />
          <div className="absolute inset-0 bg-background/60" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-primary mb-6 animate-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both">
            KOCHIKAR
          </h1>
          <p className="text-xl md:text-3xl font-serif italic text-foreground mb-12 animate-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
            The Refined Taste of Two Worlds
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 animate-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-both">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-none font-serif tracking-wider"
              onClick={() => scrollTo("menu")}
            >
              View Menu
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-foreground text-foreground hover:bg-foreground hover:text-background text-lg px-8 py-6 rounded-none font-serif tracking-wider"
              onClick={() => scrollTo("order")}
            >
              Order Online
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 md:px-12 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif text-primary">A Tale of Two Coasts</h2>
              <p className="text-lg md:text-xl text-secondary leading-relaxed">
                Born at the crossroads of two great culinary traditions — the spice-rich backwaters of Kerala and the fragrant hearths of the Arabian Peninsula — Kochikar brings together the finest of both worlds.
              </p>
              <p className="text-lg md:text-xl text-secondary leading-relaxed">
                Every dish is a conversation between traditions, crafted with care in the heart of Poland. Welcome to a table where East meets East.
              </p>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-[3/4] overflow-hidden border border-primary/20 p-2">
                <img
                  src="/images/about.png"
                  alt="Kochikar Ambience"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Menu Section */}
      <section className="py-24 px-6 md:px-12 bg-card">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Signature Dishes</h2>
            <div className="h-1 w-24 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
              <Card key={i} className="bg-background border-border group overflow-hidden rounded-none hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300">
                <div className="aspect-square overflow-hidden relative">
                  <img src={dish.img} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
                </div>
                <CardContent className="p-6 text-center space-y-3 relative z-10">
                  <h3 className="text-2xl font-serif text-primary">{dish.name}</h3>
                  <p className="text-secondary text-sm leading-relaxed">{dish.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Full Menu Section */}
      <section id="menu" className="py-24 px-6 md:px-12 bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">The Menu</h2>
            <div className="h-1 w-24 bg-primary mx-auto"></div>
          </div>

          <Tabs defaultValue="starters" className="w-full">
            <TabsList className="w-full flex flex-wrap justify-center gap-2 mb-12 h-auto bg-transparent">
              {["Starters", "Main Course", "Breads", "Curries", "Drinks"].map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat.toLowerCase()}
                  className="text-lg font-serif px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-border rounded-none"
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
              <TabsContent key={category.value} value={category.value} className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
                  {category.items.map((item, idx) => (
                    <div key={idx} className="flex items-baseline justify-between group">
                      <div className="flex-1 border-b border-border/50 border-dotted mr-4 pb-2 group-hover:border-primary transition-colors">
                        <span className="text-xl font-serif text-foreground group-hover:text-primary transition-colors">{item.name}</span>
                      </div>
                      <span className="text-xl font-serif text-primary">{item.price} zł</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Online Ordering Section */}
      <section id="order" className="py-24 px-6 md:px-12 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 mb-8 border border-primary/20">
            <Clock size={18} />
            <span className="font-semibold uppercase tracking-wider text-sm">30-45 min delivery</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-primary mb-12">Order Online</h2>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-8">
            <a href="https://bolt.eu/food" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" className="w-full bg-[#34D186] text-black hover:bg-[#2DB875] text-xl px-12 py-8 rounded-none font-bold">
                Order on Bolt Food
              </Button>
            </a>
            <a href="https://www.ubereats.com" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" className="w-full bg-[#06C167] text-white hover:bg-[#05A355] text-xl px-12 py-8 rounded-none font-bold">
                Order on Uber Eats
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-background">
        <div className="container mx-auto max-w-7xl px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Gallery</h2>
            <div className="h-1 w-24 bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={num} className="aspect-square overflow-hidden relative group">
                <img
                  src={`/images/gallery-${num}.png`}
                  alt={`Kochikar Gallery ${num}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 px-6 md:px-12 bg-card">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">What Our Guests Say</h2>
            <div className="h-1 w-24 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Karolina W.", text: "The best fusion food I have ever had in Poland. The Erachi Chore was incredibly fragrant and the service was impeccable." },
              { name: "Ahmed M.", text: "Alfahm chicken reminds me of home. Perfectly grilled, perfectly seasoned. A hidden gem in this city." },
              { name: "Monika J.", text: "The ambience is stunning — like being transported to another world. The Coconut Pale Shake is divine." },
              { name: "Rafal K.", text: "Went for a work dinner and everyone was speechless. The Mezze Platter and Mandi Lamb were outstanding." }
            ].map((review, i) => (
              <Card key={i} className="bg-background border border-primary/20 rounded-none p-8">
                <div className="flex text-primary mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="text-lg text-secondary italic mb-6 leading-relaxed">"{review.text}"</p>
                <p className="text-primary font-serif font-semibold text-lg">— {review.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:px-12 bg-background border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Visit Us</h2>
                <div className="h-1 w-16 bg-primary"></div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4 text-secondary">
                  <MapPin className="text-primary mt-1" size={24} />
                  <div>
                    <p className="text-xl font-serif text-foreground mb-1">Location</p>
                    <p>ul. Nowy Świat 12</p>
                    <p>00-400 Warsaw, Poland</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 text-secondary">
                  <Clock className="text-primary mt-1" size={24} />
                  <div>
                    <p className="text-xl font-serif text-foreground mb-1">Opening Hours</p>
                    <p>Mon - Sun: 12:00 – 22:00</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 text-secondary">
                  <Phone className="text-primary mt-1" size={24} />
                  <div>
                    <p className="text-xl font-serif text-foreground mb-1">Reservations</p>
                    <p>+48 123 456 789</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 text-secondary">
                  <Mail className="text-primary mt-1" size={24} />
                  <div>
                    <p className="text-xl font-serif text-foreground mb-1">Email</p>
                    <p>info@kochikar.pl</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[400px] lg:h-auto border border-primary/20 p-2">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d156388.35458578238!2d20.921787093750003!3d52.22967965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc669a869f01%3A0x72f0be2a488aca76!2sWarsaw%2C%20Poland!5e0!3m2!1sen!2spl!4v1699000000000!5m2!1sen!2spl" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2a160e] py-12 px-6 md:px-12 border-t border-primary/10">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-serif font-bold text-primary tracking-wider mb-2">KOCHIKAR</h3>
            <p className="text-secondary italic font-serif">The Refined Taste of Two Worlds</p>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://instagram.com/kochikar" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://wa.me/48123456789" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors">
              <SiWhatsapp size={24} />
            </a>
          </div>
          
          <div className="text-secondary text-sm text-center md:text-right">
            &copy; 2024 Kochikar.<br/>All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}