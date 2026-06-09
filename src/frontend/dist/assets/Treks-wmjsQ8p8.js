import { j as jsxRuntimeExports, m as motion, L as Link } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { T as TREKS } from "./treks-Dk_GZBka.js";
import { A as ArrowRight } from "./arrow-right-YAaLe2uJ.js";
function Treks() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "All Treks",
        description: "Explore all 14 legendary Himalayan treks with Trek Pole. From easy meadows to extreme high-altitude passes."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm tracking-[8px] text-primary mb-2", children: "THE HIMALAYAN COLLECTION" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-foreground mb-4", children: "14 LEGENDARY TRAILS" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-muted-foreground italic mb-12", children: "From gentle meadows to extreme high-altitude passes — find your perfect Himalayan adventure." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: TREKS.map((trek, i) => {
        var _a;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5, delay: i * 0.05 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
            )
          },
          trek.id
        );
      }) })
    ] })
  ] });
}
export {
  Treks as default
};
