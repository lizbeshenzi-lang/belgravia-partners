import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Filter, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const allProperties = [
  { id: 1, beds: 2, type: "Apartment", area: "Chelsea", price: 1850000, status: "Available", features: ["River Views", "Concierge"] },
  { id: 2, beds: 3, type: "Maisonette", area: "Notting Hill", price: 2400000, status: "Available", features: ["Garden", "Period Features"] },
  { id: 3, beds: 5, type: "Townhouse", area: "Mayfair", price: 8950000, status: "Available", features: ["Lift", "Staff Quarters"] },
  { id: 4, beds: 4, type: "Penthouse", area: "Knightsbridge", price: 6200000, status: "Under Offer", features: ["Terrace", "Gym"] },
  { id: 5, beds: 3, type: "Apartment", area: "Belgravia", price: 4500000, status: "Available", features: ["Garden Square", "Parking"] },
  { id: 6, beds: 6, type: "House", area: "Holland Park", price: 11500000, status: "Available", features: ["Pool", "Cinema"] },
  { id: 7, beds: 7, type: "Estate", area: "Surrey", price: 12500000, status: "Available", features: ["40 Acres", "Stables"] },
  { id: 8, beds: 4, type: "Apartment", area: "South Kensington", price: 3750000, status: "Exchanged", features: ["Balcony", "Porter"] },
];

const areaFilters = ["All", "Chelsea", "Mayfair", "Knightsbridge", "Belgravia"];

const yieldData: Record<string, Record<string, { rental: number; appreciation: number }>> = {
  "£1-3M": { Apartment: { rental: 3.2, appreciation: 5.5 }, Townhouse: { rental: 2.8, appreciation: 6.2 }, Penthouse: { rental: 3.5, appreciation: 5.8 }, Estate: { rental: 2.2, appreciation: 7.0 } },
  "£3-5M": { Apartment: { rental: 2.8, appreciation: 6.0 }, Townhouse: { rental: 2.5, appreciation: 6.8 }, Penthouse: { rental: 3.0, appreciation: 6.5 }, Estate: { rental: 2.0, appreciation: 7.5 } },
  "£5-10M": { Apartment: { rental: 2.5, appreciation: 6.5 }, Townhouse: { rental: 2.2, appreciation: 7.2 }, Penthouse: { rental: 2.8, appreciation: 7.0 }, Estate: { rental: 1.8, appreciation: 8.0 } },
  "£10M+": { Apartment: { rental: 2.0, appreciation: 7.0 }, Townhouse: { rental: 1.8, appreciation: 7.8 }, Penthouse: { rental: 2.2, appreciation: 7.5 }, Estate: { rental: 1.5, appreciation: 8.5 } },
};

const faqs = [
  { q: "What areas of London do you cover?", a: "We specialise in prime central London — Mayfair, Belgravia, Chelsea, Knightsbridge, Kensington, Notting Hill, Holland Park, and South Kensington. We also handle country estates across the Home Counties including Surrey, Berkshire, and Oxfordshire." },
  { q: "Do you have off-market properties?", a: "Yes. Approximately 40% of our portfolio is off-market. These are exclusive listings shared only with pre-qualified buyers who have been registered with our advisory team. Discretion is paramount for both our vendors and buyers." },
  { q: "How does the viewing process work?", a: "After an initial consultation to understand your requirements, we arrange private viewings at times convenient to you. Our advisors accompany you to every viewing, providing context on the building, neighbourhood, and investment potential." },
  { q: "Can you assist international buyers?", a: "Absolutely. Over 35% of our clients are international. We provide end-to-end support including legal referrals, tax advisory introductions, currency exchange partnerships, and relocation assistance." },
  { q: "What are your fees?", a: "For buyers, our advisory service is typically complimentary — we are remunerated by the vendor. For bespoke property search mandates, we charge a retainer plus a success fee of 1-2% of the purchase price. Full details are provided during your initial consultation." },
  { q: "How long does a typical purchase take?", a: "In England and Wales, the average completion period is 8-12 weeks from offer acceptance. However, we have completed transactions in as little as 3 weeks for motivated parties. Our in-house transaction management team ensures the process runs smoothly." },
];

