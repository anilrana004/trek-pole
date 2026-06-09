import { useDevice } from "@/components/DeviceProvider";
import { SEOMeta } from "@/components/SEOMeta";
import { tours } from "@/data/tours";
import { TREKS as treks } from "@/data/treks";
import { useCountUp, useScrollReveal } from "@/hooks/useScrollReveal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowRight, Award, Mountain, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const { isMobile } = useDevice();
  const heroTextRef = useRef<HTMLDivElement>(null);
  const trekStripsRef = useRef<HTMLDivElement>(null);
  const sectionHeadingsRef = useRef<HTMLDivElement>(null);
  const corporateRef = useRef<HTMLDivElement>(null);

  // CountUp refs for stats
  const stat1Ref = useCountUp<HTMLDivElement>(10000, { suffix: "+" });
  const stat2Ref = useCountUp<HTMLDivElement>(14, {});
  const stat3Ref = useCountUp<HTMLDivElement>(9, {});
  const stat4Ref = useCountUp<HTMLDivElement>(4.9, { decimals: 1 });
  const stat5Ref = useCountUp<HTMLDivElement>(200, { suffix: "+" });
  const stat6Ref = useCountUp<HTMLDivElement>(100, { suffix: "%" });
  const stat7Ref = useCountUp<HTMLDivElement>(50, { suffix: "+" });
  const stat8Ref = useCountUp<HTMLDivElement>(15, {});

  // Scroll reveal refs
  // Scroll reveal refs — assigned to section containers
  const yatrasReveal = useScrollReveal<HTMLDivElement>({
    direction: "up",
    distance: 80,
    duration: 1.0,
    stagger: 0.1,
    start: "top 85%",
  });
  const whyReveal = useScrollReveal<HTMLDivElement>({
    direction: "up",
    distance: 60,
    duration: 0.8,
    stagger: 0.1,
    start: "top 85%",
  });
  const testimonialsReveal = useScrollReveal<HTMLDivElement>({
    direction: "right",
    distance: 60,
    duration: 0.8,
    start: "top 85%",
  });
  const newsletterReveal = useScrollReveal<HTMLDivElement>({
    direction: "left",
    distance: 60,
    duration: 0.8,
    start: "top 85%",
  });

  useEffect(() => {
    if (isMobile) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const animatedEls = document.querySelectorAll(
        "[data-gsap]",
      ) as NodeListOf<HTMLElement>;
      for (const el of animatedEls) {
        el.style.opacity = "1";
        el.style.transform = "none";
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const ctx = gsap.context(() => {
      // HERO TEXT REVEAL — SplitText char clip-reveal on page load
      if (heroTextRef.current) {
        const split = new SplitText(
          heroTextRef.current.querySelectorAll("h1"),
          { type: "chars" },
        );
        gsap.fromTo(
          split.chars,
          { clipPath: "inset(100% 0 0 0)", y: 40 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 0.8,
            ease: "power4.out",
            stagger: 0.02,
            delay: 0.3,
          },
        );
      }

      // TREK STRIPS REVEAL — each strip slides in from left
      if (trekStripsRef.current) {
        const strips =
          trekStripsRef.current.querySelectorAll("[data-trek-strip]");
        for (let idx = 0; idx < strips.length; idx++) {
          const strip = strips[idx];
          gsap.fromTo(
            strip,
            { x: -100, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power4.out",
              delay: idx * 0.08,
              scrollTrigger: {
                trigger: strip,
                start: "top 85%",
                markers: false,
              },
            },
          );
        }
      }

      // SECTION HEADINGS REVEAL — fade up from bottom, 80px
      if (sectionHeadingsRef.current) {
        const headings = sectionHeadingsRef.current.querySelectorAll(
          "[data-section-heading]",
        );
        for (const heading of headings) {
          gsap.fromTo(
            heading,
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.0,
              ease: "power4.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                markers: false,
              },
            },
          );
        }
      }

      // CORPORATE heading — SplitText char reveal from below
      if (corporateRef.current) {
        const heading =
          corporateRef.current.querySelector("[data-char-reveal]");
        if (heading) {
          const split = new SplitText(heading, { type: "chars" });
          gsap.fromTo(
            split.chars,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.03,
              ease: "power4.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                markers: false,
              },
            },
          );
        }
      }
    });

    return () => {
      for (const t of ScrollTrigger.getAll()) {
        t.kill();
      }
      ctx.revert();
    };
  }, [isMobile]);

  if (isMobile) {
    return (
      <>
        <SEOMeta
          title="Conquer the Himalayas"
          description="Trek Pole — Uttarakhand's premier trekking company. 14 legendary Himalayan trails, 4 sacred tours, and unforgettable adventures since 2015."
        />
        {/* Mobile Hero */}
        <section className="relative h-screen flex items-end pb-24 px-4 bg-gradient-to-b from-transparent via-background/60 to-background">
          <div className="absolute inset-0 bg-[url('/assets/images/hero-mobile.jpg')] bg-cover bg-center -z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent -z-10" />
          <div className="w-full">
            <p className="font-display text-xs tracking-[6px] text-muted-foreground mb-2">
              UTTARKASHI · INDIA
            </p>
            <h1 className="font-display text-6xl text-foreground leading-none mb-2">
              CONQUER THE
            </h1>
            <h1 className="font-display text-6xl text-primary leading-none mb-4">
              HIMALAYAS
            </h1>
            <p className="font-serif text-sm text-muted-foreground italic mb-6">
              14 Treks. 4 Sacred Tours. Since 2015.
            </p>
            <div className="space-y-3">
              <Link
                to="/treks"
                className="block w-full py-4 bg-primary text-primary-foreground font-display text-center tracking-wider"
                data-ocid="hero.explore_button"
              >
                EXPLORE TREKS
              </Link>
              <Link
                to="/about"
                className="block w-full py-4 border border-foreground text-foreground font-display text-center tracking-wider"
              >
                WATCH FILM
              </Link>
            </div>
          </div>
        </section>

        {/* Mobile Trek Stack */}
        <section className="px-4 py-12">
          <h2 className="font-display text-3xl text-foreground mb-6">
            FEATURED TREKS
          </h2>
          <div className="space-y-4">
            {treks.slice(0, 5).map((trek, i) => (
              <Link
                key={trek.id}
                to={`/treks/${trek.id}`}
                className="block relative h-80 rounded-2xl overflow-hidden"
                data-ocid={`trek.item.${i + 1}`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="inline-block px-2 py-1 bg-primary text-primary-foreground text-xs font-mono rounded mb-2">
                    {trek.difficulty}
                  </span>
                  <h3 className="font-display text-3xl text-foreground">
                    {trek.name}
                  </h3>
                  <p className="font-mono text-primary text-lg">
                    ₹{trek.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEOMeta
        title="Conquer the Himalayas"
        description="Trek Pole — Uttarakhand's premier trekking company. 14 legendary Himalayan trails, 4 sacred tours, and unforgettable adventures since 2015."
      />

      {/* Desktop Hero */}
      <section className="relative min-h-screen flex">
        <div
          ref={heroTextRef}
          className="w-[35%] flex flex-col justify-center px-8 lg:px-12"
          data-gsap
        >
          <p className="font-display text-sm tracking-[8px] text-muted-foreground mb-4">
            ESTABLISHED 2015
          </p>
          <h1 className="font-display text-[120px] lg:text-[160px] text-foreground leading-[0.85]">
            CON
          </h1>
          <h1 className="font-display text-[120px] lg:text-[160px] text-primary leading-[0.85]">
            QUER
          </h1>
          <h1 className="font-display text-[80px] lg:text-[100px] text-foreground leading-[0.85]">
            THE HIM
          </h1>
          <p className="font-serif text-lg text-muted-foreground italic mt-4 mb-8">
            14 Treks. 4 Sacred Tours. Uttarkashi.
          </p>
          <div className="space-y-3 max-w-sm">
            <Link
              to="/treks"
              className="block w-full py-4 bg-primary text-primary-foreground font-display text-center tracking-wider hover:bg-primary/90 transition-colors"
              data-ocid="hero.explore_button"
            >
              EXPLORE TREKS
            </Link>
            <Link
              to="/about"
              className="block w-full py-4 border border-foreground text-foreground font-display text-center tracking-wider hover:bg-foreground/5 transition-colors"
            >
              WATCH FILM
            </Link>
          </div>
        </div>
        <div className="w-[65%] relative bg-muted">
          <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute bottom-8 left-8 z-20 bg-card/90 backdrop-blur-sm px-4 py-2 rounded">
            <p className="font-mono text-xs text-foreground">
              SANKRI −4°C · TRAIL OPEN · SNOW 3.2FT
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-card py-8 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h2 className="font-display text-4xl text-foreground">
            FIND YOUR TREK
          </h2>
          <div className="flex-1 max-w-xl ml-8">
            <input
              type="text"
              placeholder="Search treks, tours, destinations..."
              className="w-full h-12 px-4 bg-background border border-input rounded-none text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              data-ocid="search.input"
            />
          </div>
        </div>
      </section>

      {/* Trek Entries */}
      <section className="py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <p className="font-display text-sm tracking-[8px] text-primary mb-2">
            THE HIMALAYAN COLLECTION
          </p>
          <h2
            className="font-display text-6xl lg:text-8xl text-foreground mb-12"
            data-section-heading
          >
            14 LEGENDARY{" "}
            <span
              className="text-transparent stroke-foreground"
              style={{ WebkitTextStroke: "2px hsl(var(--foreground))" }}
            >
              TRAILS
            </span>
          </h2>
          <div ref={trekStripsRef} className="space-y-0">
            {treks.map((trek, i) => (
              <div key={trek.id} data-trek-strip data-gsap>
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Yatras Section */}
      <section ref={yatrasReveal} className="bg-card py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-baseline gap-4 mb-12">
            <h2 className="font-display text-[120px] lg:text-[160px] text-foreground leading-none">
              SACRED
            </h2>
            <h2 className="font-display text-[120px] lg:text-[160px] text-primary leading-none">
              JOURNEYS
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {tours.map((tour) => (
              <Link
                key={tour.id}
                to={`/tours/${tour.id}`}
                className="group flex bg-card/50 border border-border hover:border-primary transition-colors overflow-hidden"
              >
                <div className="w-1/2 bg-muted" />
                <div className="w-1/2 p-6">
                  <h3 className="font-display text-2xl text-foreground group-hover:text-primary transition-colors">
                    {tour.name}
                  </h3>
                  <p className="font-serif text-sm text-muted-foreground italic mt-2">
                    {tour.tagline}
                  </p>
                  <p className="font-mono text-primary mt-4">
                    ₹{tour.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4 divide-x divide-border">
            {[
              { ref: stat1Ref, label: "TREKKERS" },
              { ref: stat2Ref, label: "TREK ROUTES" },
              { ref: stat3Ref, label: "YEARS" },
              { ref: stat4Ref, label: "RATING", icon: Star },
            ].map((stat) => (
              <div key={stat.label} className="px-8 py-12 text-center">
                <div
                  ref={stat.ref}
                  className="font-display text-6xl lg:text-8xl text-primary"
                  data-gsap
                >
                  0
                </div>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <div className="w-10 h-px bg-primary" />
                  <p className="font-mono text-xs tracking-[3px] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 divide-x divide-border mt-8">
            {[
              { ref: stat5Ref, label: "BATCHES" },
              { ref: stat6Ref, label: "SAFE" },
              { ref: stat7Ref, label: "CORPORATE GROUPS" },
              { ref: stat8Ref, label: "EXPERT GUIDES" },
            ].map((stat) => (
              <div key={stat.label} className="px-8 py-8 text-center">
                <div
                  ref={stat.ref}
                  className="font-display text-4xl lg:text-6xl text-foreground"
                  data-gsap
                >
                  0
                </div>
                <p className="font-mono text-xs tracking-[3px] text-muted-foreground mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trek Pole */}
      <section ref={whyReveal} className="py-20 px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto flex">
          <div className="w-[55%] bg-muted h-[560px]" />
          <div className="w-[45%] pl-12 py-12 relative">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
            <h2
              className="font-display text-4xl text-foreground mb-8"
              data-section-heading
            >
              WHY TREK POLE
            </h2>
            {[
              {
                num: "01",
                title: "Local Expertise",
                desc: "Born in Uttarkashi, we know these mountains like our backyard.",
              },
              {
                num: "02",
                title: "Safety First",
                desc: "Certified guides, medical kits, and emergency protocols on every trek.",
              },
              {
                num: "03",
                title: "Small Groups",
                desc: "Maximum 15 trekkers per batch for a personalized experience.",
              },
              {
                num: "04",
                title: "Sustainable Travel",
                desc: "Leave No Trace principles. We protect the Himalayas we love.",
              },
            ].map((feature) => (
              <div key={feature.num} className="mb-8">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-4xl text-primary">
                    {feature.num}
                  </span>
                  <h3 className="font-serif text-xl text-foreground">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mt-2 ml-16">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        ref={testimonialsReveal}
        className="relative py-20 px-8 bg-card"
        data-section-heading
      >
        <div className="absolute inset-0 bg-navy/85" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex">
            <div className="w-1/2 pr-12">
              <span className="font-display text-[200px] text-primary/20 leading-none">
                "
              </span>
              <p className="font-serif text-xl text-primary-foreground italic -mt-16 relative z-10">
                The most professionally organized trek I have ever been on. The
                guides were knowledgeable, the food was excellent, and the views
                were life-changing.
              </p>
              <div className="flex items-center gap-4 mt-8">
                <div className="w-14 h-14 rounded-full bg-primary border-2 border-primary" />
                <div>
                  <p className="font-medium text-primary-foreground">
                    Rahul Sharma
                  </p>
                  <span className="inline-block px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                    Kedarkantha Trek
                  </span>
                </div>
              </div>
            </div>
            <div className="w-1/2 flex flex-col items-center justify-center gap-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`w-10 h-10 rounded-full border-2 ${
                    i === 1 ? "border-primary scale-125" : "border-primary/30"
                  } bg-muted`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section ref={newsletterReveal} className="bg-primary py-20 px-8">
        <div className="max-w-7xl mx-auto flex items-center">
          <div className="w-[60%]">
            <h2
              className="font-display text-5xl lg:text-7xl text-primary-foreground"
              data-section-heading
            >
              GET TREK ALERTS
            </h2>
            <p className="font-serif text-lg text-primary-foreground/80 italic mt-4">
              Be the first to know about new batches, early bird offers, and
              seasonal openings.
            </p>
          </div>
          <div className="w-[40%] pl-8">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-14 px-4 bg-primary-foreground/15 border border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground"
                data-ocid="newsletter.input"
              />
              <button
                type="submit"
                className="h-14 px-6 bg-card text-foreground font-display tracking-wider hover:bg-card/90 transition-colors"
                data-ocid="newsletter.submit_button"
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
