import { j as jsxRuntimeExports, m as motion, L as Link } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { t as tours } from "./tours--dv0ki0a.js";
function Tours() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Sacred Journeys",
        description: "Embark on spiritual pilgrimages across the Himalayas. Chardham, Kailash, Amarnath, and Hemkund Sahib yatras."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-4 mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-foreground", children: "SACRED" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-primary", children: "JOURNEYS" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-muted-foreground italic mb-12 max-w-2xl", children: "Spiritual pilgrimages that have drawn devotees to the Himalayas for millennia. Walk the paths of the gods." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-6", children: tours.map((tour, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: `/tours/${tour.id}`,
              className: "group flex bg-card border border-border hover:border-primary transition-colors overflow-hidden h-[280px]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1/2 bg-muted relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-1/2 p-8 flex flex-col justify-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-foreground group-hover:text-primary transition-colors", children: tour.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-sm text-muted-foreground italic mt-2", children: tour.tagline }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-muted-foreground", children: tour.duration }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-lg text-primary", children: [
                      "₹",
                      tour.price.toLocaleString()
                    ] })
                  ] })
                ] })
              ]
            }
          )
        },
        tour.id
      )) })
    ] })
  ] });
}
export {
  Tours as default
};
