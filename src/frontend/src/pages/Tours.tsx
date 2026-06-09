import { SEOMeta } from "@/components/SEOMeta";
import { tours } from "@/data/tours";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function Tours() {
  return (
    <>
      <SEOMeta
        title="Sacred Journeys"
        description="Embark on spiritual pilgrimages across the Himalayas. Chardham, Kailash, Amarnath, and Hemkund Sahib yatras."
      />
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="flex items-baseline gap-4 mb-12">
          <h1 className="font-display text-6xl lg:text-8xl text-foreground">
            SACRED
          </h1>
          <h1 className="font-display text-6xl lg:text-8xl text-primary">
            JOURNEYS
          </h1>
        </div>
        <p className="font-serif text-xl text-muted-foreground italic mb-12 max-w-2xl">
          Spiritual pilgrimages that have drawn devotees to the Himalayas for
          millennia. Walk the paths of the gods.
        </p>
        <div className="grid grid-cols-2 gap-6">
          {tours.map((tour, i) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={`/tours/${tour.id}`}
                className="group flex bg-card border border-border hover:border-primary transition-colors overflow-hidden h-[280px]"
              >
                <div className="w-1/2 bg-muted relative">
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                </div>
                <div className="w-1/2 p-8 flex flex-col justify-center">
                  <h3 className="font-display text-3xl text-foreground group-hover:text-primary transition-colors">
                    {tour.name}
                  </h3>
                  <p className="font-serif text-sm text-muted-foreground italic mt-2">
                    {tour.tagline}
                  </p>
                  <div className="flex items-center gap-4 mt-4">
                    <span className="font-mono text-sm text-muted-foreground">
                      {tour.duration}
                    </span>
                    <span className="font-mono text-lg text-primary">
                      ₹{tour.price.toLocaleString()}
                    </span>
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
