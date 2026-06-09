import { r as reactExports, g as gsapWithCSS, u as useDevice, j as jsxRuntimeExports, L as Link } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { t as tours } from "./tours--dv0ki0a.js";
import { T as TREKS } from "./treks-Dk_GZBka.js";
import { S as ScrollTrigger, a as SplitText, b as Star } from "./SplitText-yGHti_ap.js";
import { A as ArrowRight } from "./arrow-right-YAaLe2uJ.js";
gsapWithCSS.registerPlugin(ScrollTrigger);
const DEFAULT_OPTIONS = {
  direction: "up",
  distance: 60,
  duration: 0.8,
  delay: 0,
  stagger: 0,
  start: "top 85%",
  ease: "power4.out"
};
function getFromVars(direction, distance) {
  switch (direction) {
    case "up":
      return { y: distance, opacity: 0 };
    case "down":
      return { y: -distance, opacity: 0 };
    case "left":
      return { x: distance, opacity: 0 };
    case "right":
      return { x: -distance, opacity: 0 };
  }
}
function getToVars(_direction, duration, delay, ease, start, stagger) {
  const base = {
    x: 0,
    y: 0,
    opacity: 1,
    duration,
    delay,
    ease,
    scrollTrigger: {
      trigger: null,
      start,
      markers: false
    }
  };
  if (stagger > 0) {
    return { ...base, stagger };
  }
  return base;
}
function useScrollReveal(options = {}) {
  const ref = reactExports.useRef(null);
  const triggersRef = reactExports.useRef([]);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const opts = { ...DEFAULT_OPTIONS, ...options };
    const fromVars = getFromVars(opts.direction, opts.distance);
    const toVarsBase = getToVars(
      opts.direction,
      opts.duration,
      opts.delay,
      opts.ease,
      opts.start,
      opts.stagger
    );
    const targets = opts.stagger > 0 ? el.children : [el];
    for (const target of targets) {
      const toVars = {
        ...toVarsBase,
        scrollTrigger: {
          ...toVarsBase.scrollTrigger,
          trigger: target
        }
      };
      gsapWithCSS.fromTo(target, fromVars, toVars);
      ScrollTrigger.getById(
        target.dataset.scrollTriggerId || ""
      );
    }
    const allST = ScrollTrigger.getAll();
    for (const t of allST) {
      if (targets.includes(t.trigger) && !triggersRef.current.includes(t)) {
        triggersRef.current.push(t);
      }
    }
    return () => {
      for (const t of triggersRef.current) {
        t.kill();
      }
      triggersRef.current = [];
    };
  }, []);
  return ref;
}
function useCountUp(endValue, options = {}) {
  const ref = reactExports.useRef(null);
  const triggerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (ref.current) {
        ref.current.textContent = formatNumber(
          endValue,
          options.decimals ?? 0,
          options.prefix ?? "",
          options.suffix ?? ""
        );
      }
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obj = { val: 0 };
    const duration = options.duration ?? 1.8;
    const delay = options.delay ?? 0;
    const ease = options.ease ?? "power2.out";
    const start = options.start ?? "top 80%";
    const decimals = options.decimals ?? 0;
    const prefix = options.prefix ?? "";
    const suffix = options.suffix ?? "";
    const tween = gsapWithCSS.to(obj, {
      val: endValue,
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: el,
        start,
        markers: false,
        onEnter: () => {
          tween.play();
        }
      },
      onUpdate: () => {
        if (el) {
          el.textContent = formatNumber(obj.val, decimals, prefix, suffix);
        }
      }
    });
    tween.pause();
    triggerRef.current = tween.scrollTrigger;
    return () => {
      tween.kill();
      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }
    };
  }, [endValue]);
  return ref;
}
function formatNumber(val, decimals, prefix, suffix) {
  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString();
  return `${prefix}${formatted}${suffix}`;
}
function Home() {
  const { isMobile } = useDevice();
  const heroTextRef = reactExports.useRef(null);
  const trekStripsRef = reactExports.useRef(null);
  const sectionHeadingsRef = reactExports.useRef(null);
  const corporateRef = reactExports.useRef(null);
  const stat1Ref = useCountUp(1e4, { suffix: "+" });
  const stat2Ref = useCountUp(14, {});
  const stat3Ref = useCountUp(9, {});
  const stat4Ref = useCountUp(4.9, { decimals: 1 });
  const stat5Ref = useCountUp(200, { suffix: "+" });
  const stat6Ref = useCountUp(100, { suffix: "%" });
  const stat7Ref = useCountUp(50, { suffix: "+" });
  const stat8Ref = useCountUp(15, {});
  const yatrasReveal = useScrollReveal({
    direction: "up",
    distance: 80,
    duration: 1,
    stagger: 0.1,
    start: "top 85%"
  });
  const whyReveal = useScrollReveal({
    direction: "up",
    distance: 60,
    duration: 0.8,
    stagger: 0.1,
    start: "top 85%"
  });
  const testimonialsReveal = useScrollReveal({
    direction: "right",
    distance: 60,
    duration: 0.8,
    start: "top 85%"
  });
  const newsletterReveal = useScrollReveal({
    direction: "left",
    distance: 60,
    duration: 0.8,
    start: "top 85%"
  });
  reactExports.useEffect(() => {
    if (isMobile) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const animatedEls = document.querySelectorAll(
        "[data-gsap]"
      );
      for (const el of animatedEls) {
        el.style.opacity = "1";
        el.style.transform = "none";
      }
      return;
    }
    gsapWithCSS.registerPlugin(ScrollTrigger, SplitText);
    const ctx = gsapWithCSS.context(() => {
      if (heroTextRef.current) {
        const split = new SplitText(
          heroTextRef.current.querySelectorAll("h1"),
          { type: "chars" }
        );
        gsapWithCSS.fromTo(
          split.chars,
          { clipPath: "inset(100% 0 0 0)", y: 40 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 0.8,
            ease: "power4.out",
            stagger: 0.02,
            delay: 0.3
          }
        );
      }
      if (trekStripsRef.current) {
        const strips = trekStripsRef.current.querySelectorAll("[data-trek-strip]");
        for (let idx = 0; idx < strips.length; idx++) {
          const strip = strips[idx];
          gsapWithCSS.fromTo(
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
                markers: false
              }
            }
          );
        }
      }
      if (sectionHeadingsRef.current) {
        const headings = sectionHeadingsRef.current.querySelectorAll(
          "[data-section-heading]"
        );
        for (const heading of headings) {
          gsapWithCSS.fromTo(
            heading,
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                markers: false
              }
            }
          );
        }
      }
      if (corporateRef.current) {
        const heading = corporateRef.current.querySelector("[data-char-reveal]");
        if (heading) {
          const split = new SplitText(heading, { type: "chars" });
          gsapWithCSS.fromTo(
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
                markers: false
              }
            }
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
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SEOMeta,
        {
          title: "Conquer the Himalayas",
          description: "Trek Pole — Uttarakhand's premier trekking company. 14 legendary Himalayan trails, 4 sacred tours, and unforgettable adventures since 2015."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-screen flex items-end pb-24 px-4 bg-gradient-to-b from-transparent via-background/60 to-background", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[url('/assets/images/hero-mobile.jpg')] bg-cover bg-center -z-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent -z-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xs tracking-[6px] text-muted-foreground mb-2", children: "UTTARKASHI · INDIA" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl text-foreground leading-none mb-2", children: "CONQUER THE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl text-primary leading-none mb-4", children: "HIMALAYAS" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-sm text-muted-foreground italic mb-6", children: "14 Treks. 4 Sacred Tours. Since 2015." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/treks",
                className: "block w-full py-4 bg-primary text-primary-foreground font-display text-center tracking-wider",
                "data-ocid": "hero.explore_button",
                children: "EXPLORE TREKS"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/about",
                className: "block w-full py-4 border border-foreground text-foreground font-display text-center tracking-wider",
                children: "WATCH FILM"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-4 py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-foreground mb-6", children: "FEATURED TREKS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: TREKS.slice(0, 5).map((trek, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: `/treks/${trek.id}`,
            className: "block relative h-80 rounded-2xl overflow-hidden",
            "data-ocid": `trek.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block px-2 py-1 bg-primary text-primary-foreground text-xs font-mono rounded mb-2", children: trek.difficulty }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-foreground", children: trek.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-primary text-lg", children: [
                  "₹",
                  trek.price.toLocaleString()
                ] })
              ] })
            ]
          },
          trek.id
        )) })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Conquer the Himalayas",
        description: "Trek Pole — Uttarakhand's premier trekking company. 14 legendary Himalayan trails, 4 sacred tours, and unforgettable adventures since 2015."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          ref: heroTextRef,
          className: "w-[35%] flex flex-col justify-center px-8 lg:px-12",
          "data-gsap": true,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm tracking-[8px] text-muted-foreground mb-4", children: "ESTABLISHED 2015" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-[120px] lg:text-[160px] text-foreground leading-[0.85]", children: "CON" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-[120px] lg:text-[160px] text-primary leading-[0.85]", children: "QUER" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-[80px] lg:text-[100px] text-foreground leading-[0.85]", children: "THE HIM" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-lg text-muted-foreground italic mt-4 mb-8", children: "14 Treks. 4 Sacred Tours. Uttarkashi." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 max-w-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/treks",
                  className: "block w-full py-4 bg-primary text-primary-foreground font-display text-center tracking-wider hover:bg-primary/90 transition-colors",
                  "data-ocid": "hero.explore_button",
                  children: "EXPLORE TREKS"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/about",
                  className: "block w-full py-4 border border-foreground text-foreground font-display text-center tracking-wider hover:bg-foreground/5 transition-colors",
                  children: "WATCH FILM"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[65%] relative bg-muted", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background to-transparent z-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-8 left-8 z-20 bg-card/90 backdrop-blur-sm px-4 py-2 rounded", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-foreground", children: "SANKRI −4°C · TRAIL OPEN · SNOW 3.2FT" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card py-8 px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl text-foreground", children: "FIND YOUR TREK" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 max-w-xl ml-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          placeholder: "Search treks, tours, destinations...",
          className: "w-full h-12 px-4 bg-background border border-input rounded-none text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary",
          "data-ocid": "search.input"
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm tracking-[8px] text-primary mb-2", children: "THE HIMALAYAN COLLECTION" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "h2",
        {
          className: "font-display text-6xl lg:text-8xl text-foreground mb-12",
          "data-section-heading": true,
          children: [
            "14 LEGENDARY",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-transparent stroke-foreground",
                style: { WebkitTextStroke: "2px hsl(var(--foreground))" },
                children: "TRAILS"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: trekStripsRef, className: "space-y-0", children: TREKS.map((trek, i) => {
        var _a;
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-trek-strip": true, "data-gsap": true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: `/treks/${trek.id}`,
            className: `group flex h-[200px] border-b border-border hover:bg-primary transition-colors duration-300 ${i % 2 === 0 ? "bg-background" : "bg-muted/30"}`,
            "data-ocid": `trek.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[40%] bg-muted relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[60%] flex items-center px-8 relative border-l-4 border-primary", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute right-8 top-4 font-mono text-xs bg-card px-3 py-1 rounded-full", children: [
                  ((_a = trek.batches[0]) == null ? void 0 : _a.seats) || 8,
                  " seats left"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[100px] text-border absolute -left-4 top-1/2 -translate-y-1/2 opacity-50", children: String(i + 1).padStart(2, "0") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-4xl text-foreground group-hover:text-primary-foreground transition-colors relative z-10", children: trek.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/70 transition-colors mt-2", children: [
                    trek.altitude,
                    " · ",
                    trek.duration,
                    " · ",
                    trek.base,
                    " ·",
                    " ",
                    trek.difficulty
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-sm text-muted-foreground group-hover:text-primary-foreground/80 transition-colors mt-2 italic max-w-md", children: trek.tagline }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-lg text-primary group-hover:text-primary-foreground transition-colors", children: [
                      "₹",
                      trek.price.toLocaleString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary group-hover:text-primary-foreground transition-colors flex items-center gap-1", children: [
                      "EXPLORE ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                    ] })
                  ] })
                ] })
              ] })
            ]
          }
        ) }, trek.id);
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: yatrasReveal, className: "bg-card py-20 px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-4 mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-[120px] lg:text-[160px] text-foreground leading-none", children: "SACRED" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-[120px] lg:text-[160px] text-primary leading-none", children: "JOURNEYS" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-6", children: tours.map((tour) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: `/tours/${tour.id}`,
          className: "group flex bg-card/50 border border-border hover:border-primary transition-colors overflow-hidden",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1/2 bg-muted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-1/2 p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-foreground group-hover:text-primary transition-colors", children: tour.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-sm text-muted-foreground italic mt-2", children: tour.tagline }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-primary mt-4", children: [
                "₹",
                tour.price.toLocaleString()
              ] })
            ] })
          ]
        },
        tour.id
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-8 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 divide-x divide-border", children: [
        { ref: stat1Ref, label: "TREKKERS" },
        { ref: stat2Ref, label: "TREK ROUTES" },
        { ref: stat3Ref, label: "YEARS" },
        { ref: stat4Ref, label: "RATING", icon: Star }
      ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-8 py-12 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: stat.ref,
            className: "font-display text-6xl lg:text-8xl text-primary",
            "data-gsap": true,
            children: "0"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-px bg-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs tracking-[3px] text-muted-foreground", children: stat.label })
        ] })
      ] }, stat.label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 divide-x divide-border mt-8", children: [
        { ref: stat5Ref, label: "BATCHES" },
        { ref: stat6Ref, label: "SAFE" },
        { ref: stat7Ref, label: "CORPORATE GROUPS" },
        { ref: stat8Ref, label: "EXPERT GUIDES" }
      ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-8 py-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: stat.ref,
            className: "font-display text-4xl lg:text-6xl text-foreground",
            "data-gsap": true,
            children: "0"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs tracking-[3px] text-muted-foreground mt-2", children: stat.label })
      ] }, stat.label)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: whyReveal, className: "py-20 px-8 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[55%] bg-muted h-[560px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[45%] pl-12 py-12 relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-0 bottom-0 w-1 bg-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "font-display text-4xl text-foreground mb-8",
            "data-section-heading": true,
            children: "WHY TREK POLE"
          }
        ),
        [
          {
            num: "01",
            title: "Local Expertise",
            desc: "Born in Uttarkashi, we know these mountains like our backyard."
          },
          {
            num: "02",
            title: "Safety First",
            desc: "Certified guides, medical kits, and emergency protocols on every trek."
          },
          {
            num: "03",
            title: "Small Groups",
            desc: "Maximum 15 trekkers per batch for a personalized experience."
          },
          {
            num: "04",
            title: "Sustainable Travel",
            desc: "Leave No Trace principles. We protect the Himalayas we love."
          }
        ].map((feature) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-4xl text-primary", children: feature.num }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl text-foreground", children: feature.title })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 ml-16", children: feature.desc })
        ] }, feature.num))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        ref: testimonialsReveal,
        className: "relative py-20 px-8 bg-card",
        "data-section-heading": true,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-navy/85" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-1/2 pr-12", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[200px] text-primary/20 leading-none", children: '"' }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-primary-foreground italic -mt-16 relative z-10", children: "The most professionally organized trek I have ever been on. The guides were knowledgeable, the food was excellent, and the views were life-changing." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary border-2 border-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-primary-foreground", children: "Rahul Sharma" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full", children: "Kedarkantha Trek" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1/2 flex flex-col items-center justify-center gap-4", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-10 h-10 rounded-full border-2 ${i === 1 ? "border-primary scale-125" : "border-primary/30"} bg-muted`
              },
              i
            )) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref: newsletterReveal, className: "bg-primary py-20 px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[60%]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "font-display text-5xl lg:text-7xl text-primary-foreground",
            "data-section-heading": true,
            children: "GET TREK ALERTS"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-lg text-primary-foreground/80 italic mt-4", children: "Be the first to know about new batches, early bird offers, and seasonal openings." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[40%] pl-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "email",
            placeholder: "Enter your email",
            className: "flex-1 h-14 px-4 bg-primary-foreground/15 border border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground",
            "data-ocid": "newsletter.input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            className: "h-14 px-6 bg-card text-foreground font-display tracking-wider hover:bg-card/90 transition-colors",
            "data-ocid": "newsletter.submit_button",
            children: "SUBSCRIBE"
          }
        )
      ] }) })
    ] }) })
  ] });
}
export {
  Home as default
};
