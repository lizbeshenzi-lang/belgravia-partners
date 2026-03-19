import { motion } from "framer-motion";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  description?: string;
  center?: boolean;
}

const SectionHeading = ({ tag, title, description, center = true }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`mb-12 ${center ? "text-center" : ""}`}
  >
    {tag && (
      <span className="mb-3 inline-block rounded-sm bg-sage px-4 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-sage-dark">
        {tag}
      </span>
    )}
    <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">{title}</h2>
    {description && (
      <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-body">{description}</p>
    )}
  </motion.div>
);

export default SectionHeading;
