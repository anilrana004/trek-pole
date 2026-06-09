import { SEOMeta } from "@/components/SEOMeta";
import { TREKS as treks } from "@/data/treks";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function Treks() {
  return (
    <>
      <SEOMeta
        title="All Treks"
        description="Explore all 14 legendary Himalayan treks with Trek Pole. From easy meadows to extreme high-altitude passes."
      />
      <div className="max-w-7xl mx-auto px-8 py-20">
        <p className="font-display text-sm tracking-[8px] text-primary mb-2">
          THE HIMALAYAN COLLECTION
        </p>
        <h1 className="font-display text-6xl lg:text-8xl text-foreground mb-4">
          14 LEGENDARY TRAILS
        </h1>
        <p className="font-serif text-xl text-muted-foreground italic mb-12">
          From gentle meadows to extreme high-altitude passes — find your
          perfect Himalayan adventure.
        </p>
        <div className="space-y-0">
          {treks.map((trek, i) => (
            <motion.div
              key={trek.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link
                to={`/treks/${trek.id}`}
                className={`group flex h-[200px] border-b border-border hover:bg-primary transition-colors duration-300 ${
                  i % 2 === 0 ? "bg-background" : "bg-muted/30"
                }`}
                data-ocid={`trek.item.${i + 1}`}
              >
                <div className="w-[40%] bg-muted relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                </div>
                <div className="w-[60%] flex items-center px-8 relative border-l-4 border-primary">
                  <span className="absolute right-8 top-4 font-mono text-xs bg-card px-3 py-1 rounded-full">
                    {trek.batches[0]?.seats || 8} seats left
                  </span>
                  <div>
                    <span className="font-display text-[100px] text-border absolute -left-4 top-1/2 -translate-y-1/2 opacity-50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-4xl text-foreground group-hover:text-primary-foreground transition-colors relative z-10">
                      {trek.name}
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/70 transition-colors mt-2">
                      {trek.altitude} · {trek.duration} · {trek.base} ·{" "}
                      {trek.difficulty}
                    </p>
                    <p className="font-serif text-sm text-muted-foreground group-hover:text-primary-foreground/80 transition-colors mt-2 italic max-w-md">
                      {trek.tagline}
                    </p>
                    <div className="flex items-center gap-4 mt-4">
                      <span className="font-mono text-lg text-primary group-hover:text-primary-foreground transition-colors">
                        ₹{trek.price.toLocaleString()}
                      </span>
                      <span className="text-primary group-hover:text-primary-foreground transition-colors flex items-center gap-1">
                        EXPLORE <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
