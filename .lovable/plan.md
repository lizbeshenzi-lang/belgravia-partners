
# Site Improvements Plan — Malynn Holdings

This plan focuses on high-impact, credit-efficient improvements across the entire site. All changes are UI/UX and frontend enhancements — no new database work required.

---

## 1. Floating WhatsApp Button (All Pages)

A persistent floating WhatsApp button that appears on every page, linking directly to a WhatsApp chat with the business number. This is the highest-ROI improvement for a Kenyan land company — WhatsApp is the primary business communication channel.

- Fixed bottom-right position, above the scroll-to-top button
- Pre-filled message: "Hi, I'm interested in leasing land at Malynn Holdings."
- Green WhatsApp brand color with a subtle pulse animation to draw attention

---

## 2. Google Maps Embed on Contact Page

Add an embedded map showing the Mutomo/Voo, Kitui East location on the Contact page. This builds trust and helps visitors understand where the land is.

- Embedded Google Maps iframe showing the Mutomo area
- Shown below the contact info cards

---

## 3. FAQ Section on the Lands Page

Prospects always have the same questions before booking. A well-crafted FAQ removes friction and reduces the need for calls.

Questions to include:
- How long is the lease term?
- Can I sublease or partner with someone?
- What crops are proven to work?
- Is there water/borehole access?
- How do I visit the site?
- What happens at the end of the lease?

Implementation: Accordion component (already installed via `@radix-ui/react-accordion`).

---

## 4. Testimonials / Social Proof Section (Homepage)

Add a testimonials carousel/grid section on the homepage between the Featured Paddocks and Blog Teaser. This significantly boosts conversion.

- 4–5 testimonials from fictional but realistic Kenyan investors (James K., Nairobi; Mary W., Mombasa, etc.)
- Star ratings
- The activity they invested in (ranching, beekeeping, etc.)
- Subtle card design with earthy styling

---

## 5. Individual Blog Post Pages

Currently, the Blog page only shows previews with no "Read More" destination — clicking "Read More →" goes nowhere (no route). This wastes all 10 blog articles.

- Create a `BlogPost.tsx` dynamic page at `/blog/:id`
- Add full article content for all 10 posts (already partially written in excerpts)
- Add a route in `App.tsx` for `/blog/:id`
- Make all "Read More" links functional

---

## 6. ROI Calculator on Lands/Activities Page

An interactive tool that lets prospects calculate their potential returns based on paddock size and activity type. This is extremely persuasive and highly shareable.

- Select paddock size (50/100/150/200 acres)
- Select activity (ranching, beekeeping, crops, hay)
- Shows: Annual cost, projected revenue, net profit, ROI %
- All calculations are frontend-only (no backend needed)

---

## Technical Details

| Change | Files Affected | Effort |
|---|---|---|
| WhatsApp button | `src/components/Layout.tsx` + new `WhatsAppButton.tsx` | Very low |
| Google Maps | `src/pages/Contact.tsx` | Very low |
| FAQ accordion | `src/pages/Lands.tsx` | Low |
| Testimonials | `src/pages/Index.tsx` | Low |
| Blog post pages | `src/pages/BlogPost.tsx` + `src/App.tsx` | Medium |
| ROI Calculator | `src/pages/Lands.tsx` or `src/pages/Activities.tsx` | Medium |

---

## Recommended Priority (Most Impact per Credit)

1. WhatsApp button — instant trust + lead generation
2. Testimonials — homepage conversion boost
3. Blog post pages — activates existing content
4. FAQ section — reduces sales friction
5. ROI calculator — highly persuasive tool
6. Google Maps — trust signal on contact page

All 6 improvements can be implemented in 1–2 messages. Approve to proceed with all of them, or select specific ones to prioritise.
