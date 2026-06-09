import { j as jsxRuntimeExports } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
function Packages() {
  const packages = [
    {
      name: "Weekend Warrior",
      duration: "2-3 Days",
      price: 5999,
      savings: 1e3,
      features: ["2 treks", "Basic gear", "Shared accommodation"]
    },
    {
      name: "Himalayan Explorer",
      duration: "5-7 Days",
      price: 12999,
      savings: 3e3,
      features: [
        "4 treks",
        "Full gear rental",
        "Private rooms",
        "Airport pickup"
      ],
      popular: true
    },
    {
      name: "Ultimate Adventure",
      duration: "10-14 Days",
      price: 24999,
      savings: 5e3,
      features: [
        "All 14 treks",
        "Premium gear",
        "Private guide",
        "All meals",
        "Helicopter option"
      ]
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Packages",
        description: "Choose your Himalayan adventure package. Save more with bundled treks and premium inclusions."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-foreground mb-4", children: "PACKAGES" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-muted-foreground italic mb-12", children: "Bundle your adventures and save." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-8", children: packages.map((pkg) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `relative bg-card border ${pkg.popular ? "border-primary" : "border-border"} p-8`,
          children: [
            pkg.popular && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground font-display text-xs tracking-wider", children: "MOST POPULAR" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl text-foreground", children: pkg.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm text-muted-foreground mt-2", children: pkg.duration }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-4xl text-primary", children: [
                "₹",
                pkg.price.toLocaleString()
              ] }),
              pkg.savings > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 px-2 py-1 bg-primary text-primary-foreground font-display text-xs", children: [
                "SAVE ₹",
                pkg.savings
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-2", children: pkg.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-center gap-2 text-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "✓" }),
                  " ",
                  f
                ]
              },
              f.slice(0, 20)
            )) })
          ]
        },
        pkg.name
      )) })
    ] })
  ] });
}
export {
  Packages as default
};
