"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { PHONE, whatsappLink } from "@/lib/utils";

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-5 left-5 z-40 flex flex-col gap-3"
        >
          <a
            href={whatsappLink(
              "سلام، از وب‌سایت پیشتاز هستم؛ برای مشاوره و استعلام قیمت پیام می‌دهم."
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="گفتگوی فوری در واتساپ"
            title="گفتگوی فوری در واتساپ"
            className="grid size-14 place-items-center rounded-2xl bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition-transform hover:scale-105"
          >
            <MessageCircle className="size-7" />
          </a>
          <a
            href={`tel:${PHONE}`}
            aria-label="تماس سریع تلفنی"
            title="تماس سریع تلفنی"
            className="grid size-14 place-items-center rounded-2xl bg-accent-500 text-ink-950 shadow-xl shadow-accent-500/30 transition-transform hover:scale-105"
          >
            <Phone className="size-7" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
