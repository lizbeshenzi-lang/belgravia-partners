import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

import heroTownhouse from "@/assets/hero-townhouse.jpg";
import heroPenthouse from "@/assets/hero-penthouse.jpg";
import heroEstate from "@/assets/hero-estate.jpg";
import heroRiverside from "@/assets/hero-riverside.jpg";
import heroInterior from "@/assets/hero-interior.jpg";
import heroKitchen from "@/assets/hero-kitchen.jpg";
import heroLondon from "@/assets/hero-london.jpg";

const images = [
  { src: heroTownhouse, alt: "Georgian townhouse in Mayfair", caption: "Mayfair — Georgian Elegance" },
  { src: heroPenthouse, alt: "Penthouse overlooking the Thames", caption: "Thames Penthouse — Sky Living" },
  { src: heroEstate, alt: "English country estate", caption: "Surrey — Country Manor" },
  { src: heroRiverside, alt: "Riverside apartments at dusk", caption: "Riverside — Contemporary Living" },
  { src: heroInterior, alt: "Luxury living room interior", caption: "Belgravia — Drawing Room" },
  { src: heroKitchen, alt: "Marble kitchen with brass fixtures", caption: "Chelsea — Bespoke Kitchen" },
  { src: heroLondon, alt: "London skyline at sunset", caption: "London — The View" },
  { src: heroTownhouse, alt: "Period property facade", caption: "Knightsbridge — Period Charm" },
  { src: heroPenthouse, alt: "Modern apartment interior", caption: "South Bank — Open Plan" },
  { src: heroEstate, alt: "Manor house gardens", caption: "Cotswolds — Formal Gardens" },
  { src: heroRiverside, alt: "Waterfront living", caption: "Canary Wharf — Waterside" },
  { src: heroInterior, alt: "Fireplace and art", caption: "Holland Park — Entertaining" },
  { src: heroKitchen, alt: "Chef's kitchen", caption: "Notting Hill — Chef's Kitchen" },
  { src: heroLondon, alt: "City panorama", caption: "The City — Panoramic Views" },
  { src: heroTownhouse, alt: "Stucco terrace", caption: "Belgravia — Garden Square" },
  { src: heroPenthouse, alt: "Floor to ceiling windows", caption: "Nine Elms — Glass Living" },
  { src: heroEstate, alt: "Stately home", caption: "Berkshire — Stately Home" },
  { src: heroRiverside, alt: "Evening river view", caption: "Battersea — River Walk" },
  { src: heroInterior, alt: "Master bedroom suite", caption: "Mayfair — Master Suite" },
  { src: heroKitchen, alt: "Wine cellar", caption: "Chelsea — Wine Room" },
];

const Gallery = () => (
  <Layout>
    <section className="py-20">
      <div className="container">
        <SectionHeading tag="Portfolio" title="Our Properties" description="A visual tour through some of London's most distinguished residences and estates." />

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {images.map((img, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.05 }}
              className="mb-4 break-inside-avoid group"
            >
              <div className="relative overflow-hidden rounded-lg">
                <img src={img.src} alt={img.alt}
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    i % 3 === 0 ? "h-72" : i % 3 === 1 ? "h-56" : "h-64"
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="font-display text-sm font-semibold text-primary-foreground">{img.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Gallery;
