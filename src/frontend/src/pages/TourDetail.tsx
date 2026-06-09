import { SEOMeta } from "@/components/SEOMeta";
import { getTourBySlug } from "@/data/tours";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export default function TourDetail() {
  const { slug } = useParams<{ slug: string }>();
  const tour = slug ? getTourBySlug(slug) : undefined;
  const [activeTab, setActiveTab] = useState("overview");

  if (!tour) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-4xl text-foreground">
          Tour Not Found
        </h1>
        <Link to="/tours" className="text-primary mt-4 inline-block">
          ← Back to all tours
        </Link>
      </div>
    );
  }

  const tabs = [
    "overview",
    "itinerary",
    "inclusions",
    "batches",
    "reviews",
    "faqs",
  ];

  return (
    <>
      <SEOMeta title={tour.name} description={tour.description.slice(0, 160)} />
      <section className="relative min-h-[60vh] bg-muted flex items-end">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="relative z-10 px-8 py-12 max-w-7xl mx-auto w-full">
          <p className="font-serif text-lg text-primary italic mb-2">
            {tour.tagline}
          </p>
          <h1 className="font-display text-6xl lg:text-8xl text-foreground">
            {tour.name}
          </h1>
          <div className="flex items-center gap-6 mt-4">
            <span className="font-mono text-sm text-muted-foreground">
              {tour.duration}
            </span>
            <span className="font-mono text-xl text-primary">
              ₹{tour.price.toLocaleString()}
            </span>
          </div>
        </div>
      </section>

      <div className="flex max-w-7xl mx-auto">
        <aside className="w-60 sticky top-36 h-fit py-8 px-4 border-r border-border">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-4 py-2 font-mono text-sm capitalize transition-colors ${
                  activeTab === tab
                    ? "text-primary border-l-4 border-primary bg-primary/5 font-display text-base"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </aside>

        <div className="flex-1 py-8 px-12">
          {activeTab === "overview" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="prose prose-lg max-w-3xl">
                <p className="text-foreground">{tour.description}</p>
              </div>
              <h3 className="font-display text-3xl text-foreground mt-12 mb-6">
                HIGHLIGHTS
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {tour.highlights.map((h, i) => (
                  <div
                    key={`highlight-${h.slice(0, 20).replace(/\s+/g, "-")}-${i}`}
                    className="flex items-start gap-2"
                  >
                    <span className="text-primary mt-1">▸</span>
                    <p className="text-foreground">{h}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "itinerary" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative"
            >
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />
              {tour.itinerary.map((day, i) => (
                <motion.div
                  key={day.day}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative flex ${i % 2 === 0 ? "justify-start" : "justify-end"} mb-8`}
                >
                  <div className="w-[45%] bg-card border border-border rounded-xl p-6 relative">
                    <div
                      className={`absolute top-6 ${i % 2 === 0 ? "-right-[calc(10%+12px)]" : "-left-[calc(10%+12px)]"} w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display`}
                    >
                      {day.day}
                    </div>
                    <h4 className="font-serif text-lg text-foreground mb-2">
                      {day.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {day.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "inclusions" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-2 gap-8"
            >
              <div>
                <h3 className="font-display text-2xl text-foreground mb-4">
                  INCLUDED
                </h3>
                <ul className="space-y-2">
                  {tour.inclusions.map((item, i) => (
                    <li
                      key={`inclusion-${item.slice(0, 20).replace(/\s+/g, "-")}-${i}`}
                      className="flex items-center gap-2 text-foreground"
                    >
                      <span className="text-primary">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-2xl text-foreground mb-4">
                  NOT INCLUDED
                </h3>
                <ul className="space-y-2">
                  {tour.exclusions.map((item, i) => (
                    <li
                      key={`exclusion-${item.slice(0, 20).replace(/\s+/g, "-")}-${i}`}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <span>×</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === "batches" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="font-display text-3xl text-foreground mb-6">
                UPCOMING BATCHES
              </h3>
              <div className="space-y-4">
                {tour.batches.map((batch, i) => (
                  <div
                    key={`batch-${batch.date.replace(/\s+/g, "-")}-${i}`}
                    className="flex items-center justify-between p-6 bg-card border border-border rounded-lg"
                  >
                    <div>
                      <p className="font-mono text-lg text-foreground">
                        {batch.date}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {batch.seats} seats available
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xl text-primary">
                        ₹{batch.price.toLocaleString()}
                      </span>
                      <Link
                        to={`/book/${tour.id}?batch=${batch.date}`}
                        className="px-6 py-2 bg-primary text-primary-foreground font-display text-sm"
                      >
                        BOOK
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "reviews" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="font-display text-3xl text-foreground mb-6">
                REVIEWS
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {tour.reviews.map((review, i) => (
                  <div
                    key={`review-${review.name.replace(/\s+/g, "-")}-${i}`}
                    className="p-6 bg-card border border-border rounded-lg"
                  >
                    <p className="text-foreground mb-3">{review.text}</p>
                    <p className="font-mono text-sm text-muted-foreground">
                      — {review.name}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "faqs" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="font-display text-3xl text-foreground mb-6">
                FAQs
              </h3>
              <div className="space-y-4">
                {tour.faqs.map((faq, i) => (
                  <details
                    key={`faq-${faq.question.slice(0, 20).replace(/\s+/g, "-")}-${i}`}
                    className="group border border-border rounded-lg"
                  >
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <span className="font-medium text-foreground">
                        {faq.question}
                      </span>
                      <ChevronDown className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="px-6 pb-6 text-muted-foreground">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
