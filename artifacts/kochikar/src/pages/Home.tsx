import { useEffect, useState } from "react";
import { SiWhatsapp, SiInstagram } from "react-icons/si";

const NAV_LINKS = ["About", "Menu", "Experience", "Contact"];

const SIGNATURE = [
  {
    name: "Erachi Chore",
    sub: "Slow-cooked lamb rice · Kerala spices · saffron broth",
  },
  {
    name: "Alfahm",
    sub: "Charcoal-grilled chicken · Arabian marinade · garlic sauce",
  },
  {
    name: "Kannur Cocktail",
    sub: "Coconut water · rose syrup · lime · lychee",
  },
  {
    name: "Coconut Pale Shake",
    sub: "House coconut milk · palm jaggery · cardamom",
  },
];

const MENU: { category: string; items: { name: string; price: string }[] }[] = [
  {
    category: "Starters",
    items: [
      { name: "Samosa", price: "12" },
      { name: "Hummus & Pita", price: "18" },
      { name: "Mutton Cutlet", price: "22" },
      { name: "Mezze Platter", price: "35" },
      { name: "Kochikar Soup", price: "15" },
    ],
  },
  {
    category: "Main Course",
    items: [
      { name: "Erachi Chore", price: "65" },
      { name: "Alfahm — Full", price: "75" },
      { name: "Alfahm — Half", price: "45" },
      { name: "Mandi Lamb", price: "85" },
      { name: "Kerala Fish Curry", price: "55" },
      { name: "Chicken Biryani", price: "42" },
      { name: "Mutton Biryani", price: "55" },
    ],
  },
  {
    category: "Breads",
    items: [
      { name: "Kerala Porotta", price: "8" },
      { name: "Arabic Khubz", price: "6" },
      { name: "Naan", price: "7" },
      { name: "Peshwari Naan", price: "9" },
    ],
  },
  {
    category: "Curries",
    items: [
      { name: "Beef Curry", price: "38" },
      { name: "Chicken Masala", price: "32" },
      { name: "Paneer Tikka Masala", price: "30" },
      { name: "Dal Tadka", price: "22" },
      { name: "Kerala Egg Roast", price: "25" },
    ],
  },
  {
    category: "Drinks",
    items: [
      { name: "Coconut Pale Shake", price: "18" },
      { name: "Kannur Cocktail", price: "16" },
      { name: "Mango Lassi", price: "14" },
      { name: "Masala Chai", price: "8" },
      { name: "Fresh Juice", price: "12" },
    ],
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Starters");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goto = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── NAV ─────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? "hsl(45 30% 97% / 0.96)" : "transparent",
          borderBottom: scrolled ? "1px solid hsl(38 18% 88%)" : "none",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-8 md:px-16 flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              fontFamily: "'Cormorant', serif",
              fontWeight: 300,
              fontSize: "1.25rem",
              letterSpacing: "0.25em",
              color: "hsl(0 0% 12%)",
            }}
          >
            KOCHIKAR
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((l) => (
              <button
                key={l}
                onClick={() => goto(l)}
                style={{
                  fontSize: "0.68rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "hsl(0 0% 38%)",
                  fontWeight: 400,
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "hsl(0 0% 12%)")}
                onMouseLeave={e => (e.currentTarget.style.color = "hsl(0 0% 38%)")}
              >
                {l}
              </button>
            ))}
            <a
              href="https://instagram.com/kochikar"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "hsl(0 0% 50%)", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "hsl(0 0% 12%)")}
              onMouseLeave={e => (e.currentTarget.style.color = "hsl(0 0% 50%)")}
            >
              <SiInstagram size={14} />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ fontSize: "0.65rem", letterSpacing: "0.15em", color: "hsl(0 0% 38%)" }}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div
            style={{
              backgroundColor: "hsl(45 30% 97%)",
              borderTop: "1px solid hsl(38 18% 88%)",
              padding: "2rem 2rem",
            }}
          >
            {NAV_LINKS.map((l) => (
              <button
                key={l}
                onClick={() => goto(l)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "0.75rem 0",
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "hsl(0 0% 30%)",
                  borderBottom: "1px solid hsl(38 18% 92%)",
                }}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 2rem",
          textAlign: "center",
          position: "relative",
          background: "hsl(45 30% 97%)",
        }}
      >
        {/* Very subtle decorative line */}
        <div style={{ width: "1px", height: "60px", backgroundColor: "hsl(40 50% 65%)", marginBottom: "3rem", opacity: 0.5 }} />

        <p
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "hsl(40 50% 45%)",
            marginBottom: "2rem",
            fontWeight: 400,
          }}
        >
          Kerala — Arabia — Warsaw
        </p>

        <h1
          style={{
            fontFamily: "'Cormorant', serif",
            fontWeight: 300,
            fontSize: "clamp(4rem, 12vw, 9rem)",
            lineHeight: 1,
            letterSpacing: "0.08em",
            color: "hsl(0 0% 10%)",
            marginBottom: "2rem",
          }}
        >
          KOCHIKAR
        </h1>

        <p
          style={{
            fontFamily: "'Cormorant', serif",
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
            color: "hsl(0 0% 45%)",
            marginBottom: "3.5rem",
            letterSpacing: "0.02em",
          }}
        >
          The Refined Taste of Two Worlds
        </p>

        <button
          onClick={() => goto("Menu")}
          data-testid="button-view-menu"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            padding: "0.9rem 2.5rem",
            border: "1px solid hsl(0 0% 22%)",
            background: "transparent",
            color: "hsl(0 0% 15%)",
            cursor: "pointer",
            transition: "all 0.25s",
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "hsl(0 0% 12%)";
            (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 97%)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color = "hsl(0 0% 15%)";
          }}
        >
          View Menu
        </button>

        <div style={{ width: "1px", height: "60px", backgroundColor: "hsl(40 50% 65%)", marginTop: "3rem", opacity: 0.5 }} />
      </section>

      {/* ── ABOUT ────────────────────────────────────────────── */}
      <section
        id="about"
        style={{
          padding: "8rem 2rem",
          maxWidth: "860px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "0.62rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "hsl(40 50% 45%)",
            marginBottom: "2.5rem",
          }}
        >
          About
        </p>
        <p
          style={{
            fontFamily: "'Cormorant', serif",
            fontWeight: 300,
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            lineHeight: 1.65,
            color: "hsl(0 0% 18%)",
            letterSpacing: "0.01em",
          }}
        >
          Born at the crossroads of two great culinary traditions — the spice-rich backwaters of Kerala and the fragrant hearths of the Arabian Peninsula — Kochikar brings together the finest of both worlds. Every dish is a quiet conversation between cultures, prepared with care, served without ceremony.
        </p>
      </section>

      {/* Full-width thin rule */}
      <div style={{ height: "1px", backgroundColor: "hsl(38 18% 88%)", maxWidth: "480px", margin: "0 auto" }} />

      {/* ── SIGNATURE DISHES ─────────────────────────────────── */}
      <section
        style={{
          padding: "8rem 2rem",
          maxWidth: "760px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontSize: "0.62rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "hsl(40 50% 45%)",
            marginBottom: "4rem",
            textAlign: "center",
          }}
        >
          Signature
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {SIGNATURE.map((dish, i) => (
            <div
              key={i}
              data-testid={`dish-${i}`}
              style={{
                padding: "2.5rem 0",
                borderBottom: i < SIGNATURE.length - 1 ? "1px solid hsl(38 18% 90%)" : "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.4rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant', serif",
                  fontWeight: 400,
                  fontSize: "clamp(1.4rem, 3vw, 1.75rem)",
                  color: "hsl(0 0% 12%)",
                  letterSpacing: "0.01em",
                }}
              >
                {dish.name}
              </span>
              <span
                style={{
                  fontSize: "0.78rem",
                  color: "hsl(0 0% 52%)",
                  letterSpacing: "0.04em",
                  fontWeight: 300,
                }}
              >
                {dish.sub}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── MENU ─────────────────────────────────────────────── */}
      <section
        id="menu"
        style={{
          padding: "6rem 2rem 8rem",
          backgroundColor: "hsl(45 25% 95%)",
        }}
      >
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <p
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "hsl(40 50% 45%)",
              marginBottom: "3.5rem",
              textAlign: "center",
            }}
          >
            Menu
          </p>

          {/* Category tabs */}
          <div
            style={{
              display: "flex",
              gap: "2rem",
              marginBottom: "3rem",
              overflowX: "auto",
              paddingBottom: "0.5rem",
              justifyContent: "center",
            }}
          >
            {MENU.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setActiveCategory(cat.category)}
                data-testid={`tab-${cat.category}`}
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: activeCategory === cat.category ? "hsl(0 0% 12%)" : "hsl(0 0% 55%)",
                  background: "none",
                  border: "none",
                  borderBottom: activeCategory === cat.category ? "1px solid hsl(40 50% 40%)" : "1px solid transparent",
                  paddingBottom: "0.4rem",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                  fontWeight: activeCategory === cat.category ? 400 : 300,
                }}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {/* Items */}
          {MENU.filter((cat) => cat.category === activeCategory).map((cat) => (
            <div key={cat.category} style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {cat.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    padding: "1.1rem 0",
                    borderBottom: "1px solid hsl(38 18% 90%)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Cormorant', serif",
                      fontWeight: 300,
                      fontSize: "1.1rem",
                      color: "hsl(0 0% 15%)",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {item.name}
                  </span>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "hsl(0 0% 45%)",
                      letterSpacing: "0.04em",
                      fontWeight: 300,
                      whiteSpace: "nowrap",
                      marginLeft: "1rem",
                    }}
                  >
                    {item.price} zł
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────── */}
      <section
        id="experience"
        style={{
          padding: "10rem 2rem",
          textAlign: "center",
          maxWidth: "680px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontFamily: "'Cormorant', serif",
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
            lineHeight: 1.6,
            color: "hsl(0 0% 20%)",
            letterSpacing: "0.01em",
          }}
        >
          "Where Kerala's backwaters meet the Arabian desert — two culinary heritages, one table."
        </p>
        <div style={{ width: "32px", height: "1px", backgroundColor: "hsl(40 50% 50%)", margin: "2.5rem auto 0" }} />
      </section>

      {/* ── ORDER ────────────────────────────────────────────── */}
      <section
        style={{
          padding: "5rem 2rem 7rem",
          backgroundColor: "hsl(45 25% 95%)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "0.62rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "hsl(40 50% 45%)",
            marginBottom: "1rem",
          }}
        >
          Order Online
        </p>
        <p
          style={{
            fontSize: "0.72rem",
            color: "hsl(0 0% 55%)",
            letterSpacing: "0.06em",
            marginBottom: "2.5rem",
          }}
        >
          Delivery in 30 – 45 minutes
        </p>
        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { label: "Bolt Food", url: "https://bolt.eu/food" },
            { label: "Uber Eats", url: "https://www.ubereats.com" },
          ].map((platform) => (
            <a
              key={platform.label}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`link-${platform.label.replace(" ", "-").toLowerCase()}`}
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "0.85rem 2.2rem",
                border: "1px solid hsl(0 0% 22%)",
                color: "hsl(0 0% 15%)",
                textDecoration: "none",
                transition: "all 0.25s",
                display: "inline-block",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = "hsl(0 0% 12%)";
                (e.currentTarget as HTMLAnchorElement).style.color = "hsl(45 30% 97%)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                (e.currentTarget as HTMLAnchorElement).style.color = "hsl(0 0% 15%)";
              }}
            >
              {platform.label}
            </a>
          ))}
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────── */}
      <section
        id="contact"
        style={{
          padding: "8rem 2rem",
          maxWidth: "760px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontSize: "0.62rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "hsl(40 50% 45%)",
            marginBottom: "4rem",
            textAlign: "center",
          }}
        >
          Find Us
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
          }}
          className="contact-grid"
        >
          {/* Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {[
              {
                label: "Location",
                value: "ul. Nowy Świat 12\n00-400 Warsaw, Poland",
              },
              {
                label: "Hours",
                value: "Monday – Sunday\n12:00 – 22:00",
              },
              {
                label: "Reservations",
                value: "+48 123 456 789",
              },
              {
                label: "Email",
                value: "info@kochikar.pl",
              },
            ].map((item) => (
              <div key={item.label}>
                <p
                  style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "hsl(40 50% 45%)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "hsl(0 0% 25%)",
                    lineHeight: 1.7,
                    whiteSpace: "pre-line",
                    fontWeight: 300,
                  }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Map */}
          <div style={{ width: "100%", minHeight: "320px" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d156388.35458578238!2d20.921787093750003!3d52.22967965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc669a869f01%3A0x72f0be2a488aca76!2sWarsaw%2C%20Poland!5e0!3m2!1sen!2spl!4v1699000000000!5m2!1sen!2spl"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(100%) contrast(0.85)", minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid hsl(38 18% 88%)",
          padding: "2.5rem 2rem",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <span
            style={{
              fontFamily: "'Cormorant', serif",
              fontWeight: 300,
              fontSize: "1rem",
              letterSpacing: "0.2em",
              color: "hsl(0 0% 20%)",
            }}
          >
            KOCHIKAR
          </span>

          <p
            style={{
              fontSize: "0.65rem",
              color: "hsl(0 0% 58%)",
              letterSpacing: "0.06em",
            }}
          >
            &copy; 2024 Kochikar, Warsaw
          </p>

          <div style={{ display: "flex", gap: "1.25rem", alignItems: "center" }}>
            <a
              href="https://instagram.com/kochikar"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "hsl(0 0% 52%)", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "hsl(0 0% 12%)")}
              onMouseLeave={e => (e.currentTarget.style.color = "hsl(0 0% 52%)")}
            >
              <SiInstagram size={14} />
            </a>
            <a
              href="https://wa.me/48123456789"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "hsl(0 0% 52%)", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "hsl(0 0% 12%)")}
              onMouseLeave={e => (e.currentTarget.style.color = "hsl(0 0% 52%)")}
            >
              <SiWhatsapp size={14} />
            </a>
          </div>
        </div>
      </footer>

      {/* ── FLOATING WHATSAPP ────────────────────────────────── */}
      <a
        href="https://wa.me/48123456789"
        target="_blank"
        rel="noopener noreferrer"
        data-testid="link-whatsapp"
        style={{
          position: "fixed",
          bottom: "1.75rem",
          left: "1.75rem",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
          transition: "transform 0.2s",
          zIndex: 40,
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.08)")}
        onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
      >
        <SiWhatsapp size={18} />
      </a>

      {/* Contact-grid mobile override */}
      <style>{`
        @media (max-width: 640px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
