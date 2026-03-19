import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", acres: "3-5M", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from("site_visit_bookings").insert({
        name: form.name,
        email: form.email,
        phone: form.phone,
        preferred_date: form.date || null,
        acres: form.acres,
        message: form.message || null,
      });

      if (error) throw error;

      supabase.functions.invoke("send-booking-notification", {
        body: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          preferred_date: form.date || null,
          acres: form.acres,
          message: form.message || null,
        },
      }).catch(console.error);

      toast({ title: "Enquiry Submitted", description: "A member of our advisory team will be in touch within 24 hours." });
      setForm({ name: "", email: "", phone: "", date: "", acres: "3-5M", message: "" });
    } catch (err) {
      console.error("Booking error:", err);
      toast({ title: "Submission Failed", description: "Please try again or contact us directly.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionHeading tag="Get in Touch" title="Book a Consultation" description="Arrange a private consultation with one of our senior property advisors." />

          <div className="grid gap-12 lg:grid-cols-5">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="rounded-lg border border-border bg-card p-8 shadow-sm space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground font-body uppercase tracking-wider">Full Name *</label>
                    <Input placeholder="James Harrington" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground font-body uppercase tracking-wider">Email *</label>
                    <Input type="email" placeholder="james@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground font-body uppercase tracking-wider">Phone *</label>
                    <Input type="tel" placeholder="+44 7700 900 123" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-foreground font-body uppercase tracking-wider">Preferred Date</label>
                    <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-foreground font-body uppercase tracking-wider">Budget Range</label>
                  <select
                    value={form.acres}
                    onChange={(e) => setForm({ ...form, acres: e.target.value })}
                    className="flex h-10 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="1-3M">£1M – £3M</option>
                    <option value="3-5M">£3M – £5M</option>
                    <option value="5-10M">£5M – £10M</option>
                    <option value="10M+">£10M+</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-foreground font-body uppercase tracking-wider">Message</label>
                  <Textarea placeholder="Tell us about your property requirements, preferred areas, timeline..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} />
                </div>
                <Button type="submit" size="lg" disabled={submitting} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-bold text-xs uppercase tracking-wider gap-2">
                  <Send className="h-4 w-4" /> {submitting ? "Submitting…" : "Submit Enquiry"}
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2 space-y-6">
              <div className="rounded-lg bg-earth-gradient p-8 text-primary-foreground">
                <h3 className="font-display text-xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-5">
                  <a href="tel:+442071234567" className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    <Phone className="h-5 w-5" /> <span>+44 20 7123 4567</span>
                  </a>
                  <a href="mailto:enquiries@belgraviapartners.com" className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    <Mail className="h-5 w-5" /> <span>enquiries@belgraviapartners.com</span>
                  </a>
                  <div className="flex items-start gap-3 text-primary-foreground/80">
                    <MapPin className="h-5 w-5 mt-0.5 shrink-0" /> <span>14 Eaton Square, Belgravia, London SW1W 9DH</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="h-6 w-6 text-accent" />
                  <h3 className="font-display text-lg font-bold text-foreground">Office Hours</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Monday – Friday: 9:00 AM – 6:00 PM</li>
                  <li>• Saturday: 10:00 AM – 4:00 PM (by appointment)</li>
                  <li>• Sunday: Closed</li>
                  <li>• After-hours viewings available on request</li>
                  <li>• International clients: virtual consultations via Zoom</li>
                </ul>
              </div>

              <div className="rounded-lg bg-sage p-6 text-center">
                <p className="font-display text-lg font-bold text-foreground italic">"The ache for home lives in all of us."</p>
                <p className="mt-2 text-sm text-muted-foreground">— Maya Angelou</p>
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-12 rounded-lg overflow-hidden border border-border shadow-sm"
          >
            <div className="bg-muted px-6 py-4 border-b border-border">
              <p className="font-body font-semibold text-foreground text-sm">📍 Belgravia, London SW1</p>
              <p className="text-xs text-muted-foreground mt-0.5">14 Eaton Square — Our Offices</p>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484.016!2d-0.152!3d51.497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876053e3b3b4c53%3A0x8e1e2e4e4e4e4e4e!2sEaton+Square%2C+London+SW1W!5e0!3m2!1sen!2suk!4v1700000000000"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Belgravia & Partners — Eaton Square, London"
            />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
