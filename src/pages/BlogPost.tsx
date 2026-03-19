import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

const posts: Record<string, { title: string; category: string; date: string; readTime: string; content: string[] }> = {
  "1": {
    title: "London's Prime Property Market: 2025 Outlook",
    category: "Market Insights", date: "March 2025", readTime: "5 min",
    content: [
      "London's prime property market enters 2025 with cautious optimism. After a period of adjustment following interest rate rises, pricing in core central London has stabilised, and transaction volumes are showing encouraging signs of recovery — particularly in the £5-15 million bracket.",
      "Mayfair continues to lead, with average prices per square foot reaching £2,850 for best-in-class stock. Belgravia and Knightsbridge follow closely, while Chelsea has seen a notable resurgence among younger buyers drawn by improved transport links and a vibrant cultural scene.",
      "International buyers remain the engine of prime London. Middle Eastern, South-East Asian, and North American purchasers account for over 55% of transactions above £10 million. The weak pound against the dollar and dirham has made London comparatively attractive versus New York, Monaco, and Dubai.",
      "New developments continue to deliver exceptional quality. The latest phases at Chelsea Barracks, One Grosvenor Square, and The OWO Residences by Raffles are setting new benchmarks for specification and amenity provision. Branded residences in particular command 25-35% premiums over unbranded equivalents.",
      "Looking ahead, we anticipate moderate price growth of 3-5% across prime central London in 2025, with stronger performance in best-in-class stock. Supply remains constrained — there are simply fewer Georgian townhouses and mansion flats available than there are qualified buyers seeking them.",
      "For investors, rental yields in prime London have improved significantly, now averaging 3.0-3.5% gross for well-located apartments. Combined with capital appreciation, total returns of 7-9% are achievable for carefully selected properties. Our investment team is available for detailed portfolio analysis.",
    ],
  },
  "2": {
    title: "The Art of Staging a £10M Home",
    category: "Design", date: "February 2025", readTime: "7 min",
    content: [
      "At the ultra-prime level, property staging is not about furniture placement — it is about storytelling. Every room must convey a lifestyle that the buyer aspires to inhabit. At Belgravia & Partners, our in-house design team approaches each staging project as a narrative exercise.",
      "The first principle is restraint. Ultra-high-net-worth buyers are accustomed to quality. They notice when staging is overdone. The palette should be neutral but warm — think Farrow & Ball's 'Elephant's Breath' and 'Purbeck Stone' rather than pure white. Texture comes from natural materials: linen, cashmere, marble, walnut.",
      "Lighting is the single most transformative element. We replace overhead fixtures with architectural lighting: recessed LEDs on dimmer circuits, table lamps from Porta Romana, and — where possible — restored period chandeliers. The goal is to create pools of warm light that draw the eye through the space.",
      "Art is essential but must be handled carefully. We partner with several London galleries to source investment-grade contemporary pieces on loan. The art should complement the architecture without competing with it. One bold abstract in a double-height reception room can transform the entire viewing experience.",
      "Kitchens and bathrooms sell homes at every price point, but at £10M+, they must be beyond reproach. If the existing kitchen is not to the highest standard, we often recommend a targeted refurbishment before going to market. A £80,000 kitchen renovation can add £200,000-400,000 to the achievable price.",
      "The proof is in the results. Properties staged by our design team sell for an average of 18% more than identical un-staged comparables, and sell 40% faster. In a market where carrying costs on a £10M property can exceed £25,000 per month, speed matters as much as price.",
    ],
  },
  "3": {
    title: "Investing in London Real Estate as a Non-Resident",
    category: "Investment", date: "February 2025", readTime: "6 min",
    content: [
      "London remains one of the world's most attractive cities for property investment. Political stability, rule of law, world-class education and healthcare, and deep liquidity in the property market combine to make it a cornerstone of international wealth preservation strategies.",
      "For non-resident buyers, the Stamp Duty Land Tax (SDLT) landscape requires careful navigation. Since April 2021, overseas buyers pay a 2% surcharge on top of standard SDLT rates. On a £5 million purchase, this amounts to an additional £100,000. However, this surcharge can be reclaimed if the buyer becomes UK tax-resident within 12 months of completion.",
      "Financing is readily available for international purchasers. Several UK private banks and international lenders offer mortgages to non-residents at competitive rates, typically requiring 35-40% deposits. Our finance advisory partners can secure indicative terms within 48 hours of application.",
      "The corporate ownership route — purchasing through a company structure — has become less attractive following the Annual Tax on Enveloped Dwellings (ATED) and extension of Capital Gains Tax to non-residents. Most advisors now recommend personal ownership for residential investment.",
      "Currency strategy is often overlooked but can significantly impact returns. A US dollar-denominated buyer purchasing at today's GBP/USD rate effectively receives a 15% discount compared to the 2014 peak. We work with specialist FX providers who offer forward contracts to lock in favourable rates.",
      "Belgravia & Partners assists international clients from initial search through to post-completion management. Our team speaks Mandarin, Arabic, French, and Russian, and we maintain active relationships with tax advisors, immigration lawyers, and relocation specialists across all major source markets.",
    ],
  },
  "4": {
    title: "Mayfair vs Belgravia: The Definitive Comparison",
    category: "Neighbourhoods", date: "January 2025", readTime: "5 min",
    content: [
      "The eternal question for prime London buyers: Mayfair or Belgravia? Both sit firmly in the top tier of global residential addresses, yet each offers a fundamentally different lifestyle proposition.",
      "Mayfair is the more dynamic of the two. Its grid of streets between Park Lane and Regent Street pulses with world-class restaurants (The Connaught Grill, Scott's, Sexy Fish), private members' clubs (Annabel's, The Arts Club), and luxury retail (Mount Street's boutiques rival Bond Street for exclusivity).",
      "Belgravia offers a quieter, more residential character. The grand stucco-fronted terraces of Eaton Square and Chester Square provide some of London's most impressive period architecture. Garden squares are private, maintained by the Grosvenor Estate, and the community feel is more pronounced.",
      "On pricing, Mayfair leads by approximately 10-15% on a per-square-foot basis. The best Mayfair addresses (Carlos Place, South Audley Street, Hill Street) command £3,000-4,000/sq ft, while equivalent Belgravia streets achieve £2,500-3,500/sq ft.",
      "For families, Belgravia has the edge: proximity to excellent schools (Thomas's Battersea, Hill House), larger garden squares for children, and a quieter street environment. Mayfair suits a more social buyer — one who values being at the centre of London's cultural and culinary scene.",
      "Our advice? Visit both on a Saturday morning and a Wednesday evening. The character of each neighbourhood shifts dramatically between weekday and weekend, and the right choice depends entirely on which rhythm matches your lifestyle.",
    ],
  },
  "5": {
    title: "New-Build vs Period: Which Commands Better Returns?",
    category: "Investment", date: "January 2025", readTime: "4 min",
    content: [
      "The new-build versus period debate is one of the most common questions we receive from investment clients. The answer, as with most things in property, depends on your priorities: yield, growth, liquidity, or personal enjoyment.",
      "New-build apartments in prime London — particularly branded residences — command strong rental demand from corporate tenants and international professionals. The specification (underfloor heating, integrated smart home systems, communal gyms and pools) appeals to the modern tenant who values convenience.",
      "Period properties — Georgian townhouses, Victorian mansion flats, Edwardian villas — have historically outperformed new-builds in capital appreciation. The supply is finite (no one is building new Georgian terraces), and the character, ceiling heights, and architectural detail cannot be replicated.",
      "Our data shows that over a 10-year holding period, best-in-class period properties in prime central London have appreciated by 55-70%, while new-build equivalents have achieved 35-50%. The gap narrows in emerging areas where new-build regeneration creates entirely new neighbourhoods.",
      "Maintenance costs are higher for period properties — typically £15-25 per square foot per annum versus £8-15 for new-builds. Service charges in full-amenity new developments can offset this advantage, however, with charges of £8-12/sq ft on top of ground rent.",
    ],
  },
  "6": {
    title: "The Rise of Branded Residences in London",
    category: "Trends", date: "December 2024", readTime: "6 min",
    content: [
      "Branded residences have emerged as the fastest-growing segment of London's ultra-prime market. Properties carrying the imprimatur of a luxury hospitality brand — Four Seasons, Mandarin Oriental, Aman, Six Senses — command premiums of 25-35% over comparable unbranded stock.",
      "The appeal is multifaceted: hotel-standard concierge services, maintained common areas of extraordinary quality, access to spa and dining facilities, and — crucially — the assurance of consistent building management to the brand's global standards.",
      "One Grosvenor Square by Aman set a new benchmark when apartments sold for over £4,500 per square foot. The OWO Residences by Raffles in Whitehall achieved similar premiums, proving that buyers will pay substantially for the right brand association in the right location.",
      "For investors, branded residences offer a compelling proposition: higher rental yields (corporate tenants value the hotel services), stronger resale demand, and lower management burden. The brand's reputation acts as a quality guarantee that de-risks the purchase.",
      "The pipeline is strong. Upcoming branded projects in London include Peninsula Residences (under construction), Rosewood at The Chancery (Holborn), and Six Senses London (dates TBC). Competition for the best units begins well before public launch.",
      "Belgravia & Partners has priority access to several upcoming branded residence launches. Contact our new developments team to register interest and receive pre-launch pricing.",
    ],
  },
  "7": {
    title: "Client Story: From Manhattan to Mayfair",
    category: "Stories", date: "December 2024", readTime: "8 min",
    content: [
      "When David and Sarah Chen approached us in early 2024, they had a clear brief but a tight timeline. David's hedge fund was relocating its European headquarters from New York to London, and the family needed to be settled before the September school term.",
      "Their requirements were specific: a lateral apartment or townhouse in Mayfair or Belgravia with at least 4,000 square feet, a private garden or terrace, proximity to an outstanding prep school for their two children, and — critically — move-in condition with no renovation required.",
      "Our advisory team presented twelve properties within the first week, drawn from both on-market and off-market sources. After five viewings over a single weekend, the Chens identified a Grade II listed townhouse on a quiet Mayfair street that had been discreetly marketed through our vendor network.",
      "The property — a five-bedroom, 5,200 sq ft house with a south-facing garden, double garage (a Mayfair rarity), and interior design by a former Creative Director of Ralph Lauren Home — exceeded every criterion. Crucially, it was within walking distance of Thomas's Battersea's Mayfair feeder school.",
      "Negotiation was swift. The vendor, a departing diplomat, valued certainty and discretion over maximum price. We secured the property at 6% below the guide price with a six-week completion timeline, coordinating with the Chens' US attorney, London solicitor, and private bank simultaneously.",
      "David later told us: 'In New York, buying a townhouse takes six months minimum. Belgravia & Partners found us the perfect home in two weeks and completed in six. The children started school on time, and Sarah says the garden is the best room in the house.' The Chens are now registered for their next property — a country retreat in Oxfordshire.",
    ],
  },
  "8": {
    title: "Understanding Stamp Duty: A Buyer's Guide",
    category: "Legal", date: "November 2024", readTime: "7 min",
    content: [
      "Stamp Duty Land Tax (SDLT) is the single largest transaction cost in a prime London property purchase, and understanding its structure is essential for effective financial planning. Here we provide a comprehensive overview of the current regime.",
      "The standard SDLT rates (as of 2024/25) are: 0% on the first £250,000; 5% on £250,001-£925,000; 10% on £925,001-£1,500,000; and 12% on amounts above £1,500,000. On a £5 million property, total SDLT is £461,250.",
      "Additional property surcharge: buyers who already own a residential property (anywhere in the world) pay an additional 3% on the entire purchase price. This increases the SDLT on a £5M second home to £611,250. First-time buyers are exempt from this surcharge.",
      "Non-UK resident surcharge: since April 2021, buyers who are not UK tax-resident pay a further 2% surcharge. Combined with the additional property rate, a non-resident buying a £5M second home pays £711,250 in SDLT. However, the 2% can be reclaimed if the buyer becomes UK-resident within 12 months.",
      "Corporate purchasers face the most punitive regime: a flat 15% SDLT rate on properties above £500,000 purchased through a company structure, plus Annual Tax on Enveloped Dwellings (ATED) charges of up to £269,450 per annum for the highest-value properties.",
      "SDLT planning is legitimate and widely practiced. Strategies include purchasing as a first-time buyer where applicable, timing completion to manage tax residency, and structuring purchases to separate fixtures and chattels (which are SDLT-exempt) from the property price. Our tax advisory partners provide bespoke guidance as part of every instruction.",
    ],
  },
  "9": {
    title: "The Cotswolds: London's Favourite Country Escape",
    category: "Country", date: "November 2024", readTime: "5 min",
    content: [
      "For centuries, the Cotswolds has been the country retreat of choice for London's elite. The combination of honey-coloured stone villages, rolling hills, Michelin-starred dining, and — crucially — proximity to London (90 minutes by car, 75 minutes by train from Paddington) makes it irresistible.",
      "Post-pandemic demand has created a structural shift in the Cotswolds market. Properties that would have attracted £2-3 million in 2019 now command £3.5-5 million, driven by buyers who can now work from home several days per week and no longer need to live within commuting distance.",
      "The hotspots have evolved. While Burford, Stow-on-the-Wold, and Chipping Norton remain blue-chip, younger buyers are increasingly drawn to Tetbury (near Highgrove), Cirencester, and the villages around Daylesford, where Bamford's wellness empire has created a magnetic lifestyle cluster.",
      "Equestrian properties command exceptional premiums. A Grade II listed manor with 50 acres, stabling for 8 horses, and an all-weather arena can reach £8-12 million in sought-after parishes near Cheltenham or Badminton. The supply of these properties is measured in single digits per year.",
      "For London families, the Cotswolds offers outstanding education: Cheltenham College, Cheltenham Ladies' College, Dean Close, and numerous excellent prep schools. Many families maintain a London flat for weekday use while basing the family in the country full-time.",
      "Belgravia & Partners' country estates division covers the Cotswolds comprehensively. We maintain relationships with every significant estate agent in the region and access off-market stock through our vendor network. Contact our country team for a confidential discussion.",
    ],
  },
  "10": {
    title: "Edward Cavendish: On Building Belgravia & Partners",
    category: "Profile", date: "October 2024", readTime: "6 min",
    content: [
      "Edward Cavendish grew up in a terraced house in Fulham — long before it became one of London's most desirable family neighbourhoods. His parents were both teachers. Property was not the family business; it was, however, his obsession from an uncomfortably young age.",
      "After reading Land Economy at Cambridge and qualifying as a Chartered Surveyor, Edward spent eight years at Knight Frank's prime residential division, rising to Associate Director. It was there he learned the mechanics of the market — but also identified what he felt was missing.",
      "'The big agencies are extraordinarily good at what they do, but scale necessarily dilutes the personal touch. I wanted to build something where every client felt like the only client — where the person who showed you the property was the same person who negotiated the deal and called you six months later to check the boiler was working.'",
      "Belgravia & Partners launched in 2008 — spectacularly bad timing, in retrospect, as the financial crisis hit months later. But the downturn proved the concept: clients who needed discretion, honesty, and genuine market expertise during the most challenging market in a generation found exactly that.",
      "Seventeen years later, the firm has facilitated over £2.4 billion in transactions, maintains a team of twelve, and deliberately resists the temptation to scale further. 'We could be bigger. We choose not to be. Every new client means one of us has less time for existing clients, and that's a trade-off I'm not willing to make.'",
      "Edward lives in Pimlico with his wife and three children, supports Fulham FC (still), and spends weekends in the South Downs. When asked about the future, he smiles: 'London will always need homes that inspire. Our job is to make the introduction — the right home, the right person, the right time.'",
    ],
  },
};

