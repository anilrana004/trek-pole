import { gsap } from "gsap";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const washRef = useRef<HTMLDivElement>(null);
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (hasRunRef.current) {
      const wash = washRef.current;
      if (!wash) return;

      const tl = gsap.timeline();
      tl.set(wash, { transformOrigin: "left center", scaleX: 0, opacity: 1 });
      tl.to(wash, {
        scaleX: 1,
        duration: 0.4,
        ease: "power2.inOut",
      });
      tl.set(wash, { transformOrigin: "right center" });
      tl.to(wash, {
        scaleX: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });
      tl.set(wash, { opacity: 0 });

      return () => {
        tl.kill();
      };
    }
    hasRunRef.current = true;
  }, []);

  return (
    <>
      <div
        ref={washRef}
        className="fixed inset-0 z-[100] pointer-events-none"
        style={{
          background: "rgba(232, 84, 26, 0.15)",
          opacity: 0,
        }}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
