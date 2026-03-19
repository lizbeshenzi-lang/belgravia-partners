import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, TrendingUp, MapPin, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

import heroTownhouse from "@/assets/hero-townhouse.jpg";
import heroPenthouse from "@/assets/hero-penthouse.jpg";
import heroEstate from "@/assets/hero-estate.jpg";
import heroRiverside from "@/assets/hero-riverside.jpg";
import heroInterior from "@/assets/hero-interior.jpg";
import heroKitchen from "@/assets/hero-kitchen.jpg";
import heroLondon from "@/assets/hero-london.jpg";

const slides = [
  { image: heroTownhouse, title: "Georgian Elegance, Reimagined", subtitle: "Mayfair & Belgravia — London's most coveted addresses, curated for the discerning few", cta: "View Properties" },
  { image: heroPenthouse, title: "Penthouse Living on the Thames", subtitle: "Panoramic skyline views from the finest riverside residences in the capital", cta: "Explore" },
  { image: heroEstate, title: "Country Estates of Distinction", subtitle: "Rolling acres, manor houses, and equestrian estates across the Home Counties", cta: "Discover" },
  { image: heroRiverside, title: "Riverside Apartments", subtitle: "Contemporary waterfront living with world-class amenities and concierge", cta: "View Collection" },
  { image: heroInterior, title: "Interiors That Inspire", subtitle: "Every residence hand-selected for architectural merit and design excellence", cta: "See Portfolio" },
  { image: heroKitchen, title: "Bespoke Finishes, No Compromise", subtitle: "Marble, brass, herringbone — the details that define luxury", cta: "Learn More" },
  { image: heroLondon, title: "London, Your Canvas", subtitle: "From Knightsbridge to Notting Hill — your perfect address awaits", cta: "Get Started" },
];

const stats = [
  { icon: MapPin, value: "£2.4B", label: "Properties Sold", suffix: "" },
  { icon: Users, value: "850", label: "Clients Served", suffix: "+" },
  { icon: TrendingUp, value: "17", label: "Years in London", suffix: "" },
  { icon: Award, value: "98", label: "% Client Satisfaction", suffix: "%" },
];

const properties = [
  { beds: 5, type: "Townhouse", area: "Mayfair", price: "£8,950,000" },
  { beds: 3, type: "Penthouse", area: "Chelsea", price: "£4,750,000" },
  { beds: 4, type: "Apartment", area: "Knightsbridge", price: "£6,200,000" },
  { beds: 7, type: "Estate", area: "Surrey", price: "£12,500,000" },
];

