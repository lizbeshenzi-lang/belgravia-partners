import { motion } from "framer-motion";
import { Award, Shield, Target, Users } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroLondon from "@/assets/hero-london.jpg";

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
      <img src={heroLondon} alt="London skyline" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative z-10 container flex h-full items-center">
        <div>
          <span className="mb-3 inline-block bg-accent/10 border border-accent/30 px-5 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-primary-foreground">
            About Us
          </span>
          <h1 className="font-display text-4xl font-bold text-primary-foreground md:text-6xl">Our Story</h1>
        </div>
      </div>
    </section>

    {/* Overview */}
    <section className="py-20">
      <div className="container max-w-4xl">
        <SectionHeading tag="Who We Are" title="Belgravia & Partners" />
        <div className="prose max-w-none text-muted-foreground space-y-4 text-lg leading-relaxed">
          <p>
            Founded in 2008, Belgravia & Partners is a boutique property advisory firm specialising in <strong className="text-foreground">prime central London real estate</strong>. We serve a distinguished clientele of high-net-worth individuals, family offices, and international investors seeking exceptional residential properties.
          </p>
          <p>
            Our philosophy is rooted in discretion, expertise, and an unwavering commitment to quality. <em className="text-accent font-semibold">"Where Distinction Meets Home"</em> — we believe that finding the right property is not just a transaction, but a deeply personal journey.
          </p>
          <p>
            From Georgian townhouses in Mayfair to contemporary penthouses overlooking the Thames, every property we represent has been personally vetted for architectural merit, location quality, and long-term value. Our off-market portfolio gives clients access to residences that never appear on public listings.
          </p>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-muted">
      <div className="container">
        <SectionHeading tag="Our Ethos" title="What Sets Us Apart" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Shield, title: "Absolute Discretion", desc: "Every client relationship is handled with the utmost confidentiality and care." },
            { icon: Target, title: "Market Expertise", desc: "17 years of deep knowledge across every prime London postcode." },
            { icon: Award, title: "Proven Track Record", desc: "Over £2.4 billion in completed transactions for satisfied clients." },
            { icon: Users, title: "Personal Service", desc: "A dedicated advisor for every client — no call centres, no handoffs." },
          ].map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-lg bg-card p-6 border border-border shadow-sm text-center">
              <v.icon className="mx-auto mb-4 h-10 w-10 text-accent" />
              <h3 className="font-display text-lg font-bold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Founder */}
    <section className="py-20">
      <div className="container max-w-4xl">
        <SectionHeading tag="Leadership" title="Meet the Founder" />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-lg bg-earth-gradient p-8 md:p-12 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary-foreground/15 border-2 border-primary-foreground/25">
            <span className="font-display text-3xl font-bold text-primary-foreground">EC</span>
          </div>
          <h3 className="font-display text-2xl font-bold text-primary-foreground">Edward Cavendish</h3>
          <p className="mt-1 text-primary-foreground/60 font-body uppercase tracking-wider text-sm">Founder & Managing Director</p>
          <p className="mx-auto mt-6 max-w-2xl text-primary-foreground/75 leading-relaxed">
            With over two decades navigating London's prime property market, Edward Cavendish founded Belgravia & Partners to offer a more personal, knowledgeable alternative to the corporate estate agency model. A graduate of the Royal Institution of Chartered Surveyors and former director at Knight Frank, Edward's philosophy centres on one principle: <em>"The right home finds the right person — our job is to make the introduction."</em>
          </p>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default About;