const BlogPost = () => {
  const { id } = useParams();
  const post = posts[id || ""];

  if (!post) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground">Article Not Found</h1>
          <p className="mt-4 text-muted-foreground">The article you're looking for doesn't exist.</p>
          <Link to="/blog"><Button className="mt-6 bg-primary text-primary-foreground">Back to Journal</Button></Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="py-20">
        <div className="container max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 font-body uppercase tracking-wider">
            <ArrowLeft className="h-4 w-4" /> Back to Journal
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1 rounded-sm bg-sage px-3 py-1 text-[10px] font-semibold text-sage-dark font-body uppercase tracking-wider">
                <Tag className="h-3 w-3" /> {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" /> {post.readTime} read
              </span>
              <span className="text-xs text-muted-foreground">{post.date}</span>
            </div>

            <h1 className="font-display text-3xl font-bold text-foreground md:text-5xl leading-tight">{post.title}</h1>

            <div className="mt-10 space-y-6">
              {post.content.map((para, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed text-lg">{para}</p>
              ))}
            </div>

            <div className="mt-12 rounded-lg bg-earth-gradient p-8 text-center">
              <h3 className="font-display text-xl font-bold text-primary-foreground">Ready to Discuss Your Requirements?</h3>
              <p className="mt-2 text-primary-foreground/70 text-sm">Our advisory team is available for a confidential consultation.</p>
              <Link to="/contact">
                <Button className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90 font-body font-semibold text-xs uppercase tracking-wider">
                  Book Consultation
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </article>
    </Layout>
  );
};

export default BlogPost;
