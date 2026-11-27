import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { buildWhatsAppUrl } from '../utils/commerce';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    "Hello DIMS GADGETS, I would like to inquire about a product."
  );

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DIMS GADGETS on WhatsApp"
      initial={{ opacity: 0, scale: 0.75, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 24, delay: 0.25 }}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-5 z-30 h-13 w-13 rounded-full bg-[#FF7900] hover:bg-[#E56B00] text-white ring-2 ring-white shadow-[0_12px_30px_rgba(255,121,0,0.45)] inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
    >
      <MessageCircle className="w-5 h-5" />
    </motion.a>
  );
}
