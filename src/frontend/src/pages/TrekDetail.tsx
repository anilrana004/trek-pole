import ElevationChart from "@/components/ElevationChart";
import { SEOMeta } from "@/components/SEOMeta";
import TrekMapbox from "@/components/TrekMapbox";
import { TREK_GEO_DATA } from "@/data/trekGeoData";
import { getTrekBySlug } from "@/data/treks";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Gauge,
  MapPin,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export default function TrekDetail() {
  const { slug } = useParams<{ slug: string }>();
  const trek = slug ? getTrekBySlug(slug) : undefined;
  const [activeTab, setActiveTab] = useState("overview");

  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const itineraryRef = useRef<HTMLDivElement>(null);
  const trustBarRef = useRef<HTMLDivElement>(null);
  const headingRefs = useRef<(HTMLElement | null)[]>([]);

  const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!isDesktop || prefersReduced) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);

    // Hero title SplitText char reveal on mount
    if (heroTitleRef.current) {
      const split = new SplitText(heroTitleRef.current, { type: "chars" });
      gsap.fromTo(
        split.chars,
        { clipPath: "inset(100% 0 0 0)", y: 40 },
        {
          clipPath: "inset(0% 0 0 0)",
          y: 0,
          stagger: 0.015,
          duration: 0.7,
          ease: "power4.out",
        },
      );
    }

    return () => {
      for (const t of ScrollTrigger.getAll()) {
        t.kill();
      }
    };
  }, [isDesktop, prefersReduced]);

  useEffect(() => {
    if (!isDesktop || prefersReduced) return;
    if (activeTab !== "itinerary") return;
    gsap.registerPlugin(ScrollTrigger);

    const cards = itineraryRef.current?.querySelectorAll(
      "[data-itinerary-card]",
    );
    if (!cards) return;

    const tweens: gsap.core.Tween[] = [];
    for (const [i, card] of Array.from(cards).entries()) {
      const fromX = i % 2 === 0 ? -80 : 80;
      const tween = gsap.fromTo(
        card,
        { x: fromX, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
          },
        },
      );
      tweens.push(tween);
    }

    return () => {
      for (const t of tweens) {
        t.kill();
      }
      for (const t of ScrollTrigger.getAll()) {
        t.kill();
      }
    };
  }, [activeTab, isDesktop, prefersReduced]);

  useEffect(() => {
    if (!isDesktop || prefersReduced) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const splits: SplitText[] = [];
    for (const el of headingRefs.current) {
      if (!el) return;
      const split = new SplitText(el, { type: "words" });
      splits.push(split);
      gsap.fromTo(
        split.words,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        },
      );
    }

    return () => {
      for (const s of splits) {
        s.revert();
      }
      for (const t of ScrollTrigger.getAll()) {
        t.kill();
      }
    };
  }, [isDesktop, prefersReduced]);

  useEffect(() => {
    if (!isDesktop || prefersReduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const items = trustBarRef.current?.querySelectorAll("[data-trust-item]");
    if (!items || items.length === 0) return;

    const tween = gsap.fromTo(
      items,
      { x: -20, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: trustBarRef.current,
          start: "top 90%",
        },
      },
    );

    return () => {
      tween.kill();
      for (const t of ScrollTrigger.getAll()) {
        t.kill();
      }
    };
  }, [isDesktop, prefersReduced]);

  if (!trek) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-4xl text-foreground">
          Trek Not Found
        </h1>
        <Link to="/treks" className="text-primary mt-4 inline-block">
          ← Back to all treks
        </Link>
      </div>
    );
  }

  const tabs = [
    "overview",
    "itinerary",
    "inclusions",
    "batches",
    "photos",
    "video",
    "map",
    "weather",
    "reviews",
    "gear",
    "permits",
    "faqs",
  ];

  return (
    <>
      <SEOMeta
        title={trek.name}
        description={trek.overview.slice(0, 160)}
        image={trek.image}
      />

      {/* Hero */}
      <section className="relative min-h-[80vh] flex">
        <div className="w-[70%] bg-muted relative">
          <div className="absolute bottom-8 left-8 bg-card/90 backdrop-blur-sm px-4 py-3 rounded">
            <p className="font-mono text-xs text-foreground">
              LIVE: {trek.base} · Trail Open
            </p>
          </div>
        </div>
        <div className="w-[30%] flex flex-col justify-center px-8 bg-background">
          <p className="font-serif text-lg text-primary italic mb-2">
            {trek.tagline}
          </p>
          <h1
            ref={heroTitleRef}
            className="font-display text-5xl lg:text-7xl text-foreground leading-none mb-6"
          >
            {trek.name}
          </h1>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-mono text-sm">{trek.altitude}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span className="font-mono text-sm">{trek.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-primary" />
              <span className="font-mono text-sm">{trek.difficulty}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-primary" />
              <span className="font-mono text-sm">{trek.rating}★</span>
            </div>
          </div>
          <Link
            to={`/book/${trek.id}`}
            className="block w-full py-4 bg-primary text-primary-foreground font-display text-center tracking-wider hover:bg-primary/90 transition-colors mb-3"
            data-ocid="trek.book_button"
          >
            BOOK NOW →
          </Link>
          <Link
            to="/treks"
            className="block w-full py-4 border border-foreground text-foreground font-display text-center tracking-wider hover:bg-foreground/5 transition-colors"
          >
            COMPARE TREKS
          </Link>
        </div>
      </section>

      {/* Trust Bar */}
      <div
        ref={trustBarRef}
        className="bg-primary py-3 px-8 flex items-center justify-between"
      >
        <div data-trust-item className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary-foreground" />
          <span className="font-mono text-xs text-primary-foreground">
            {trek.base}
          </span>
        </div>
        <div data-trust-item className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary-foreground" />
          <span className="font-mono text-xs text-primary-foreground">
            {trek.duration}
          </span>
        </div>
        <div data-trust-item className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-primary-foreground" />
          <span className="font-mono text-xs text-primary-foreground">
            {trek.difficulty}
          </span>
        </div>
        <div data-trust-item className="flex items-center gap-2">
          <Star className="w-4 h-4 text-primary-foreground" />
          <span className="font-mono text-xs text-primary-foreground">
            {trek.rating}★
          </span>
        </div>
        <div data-trust-item className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-primary-foreground" />
          <span className="font-mono text-xs text-primary-foreground">
            Expert Guides
          </span>
        </div>
        <div data-trust-item className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-primary-foreground" />
          <span className="font-mono text-xs text-primary-foreground">
            All Permits Included
          </span>
        </div>
        <div data-trust-item className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-primary-foreground" />
          <span className="font-mono text-xs text-primary-foreground">
            Safety First
          </span>
        </div>
        <div data-trust-item className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-primary-foreground" />
          <span className="font-mono text-xs text-primary-foreground">
            24/7 Support
          </span>
        </div>
      </div>

      {/* Sticky Bar */}
      <div className="sticky top-20 z-40 bg-primary py-3 px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="font-display text-lg text-primary-foreground">
            {trek.name}
          </span>
          <span className="font-mono text-xs text-primary-foreground/70">
            Next batch: {trek.batches[0]?.date}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-lg text-primary-foreground">
            ₹{trek.price.toLocaleString()}
          </span>
          <Link
            to={`/book/${trek.id}`}
            className="px-6 py-2 bg-primary-foreground text-primary font-display text-sm tracking-wider"
            data-ocid="trek.sticky_book_button"
          >
            BOOK NOW →
          </Link>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex">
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
                data-ocid={`trek.tab.${tab}`}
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
                <p className="prose prose-lg">{trek.overview}</p>
              </div>
              <h3
                ref={(el) => {
                  headingRefs.current[0] = el;
                }}
                data-gsap-heading
                className="font-display text-3xl text-foreground mt-12 mb-6"
              >
                HIGHLIGHTS
              </h3>
              <div className="space-y-4">
                {trek.highlights.map((highlight, i) => (
                  <div
                    key={`highlight-${highlight.slice(0, 20).replace(/\s+/g, "-")}-${i}`}
                    className="flex items-start gap-4"
                  >
                    <span className="font-display text-4xl text-primary/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-foreground pt-2">{highlight}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "itinerary" && (
            <motion.div
              ref={itineraryRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative"
            >
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />
              {(() => {
                const maxGain = Math.max(
                  ...trek.itinerary.map((d) => d.altitudeGain || 0),
                );
                const maxLoss = Math.max(
                  ...trek.itinerary.map((d) => d.altitudeLoss || 0),
                );
                return trek.itinerary.map((day, i) => {
                  const gainPct =
                    maxGain > 0 ? ((day.altitudeGain || 0) / maxGain) * 100 : 0;
                  const lossPct =
                    maxLoss > 0 ? ((day.altitudeLoss || 0) / maxLoss) * 100 : 0;
                  return (
                    <div
                      key={day.day}
                      data-itinerary-card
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
                        {/* Gain / Loss bar */}
                        <div className="w-full mb-2">
                          <div className="flex h-2 rounded overflow-hidden">
                            {gainPct > 0 && (
                              <div
                                className="h-full bg-primary"
                                style={{ width: `${gainPct}%` }}
                              />
                            )}
                            {lossPct > 0 && (
                              <div
                                className="h-full"
                                style={{
                                  width: `${lossPct}%`,
                                  backgroundColor: "#87CEEB",
                                }}
                              />
                            )}
                          </div>
                          <p className="font-mono text-[10px] text-muted-foreground mt-1">
                            +{day.altitudeGain || 0}ft / -
                            {day.altitudeLoss || 0}ft
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {day.description}
                        </p>
                      </div>
                    </div>
                  );
                });
              })()}
            </motion.div>
          )}

          {activeTab === "inclusions" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-2 gap-8"
            >
              <div>
                <h3
                  ref={(el) => {
                    headingRefs.current[1] = el;
                  }}
                  data-gsap-heading
                  className="font-display text-2xl text-foreground mb-4"
                >
                  INCLUDED
                </h3>
                <ul className="space-y-2">
                  {trek.inclusions.map((item, i) => (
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
                <h3
                  ref={(el) => {
                    headingRefs.current[2] = el;
                  }}
                  data-gsap-heading
                  className="font-display text-2xl text-foreground mb-4"
                >
                  NOT INCLUDED
                </h3>
                <ul className="space-y-2">
                  {trek.exclusions.map((item, i) => (
                    <li
                      key={`exclusion-${item.slice(0, 20).replace(/\s+/g, "-")}-${i}`}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <span className="text-muted-foreground">×</span> {item}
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
                {trek.batches.map((batch, i) => (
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
                        to={`/book/${trek.id}?batch=${batch.date}`}
                        className="px-6 py-2 bg-primary text-primary-foreground font-display text-sm"
                        data-ocid={`trek.batch.book_button.${i + 1}`}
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
                {trek.reviews.map((review, i) => (
                  <div
                    key={`review-${review.name.replace(/\s+/g, "-")}-${i}`}
                    className="p-6 bg-card border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          key={`star-${review.name}-${j}`}
                          className={`w-4 h-4 ${j < review.rating ? "text-primary fill-primary" : "text-muted"}`}
                        />
                      ))}
                    </div>
                    <p className="text-foreground mb-3">{review.text}</p>
                    <p className="font-mono text-sm text-muted-foreground">
                      — {review.name}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "gear" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3
                ref={(el) => {
                  headingRefs.current[3] = el;
                }}
                data-gsap-heading
                className="font-display text-3xl text-foreground mb-6"
              >
                GEAR LIST
              </h3>
              <div className="space-y-6">
                {trek.gearList.map((category, i) => (
                  <div
                    key={`gear-${category.category.replace(/\s+/g, "-")}-${i}`}
                    className="border border-border rounded-lg overflow-hidden"
                  >
                    <div className="px-6 py-4 bg-muted font-display text-lg text-foreground">
                      {category.category}
                    </div>
                    <ul className="p-6 space-y-2">
                      {category.items.map((item, j) => (
                        <li
                          key={`gear-item-${item.slice(0, 15).replace(/\s+/g, "-")}-${j}`}
                          className="flex items-center gap-2 text-foreground"
                        >
                          <span className="text-primary">▸</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "faqs" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="font-display text-3xl text-foreground mb-6">
                FREQUENTLY ASKED QUESTIONS
              </h3>
              <div className="space-y-4">
                {trek.faqs.map((faq, i) => (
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

          {activeTab === "photos" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="font-display text-3xl text-foreground mb-6">
                PHOTOS
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {trek.gallery.map((img) => (
                  <div
                    key={`gallery-img-${img}`}
                    className="aspect-square bg-muted rounded-lg"
                  />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "map" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="font-display text-3xl text-foreground mb-6">
                MAP & ROUTE
              </h3>
              {(() => {
                const geo = TREK_GEO_DATA[trek.id];
                if (!geo) {
                  return (
                    <div className="h-[300px] bg-muted rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">
                        Route data unavailable for this trek.
                      </p>
                    </div>
                  );
                }
                return (
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="flex-1 min-w-0">
                      <ElevationChart slug={trek.id} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <TrekMapbox
                        slug={trek.id}
                        routePoints={geo.routeCoordinates}
                        height={400}
                        trekName={trek.name}
                      />
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}

          {activeTab === "video" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="font-display text-3xl text-foreground mb-6">
                VIDEOS
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { title: "Highlights Reel", duration: "3:24" },
                  { title: "Trek Vlog", duration: "8:15" },
                  { title: "Guide Introduction", duration: "2:08" },
                  { title: "Drone Footage", duration: "4:42" },
                ].map((video, i) => (
                  <div
                    key={`video-${video.title.replace(/\s+/g, "-")}-${i}`}
                    className="bg-card border border-border rounded-lg overflow-hidden"
                  >
                    <div className="aspect-video bg-muted flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                        <div className="w-0 h-0 border-t-8 border-b-8 border-l-12 border-transparent border-l-primary ml-1" />
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-display text-lg text-foreground">
                        {video.title}
                      </h4>
                      <p className="font-mono text-sm text-muted-foreground">
                        {video.duration}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "weather" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="font-display text-3xl text-foreground mb-6">
                WEATHER
              </h3>
              <div className="grid grid-cols-3 gap-6">
                <div className="p-6 bg-card border border-border rounded-lg text-center">
                  <p className="font-display text-5xl text-primary">-4°C</p>
                  <p className="text-muted-foreground mt-2">Current</p>
                </div>
                <div className="p-6 bg-card border border-border rounded-lg text-center">
                  <p className="font-display text-5xl text-primary">42%</p>
                  <p className="text-muted-foreground mt-2">Humidity</p>
                </div>
                <div className="p-6 bg-card border border-border rounded-lg text-center">
                  <p className="font-display text-5xl text-primary">12</p>
                  <p className="text-muted-foreground mt-2">Wind (km/h)</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "permits" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h3 className="font-display text-3xl text-foreground mb-6">
                PERMITS
              </h3>
              <div className="space-y-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h4 className="font-display text-xl text-foreground mb-3">
                    Required Permits
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-foreground">
                      <span className="text-primary">✓</span> Inner Line Permit
                      (ILP) for Govind Wildlife Sanctuary
                    </li>
                    <li className="flex items-center gap-2 text-foreground">
                      <span className="text-primary">✓</span> Forest Department
                      Entry Fee
                    </li>
                    <li className="flex items-center gap-2 text-foreground">
                      <span className="text-primary">✓</span> Trekking Insurance
                      (mandatory above 12,000 ft)
                    </li>
                  </ul>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h4 className="font-display text-xl text-foreground mb-3">
                    How to Get Permits
                  </h4>
                  <p className="text-muted-foreground mb-4">
                    Trek Pole handles all permit arrangements for you. Our team
                    submits applications to the District Magistrate office in
                    Uttarkashi 7 days before the trek. You only need to provide
                    a valid government ID (Aadhaar / Passport / Voter ID).
                  </p>
                  <p className="text-muted-foreground">
                    For international trekkers, a copy of your passport and
                    Indian visa is required. We recommend carrying 2 photocopies
                    of all documents.
                  </p>
                </div>
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                  <h4 className="font-display text-lg text-foreground mb-2">
                    Upload Your ID
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Upload a clear photo of your Aadhaar card or passport to
                    speed up permit processing.
                  </p>
                  <button
                    type="button"
                    className="px-6 py-3 bg-primary text-primary-foreground font-display text-sm tracking-wider hover:bg-primary/90 transition-colors"
                    data-ocid="trek.upload_aadhaar_button"
                  >
                    UPLOAD AADHAAR →
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
