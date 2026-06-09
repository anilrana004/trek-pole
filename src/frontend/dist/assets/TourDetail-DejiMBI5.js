import { e as useParams, r as reactExports, j as jsxRuntimeExports, L as Link, m as motion } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { g as getTourBySlug } from "./tours--dv0ki0a.js";
import { C as ChevronDown } from "./chevron-down-CfFadkSy.js";
function TourDetail() {
  const { slug } = useParams();
  const tour = slug ? getTourBySlug(slug) : void 0;
  const [activeTab, setActiveTab] = reactExports.useState("overview");
  if (!tour) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-foreground", children: "Tour Not Found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tours", className: "text-primary mt-4 inline-block", children: "← Back to all tours" })
    ] });
  }
  const tabs = [
    "overview",
    "itinerary",
    "inclusions",
    "batches",
    "reviews",
    "faqs"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: tour.name, description: tour.description.slice(0, 160) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-[60vh] bg-muted flex items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 px-8 py-12 max-w-7xl mx-auto w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-lg text-primary italic mb-2", children: tour.tagline }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-foreground", children: tour.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-muted-foreground", children: tour.duration }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xl text-primary", children: [
            "₹",
            tour.price.toLocaleString()
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "w-60 sticky top-36 h-fit py-8 px-4 border-r border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "space-y-1", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setActiveTab(tab),
          className: `w-full text-left px-4 py-2 font-mono text-sm capitalize transition-colors ${activeTab === tab ? "text-primary border-l-4 border-primary bg-primary/5 font-display text-base" : "text-muted-foreground hover:text-foreground"}`,
          children: tab
        },
        tab
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 py-8 px-12", children: [
        activeTab === "overview" && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prose prose-lg max-w-3xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground", children: tour.description }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-foreground mt-12 mb-6", children: "HIGHLIGHTS" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: tour.highlights.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-1", children: "▸" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground", children: h })
              ]
            },
            `highlight-${h.slice(0, 20).replace(/\s+/g, "-")}-${i}`
          )) })
        ] }),
        activeTab === "itinerary" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "relative",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" }),
              tour.itinerary.map((day, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: true },
                  className: `relative flex ${i % 2 === 0 ? "justify-start" : "justify-end"} mb-8`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[45%] bg-card border border-border rounded-xl p-6 relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `absolute top-6 ${i % 2 === 0 ? "-right-[calc(10%+12px)]" : "-left-[calc(10%+12px)]"} w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display`,
                        children: day.day
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-serif text-lg text-foreground mb-2", children: day.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: day.description })
                  ] })
                },
                day.day
              ))
            ]
          }
        ),
        activeTab === "inclusions" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "grid grid-cols-2 gap-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-foreground mb-4", children: "INCLUDED" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: tour.inclusions.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-center gap-2 text-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "✓" }),
                      " ",
                      item
                    ]
                  },
                  `inclusion-${item.slice(0, 20).replace(/\s+/g, "-")}-${i}`
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-foreground mb-4", children: "NOT INCLUDED" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: tour.exclusions.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-center gap-2 text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "×" }),
                      " ",
                      item
                    ]
                  },
                  `exclusion-${item.slice(0, 20).replace(/\s+/g, "-")}-${i}`
                )) })
              ] })
            ]
          }
        ),
        activeTab === "batches" && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-foreground mb-6", children: "UPCOMING BATCHES" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: tour.batches.map((batch, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between p-6 bg-card border border-border rounded-lg",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-lg text-foreground", children: batch.date }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                    batch.seats,
                    " seats available"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xl text-primary", children: [
                    "₹",
                    batch.price.toLocaleString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: `/book/${tour.id}?batch=${batch.date}`,
                      className: "px-6 py-2 bg-primary text-primary-foreground font-display text-sm",
                      children: "BOOK"
                    }
                  )
                ] })
              ]
            },
            `batch-${batch.date.replace(/\s+/g, "-")}-${i}`
          )) })
        ] }),
        activeTab === "reviews" && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-foreground mb-6", children: "REVIEWS" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-6", children: tour.reviews.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "p-6 bg-card border border-border rounded-lg",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground mb-3", children: review.text }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-sm text-muted-foreground", children: [
                  "— ",
                  review.name
                ] })
              ]
            },
            `review-${review.name.replace(/\s+/g, "-")}-${i}`
          )) })
        ] }),
        activeTab === "faqs" && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-foreground mb-6", children: "FAQs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: tour.faqs.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "details",
            {
              className: "group border border-border rounded-lg",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { className: "flex items-center justify-between p-6 cursor-pointer list-none", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: faq.question }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-6 text-muted-foreground", children: faq.answer })
              ]
            },
            `faq-${faq.question.slice(0, 20).replace(/\s+/g, "-")}-${i}`
          )) })
        ] })
      ] })
    ] })
  ] });
}
export {
  TourDetail as default
};