const Lands = () => {
  const [filter, setFilter] = useState("All");
  const [yieldBudget, setYieldBudget] = useState("£3-5M");
  const [yieldType, setYieldType] = useState("Apartment");

  const filtered = filter === "All" ? allProperties : allProperties.filter((p) => p.area === filter);

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionHeading
            tag="Property Portfolio"
            title="Available Properties"
            description="A carefully curated selection of London's most desirable residences and investment opportunities."
          />

          {/* Filter */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground mr-2" />
            {areaFilters.map((s) => (
              <button key={s} onClick={() => setFilter(s)}
                className={`rounded-sm px-5 py-2 font-body text-sm font-semibold transition-colors ${
                  filter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-sage"
                }`}
              >
                {s === "All" ? "All Areas" : s}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="rounded-lg border border-border overflow-hidden bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="px-4 py-3 text-left font-body font-semibold text-foreground text-xs uppercase tracking-wider">Ref</th>
                    <th className="px-4 py-3 text-left font-body font-semibold text-foreground text-xs uppercase tracking-wider">Beds</th>
                    <th className="px-4 py-3 text-left font-body font-semibold text-foreground text-xs uppercase tracking-wider">Type</th>
                    <th className="px-4 py-3 text-left font-body font-semibold text-foreground text-xs uppercase tracking-wider">Area</th>
                    <th className="px-4 py-3 text-left font-body font-semibold text-foreground text-xs uppercase tracking-wider">Price</th>
                    <th className="px-4 py-3 text-left font-body font-semibold text-foreground text-xs uppercase tracking-wider">Features</th>
                    <th className="px-4 py-3 text-left font-body font-semibold text-foreground text-xs uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left font-body font-semibold text-foreground text-xs uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs">BP-{String(p.id).padStart(3, "0")}</td>
                      <td className="px-4 py-3 font-semibold">{p.beds}</td>
                      <td className="px-4 py-3">{p.type}</td>
                      <td className="px-4 py-3">{p.area}</td>
                      <td className="px-4 py-3 text-foreground font-semibold">£{p.price.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {p.features.map((f) => (
                            <span key={f} className="rounded-sm bg-sage px-2 py-0.5 text-xs font-medium text-sage-dark">{f}</span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`rounded-sm px-2.5 py-0.5 text-xs font-semibold ${
                          p.status === "Available" ? "bg-accent/10 text-accent" :
                          p.status === "Under Offer" ? "bg-muted text-muted-foreground" :
                          "bg-muted text-muted-foreground"
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Link to="/contact">
                          <Button variant="outline" size="sm" className="text-xs font-body uppercase tracking-wider">Enquire</Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Yield Calculator */}
          <div className="mt-16">
            <SectionHeading tag="Investment Calculator" title="Projected Returns" description="Estimate rental yields and capital appreciation based on property type and budget bracket." />
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="rounded-lg border border-border bg-card p-8 shadow-sm"
            >
              <div className="grid gap-6 sm:grid-cols-2 mb-8">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground font-body uppercase tracking-wider text-xs">Budget Range</label>
                  <select value={yieldBudget} onChange={(e) => setYieldBudget(e.target.value)}
                    className="flex h-10 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {Object.keys(yieldData).map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground font-body uppercase tracking-wider text-xs">Property Type</label>
                  <select value={yieldType} onChange={(e) => setYieldType(e.target.value)}
                    className="flex h-10 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {["Apartment", "Townhouse", "Penthouse", "Estate"].map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              {(() => {
                const data = yieldData[yieldBudget][yieldType];
                return (
                  <div className="grid gap-4 sm:grid-cols-4">
                    {[
                      { label: "Rental Yield", value: `${data.rental}%`, color: "text-accent" },
                      { label: "Capital Growth (5yr avg)", value: `${data.appreciation}%`, color: "text-foreground" },
                      { label: "Combined Return", value: `${(data.rental + data.appreciation).toFixed(1)}%`, color: "text-accent" },
                      { label: "Risk Profile", value: "Low-Medium", color: "text-muted-foreground" },
                    ].map((item, i) => (
                      <div key={i} className="rounded-lg bg-muted p-5 text-center">
                        <p className="text-[10px] text-muted-foreground font-body font-semibold uppercase tracking-[0.2em] mb-2">{item.label}</p>
                        <p className={`font-display text-2xl font-bold ${item.color}`}>{item.value}</p>
                      </div>
                    ))}
                  </div>
                );
              })()}
              <p className="mt-4 text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
                <Calculator className="h-3 w-3" /> Historical averages for prime central London. Past performance is not indicative of future results.
              </p>
            </motion.div>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <SectionHeading tag="FAQ" title="Common Questions" description="Everything you need to know about buying, selling, or investing with us." />
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="rounded-lg border border-border bg-card overflow-hidden"
            >
              <Accordion type="single" collapsible className="divide-y divide-border">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border-none">
                    <AccordionTrigger className="px-6 py-4 font-display font-semibold text-foreground text-left hover:no-underline hover:text-accent transition-colors">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Lands;
