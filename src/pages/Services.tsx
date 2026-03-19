import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const packages = [
  {
    name: "Property Search",
    description: "Buying advisory",
    price: "1%",
    priceUnit: " of purchase",
    features: ["Full market search", "Off-market access", "Negotiation on your behalf", "Solicitor coordination", "Survey management"],
    highlight: false,
  },
  {
    name: "Premium Search",
    description: "End-to-end advisory",
    price: "1.5%",
    priceUnit: " of purchase",
    features: ["Everything in Property Search", "Dedicated senior advisor", "Interior design consultation", "Mortgage broker introduction", "Relocation support", "12-month aftercare"],
    highlight: true,
  },
  {
    name: "Sales Service",
    description: "Vendor representation",
    price: "1.75%",
    priceUnit: " of sale price",
    features: ["Professional photography & video", "Bespoke marketing campaign", "Buyer database targeting", "Viewings management", "Offer negotiation", "Transaction management"],
    highlight: false,
  },
  {
    name: "Lettings",
    description: "Full management",
    price: "12%",
    priceUnit: " of annual rent",
    features: ["Tenant sourcing & vetting", "Lease preparation", "Rent collection", "Maintenance coordination", "Quarterly inspections", "24/7 emergency line", "Annual rent reviews"],
    highlight: false,
  },
];

const addons = [
  { name: "Interior Staging", price: "From £8,000", desc: "Professional staging to maximise sale price" },
  { name: "Renovation Management", price: "10% of works", desc: "Full project management of refurbishments" },
  { name: "Tax Advisory Referral", price: "Complimentary", desc: "Introduction to specialist property tax advisors" },
  { name: "Currency Exchange", price: "Preferential rates", desc: "For international buyers via our FX partner" },
  { name: "Insurance Review", price: "Complimentary", desc: "Buildings & contents review with specialist broker" },
  { name: "Snagging Inspection", price: "From £1,500", desc: "New-build defect inspection report" },
];

const Services = () => (
  <Layout>
    <section className="py-20">
      <div className="container">
        <SectionHeading tag="Pricing" title="Our Fee Structure" description="Transparent pricing with no hidden costs. Every instruction includes our full professional service." />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-20">
          {packages.map((pkg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className={`rounded-lg p-6 border flex flex-col ${
                pkg.highlight
                  ? "border-accent bg-sage shadow-lg ring-2 ring-accent/20"
                  : "border-border bg-card shadow-sm"
              }`}
            >
              {pkg.highlight && (
                <span className="mb-3 self-start rounded-sm bg-accent px-3 py-1 text-xs font-bold text-accent-foreground font-body uppercase tracking-wider">Most Popular</span>
              )}
              <h3 className="font-display text-xl font-bold text-foreground">{pkg.name}</h3>
              <p className="text-sm text-muted-foreground">{pkg.description}</p>
              <p className="mt-4 text-3xl font-bold text-foreground font-display">{pkg.price}<span className="text-sm text-muted-foreground font-normal font-body">{pkg.priceUnit}</span></p>
              <ul className="mt-6 flex-1 space-y-2">
                {pkg.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact">
                <Button className={`mt-6 w-full font-body font-semibold text-xs uppercase tracking-wider ${
                  pkg.highlight ? "bg-accent text-accent-foreground hover:bg-accent/90" : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}>
                  Get Started
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Add-ons */}
        <SectionHeading tag="Additional Services" title="Enhance Your Experience" description="Supplementary services to complement your property journey." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {addons.map((addon, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="rounded-md border border-border bg-card p-5 flex items-start gap-4 hover:shadow-md transition-shadow"
            >
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage">
                <Check className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h4 className="font-display font-bold text-foreground">{addon.name}</h4>
                <p className="text-sm text-muted-foreground">{addon.desc}</p>
                <p className="mt-1 font-semibold text-accent font-body">{addon.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;