const blogPreviews = [
  { title: "London's Prime Property Market: 2025 Outlook", excerpt: "Expert analysis on pricing trends, buyer sentiment, and the neighbourhoods poised for exceptional growth this year.", category: "Market Insights" },
  { title: "The Art of Staging a £10M Home", excerpt: "How our design team transforms residences into aspirational spaces that captivate high-net-worth buyers.", category: "Design" },
  { title: "Investing in London Real Estate as a Non-Resident", excerpt: "Tax considerations, financing options, and the strategic advantages of London property for international buyers.", category: "Investment" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <Layout>
      {/* Hero Carousel */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img src={slides[currentSlide].image} alt={slides[currentSlide].title} className="h-full w-full object-cover" loading={currentSlide === 0 ? "eager" : "lazy"} />
            <div className="absolute inset-0 bg-hero-overlay" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 container flex h-full flex-col items-start justify-center">
          <motion.div key={`text-${currentSlide}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}>
            <span className="mb-4 inline-block border border-accent/50 bg-accent/10 px-5 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-primary-foreground backdrop-blur-sm">
              Belgravia & Partners
            </span>
            <h1 className="mb-4 max-w-3xl font-display text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-7xl">
              {slides[currentSlide].title}
            </h1>
            <p className="mb-8 max-w-xl text-lg text-primary-foreground/75 md:text-xl font-body">
              {slides[currentSlide].subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/lands">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold text-sm uppercase tracking-wider px-8">
                  {slides[currentSlide].cta}
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-body font-semibold text-sm uppercase tracking-wider px-8">
                  Book Viewing
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          <button onClick={prevSlide} className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/25 transition-colors">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrentSlide(i)} className={`h-1.5 rounded-full transition-all ${i === currentSlide ? "w-8 bg-accent" : "w-2 bg-primary-foreground/30"}`} />
            ))}
          </div>
          <button onClick={nextSlide} className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/15 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/25 transition-colors">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Tagline */}
      <section className="bg-primary py-5">
        <div className="container text-center">
          <p className="font-display text-base font-medium tracking-wide text-primary-foreground/80 italic md:text-lg">
            "Where Distinction Meets Home" — Prime London, Curated with Care
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-warm-gradient">
        <div className="container">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <stat.icon className="mx-auto mb-3 h-7 w-7 text-accent" />
                <p className="font-display text-3xl font-bold text-foreground md:text-4xl">{stat.value}{stat.suffix}</p>
                <p className="mt-1 text-sm text-muted-foreground font-body">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20">
        <div className="container">
          <SectionHeading tag="Featured Listings" title="Exceptional Properties" description="A curated selection of London's finest residences, each chosen for its unique character and investment potential." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {properties.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg hover:border-accent/30"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">{p.beds}-Bed {p.type}</h3>
                <p className="mt-1 text-sm text-muted-foreground font-body">{p.area}</p>
                <p className="mt-3 text-2xl font-bold text-foreground font-display">{p.price}</p>
                <Link to="/contact">
                  <Button className="mt-5 w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold text-xs uppercase tracking-wider" size="sm">
                    Enquire
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-warm-gradient">
        <div className="container">
          <SectionHeading tag="Client Testimonials" title="Words From Our Clients" description="Trusted by discerning buyers and sellers across London and internationally." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Lord & Lady Ashworth", location: "Mayfair", activity: "Townhouse Purchase", quote: "Belgravia & Partners found us a Georgian masterpiece that we'd been searching for over three years. Their discretion, market knowledge, and attention to detail are second to none.", stars: 5 },
              { name: "Dr. Isabelle Chen", location: "Hong Kong → Chelsea", activity: "International Relocation", quote: "As an overseas buyer, I needed someone who understood the nuances of London property and could manage everything remotely. They exceeded every expectation.", stars: 5 },
              { name: "The Harrington Family", location: "Kensington", activity: "Family Home", quote: "Moving from a flat to a five-bedroom family home in Kensington felt impossible until B&P made it happen — under asking price, with completion in six weeks.", stars: 5 },
              { name: "Marcus Blackwell", location: "The City", activity: "Investment Portfolio", quote: "I've acquired seven properties through Belgravia & Partners over the past decade. Their off-market access and yield analysis are unmatched in the industry.", stars: 5 },
              { name: "Sophia & James Moore", location: "Notting Hill", activity: "First-Time Luxury Buyer", quote: "We were overwhelmed by the London market. Their team guided us patiently through every step, and we found a home that feels like it was designed for us.", stars: 5 },
            ].map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.1 }}
                className="rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, s) => (
                    <span key={s} className="text-accent text-lg">★</span>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic mb-5">"{t.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-foreground text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.location}</p>
                  </div>
                  <span className="rounded-full bg-sage px-3 py-0.5 text-xs font-semibold text-sage-dark font-body">{t.activity}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Teaser */}
      <section className="py-20 bg-muted">
        <div className="container">
          <SectionHeading tag="Journal" title="From Our Desk" description="Market intelligence, design inspiration, and expert commentary from London's property landscape." />
          <div className="grid gap-6 md:grid-cols-3">
            {blogPreviews.map((post, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group rounded-lg bg-card p-6 shadow-sm border border-border hover:shadow-lg transition-shadow"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent font-body">{post.category}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors">{post.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                <Link to="/blog" className="mt-4 inline-block text-sm font-semibold text-foreground hover:text-accent font-body uppercase tracking-wider">
                  Read More →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-earth-gradient">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-5xl">
              Your London Address Awaits
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/70 font-body">
              Whether buying, selling, or investing — our advisors are ready to guide you to the perfect property.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-body font-bold text-sm uppercase tracking-wider px-10">
                  Book a Consultation
                </Button>
              </Link>
              <a href="tel:+442071234567">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-body font-semibold text-sm uppercase tracking-wider px-10">
                  Call: +44 20 7123 4567
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
