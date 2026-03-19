import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const posts = [
  { id: 1, title: "London's Prime Property Market: 2025 Outlook", excerpt: "Expert analysis on pricing trends, buyer sentiment, and the neighbourhoods poised for exceptional growth in the year ahead.", category: "Market Insights", date: "Mar 2025", readTime: "5 min" },
  { id: 2, title: "The Art of Staging a £10M Home", excerpt: "How our design team transforms residences into aspirational spaces that captivate high-net-worth buyers and drive premium offers.", category: "Design", date: "Feb 2025", readTime: "7 min" },
  { id: 3, title: "Investing in London Real Estate as a Non-Resident", excerpt: "Tax considerations, financing options, and the strategic advantages of London property for international investors.", category: "Investment", date: "Feb 2025", readTime: "6 min" },
  { id: 4, title: "Mayfair vs Belgravia: The Definitive Comparison", excerpt: "Two of London's most prestigious addresses — we break down the lifestyle, investment profile, and hidden gems of each.", category: "Neighbourhoods", date: "Jan 2025", readTime: "5 min" },
  { id: 5, title: "New-Build vs Period: Which Commands Better Returns?", excerpt: "A data-driven analysis of capital appreciation, rental yields, and maintenance costs across London's property spectrum.", category: "Investment", date: "Jan 2025", readTime: "4 min" },
  { id: 6, title: "The Rise of Branded Residences in London", excerpt: "From Mandarin Oriental to Six Senses — how hotel-branded apartments are reshaping the ultra-prime market.", category: "Trends", date: "Dec 2024", readTime: "6 min" },
  { id: 7, title: "Client Story: From Manhattan to Mayfair", excerpt: "How we helped a Wall Street executive relocate his family to London, finding the perfect Mayfair townhouse in under six weeks.", category: "Stories", date: "Dec 2024", readTime: "8 min" },
  { id: 8, title: "Understanding Stamp Duty: A Buyer's Guide", excerpt: "A comprehensive breakdown of SDLT rates, surcharges for overseas buyers, and legitimate planning strategies.", category: "Legal", date: "Nov 2024", readTime: "7 min" },
  { id: 9, title: "The Cotswolds: London's Favourite Country Escape", excerpt: "Why the Cotswolds continues to attract London's elite — and the estates currently commanding the highest premiums.", category: "Country", date: "Nov 2024", readTime: "5 min" },
  { id: 10, title: "Edward Cavendish: On Building Belgravia & Partners", excerpt: "Our founder reflects on 17 years in London's luxury property market, the deals that shaped the firm, and what lies ahead.", category: "Profile", date: "Oct 2024", readTime: "6 min" },
];

const Blog = () => (
  <Layout>
    <section className="py-20">
      <div className="container">
        <SectionHeading tag="Journal" title="Insights & Commentary" description="Market intelligence, design inspiration, and expert analysis from London's luxury property landscape." />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.1 }}
              className="group flex flex-col rounded-lg border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="bg-earth-gradient p-8 flex items-center justify-center">
                <span className="font-display text-5xl font-bold text-primary-foreground/15">{String(post.id).padStart(2, "0")}</span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="rounded-sm bg-sage px-3 py-0.5 text-[10px] font-semibold text-sage-dark font-body uppercase tracking-wider">{post.category}</span>
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                  <span className="text-xs text-muted-foreground">· {post.readTime}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground group-hover:text-accent transition-colors">{post.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="mt-4 inline-block text-sm font-semibold text-foreground hover:text-accent font-body uppercase tracking-wider">Read More →</Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Blog;
