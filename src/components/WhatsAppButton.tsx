import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="tel:+442071234567"
    aria-label="Call us"
    className="fixed bottom-24 right-6 z-50"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 300 }}
      className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent shadow-lg"
    >
      <span className="absolute inset-0 rounded-full animate-ping opacity-20 bg-accent" />
      <Phone className="h-6 w-6 text-accent-foreground" />
    </motion.div>
  </a>
);

export default WhatsAppButton;
