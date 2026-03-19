import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

import heroTownhouse from "@/assets/hero-townhouse.jpg";
import heroPenthouse from "@/assets/hero-penthouse.jpg";
import heroEstate from "@/assets/hero-estate.jpg";
import heroRiverside from "@/assets/hero-riverside.jpg";
import heroInterior from "@/assets/hero-interior.jpg";
import heroKitchen from "@/assets/hero-kitchen.jpg";

const services = [
  {
    title: "Acquisitions Advisory",
    image: heroTownhouse,
    subtitle: "Find Your Perfect London Home",
    description: "Our acquisitions team conducts an exhaustive property search across on-market, off-market, and pre-market opportunities. We negotiate on your behalf, manage due diligence, and coordinate with solicitors to ensure a seamless purchase from first viewing to completion.",
    stats: [
      { label: "Avg. Saving", value: "8-12%" },
      { label: "Properties Reviewed", value: "200+" },
      { label: "Success Rate", value: "97%" },
    ],
    detail: "Access to 40% off-market inventory through our proprietary vendor network and industry relationships spanning 17 years."
  },
  {
    title: "Sales & Marketing",
    image: heroPenthouse,
    subtitle: "Maximum Value, Minimal Disruption",
    description: "We present your property to the world's most affluent buyers through bespoke marketing campaigns featuring professional photography, cinematic videography, and targeted digital outreach to our database of 5,000+ registered buyers and 200+ international agents.",
    stats: [
      { label: "Avg. Sale Time", value: "42 days" },
      { label: "Above Asking", value: "15%" },
      { label: "Buyer Database", value: "5,000+" },
    ],
    detail: "Proprietary valuation methodology combining comparable analysis, yield assessment, and current buyer demand data."
  },
  {
    title: "Investment Strategy",
    image: heroRiverside,
    subtitle: "Build a Prime London Portfolio",
    description: "For investors seeking capital growth and rental yield, we provide comprehensive market analysis, property selection, tenant sourcing, and ongoing portfolio management. Our investment clients typically achieve 6-9% total returns annually across their London holdings.",
    stats: [
      { label: "Avg. Total Return", value: "7.5%" },
      { label: "Portfolio Clients", value: "120+" },
      { label: "Assets Managed", value: "£800M" },
    ],
    detail: "Dedicated investment analyst team monitors market conditions and identifies optimal acquisition and exit windows."
  },
  {
    title: "Lettings & Management",
    image: heroInterior,
    subtitle: "Hassle-Free Rental Income",
    description: "From tenant vetting and lease negotiation to maintenance coordination and rent collection, our lettings team handles every aspect of property management. We serve landlords who demand premium tenants and impeccable property care.",
    stats: [
      { label: "Occupancy Rate", value: "98%" },
      { label: "Avg. Rental Yield", value: "3.2%" },
      { label: "Properties Managed", value: "340" },
    ],
    detail: "24/7 emergency maintenance line and quarterly property inspections with photographic reports."
  },
  {
    title: "Interior Design & Staging",
    image: heroKitchen,
    subtitle: "Transform Spaces, Elevate Value",
    description: "Our in-house design consultancy transforms properties for sale or personal use. From full refurbishments to strategic staging that increases perceived value by 15-25%, our designers work with London's finest craftsmen and suppliers.",
    stats: [
      { label: "Value Uplift", value: "15-25%" },
      { label: "Projects Completed", value: "180+" },
      { label: "Design Partners", value: "40+" },
    ],
    detail: "Partnerships with Gaggenau, Lefroy Brooks, de Le Cuona, and other leading luxury suppliers."
  },
  {
    title: "Country Estates",
    image: heroEstate,
    subtitle: "Escape the City, Not the Standards",
    description: "Our country estates division covers manor houses, equestrian properties, vineyards, and sporting estates across the Home Counties, Cotswolds, and beyond. We apply the same rigour and discretion to rural property as we do to prime London.",
    stats: [
      { label: "Counties Covered", value: "12" },
      { label: "Avg. Estate Size", value: "45 acres" },
      { label: "Equestrian Specialist", value: "Yes" },
    ],
    detail: "Dedicated land management advisory for estate owners including planning, conservation, and agricultural tenancy."
  },
];

const Activities = () => (
  <Layout>
    <section className="py-20">
      <div className="container">
        <SectionHeading
          tag="Our Services"
          title="What We Do"
          description="Comprehensive property services for discerning clients — from acquisition to interior design, investment to estate management."
        />

        <div className="space-y-20">
          {services.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`flex flex-col gap-8 lg:flex-row lg:items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className="lg:w-1/2">
                <img src={svc.image} alt={svc.title} className="rounded-lg w-full h-72 lg:h-96 object-cover shadow-lg" loading="lazy" />
              </div>
              <div className="lg:w-1/2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent font-body">{svc.subtitle}</span>
                <h3 className="mt-2 font-display text-3xl font-bold text-foreground">{svc.title}</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{svc.description}</p>

                <div className="mt-6 grid grid-cols-3 gap-4">
                  {svc.stats.map((s, j) => (
                    <div key={j} className="rounded-md bg-sage p-3 text-center">
                      <p className="font-display text-xl font-bold text-foreground">{s.value}</p>
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-md bg-muted p-4 border-l-4 border-accent">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent font-body mb-1">Key Advantage</p>
                  <p className="text-sm text-muted-foreground">{svc.detail}</p>
                </div>

                <Link to="/contact" className="mt-6 inline-block">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold text-xs uppercase tracking-wider">
                    Enquire Now
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Activities;
