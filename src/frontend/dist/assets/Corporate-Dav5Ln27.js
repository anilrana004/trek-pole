import { j as jsxRuntimeExports } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
function Corporate() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Corporate Treks",
        description: "Team building through Himalayan adventures. Corporate trekking packages for companies and organizations."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-[120px] lg:text-[160px] text-foreground leading-none overflow-hidden", children: "CORPORATE" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-muted-foreground italic mb-12 mt-4", children: "Team building at 12,000 feet." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-12 mb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-foreground mb-4", children: "WHY CORPORATE TREKS?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground mb-4", children: "The Himalayas have a unique way of breaking down barriers. When your team faces a challenging trail together, something transformative happens. Hierarchies flatten, communication improves, and bonds form that no conference room activity can replicate." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground", children: "We have organized corporate treks for over 50 companies, from startups to Fortune 500 firms. Our programs are designed to challenge, inspire, and unite your team." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: [
          { num: "50+", label: "Corporate Groups" },
          { num: "3,000+", label: "Corporate Trekkers" },
          { num: "98%", label: "Satisfaction Rate" },
          { num: "4.9★", label: "Average Rating" }
        ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "p-6 bg-card border border-border text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl text-primary", children: stat.num }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground mt-2", children: stat.label })
            ]
          },
          stat.label
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-foreground mb-6", children: "CORPORATE PACKAGES" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-display", children: "PACKAGE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-display", children: "DURATION" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-display", children: "GROUP SIZE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-display", children: "PRICE/PERSON" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-4 font-display", children: "INCLUDES" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [
          {
            name: "Day Retreat",
            duration: "1 Day",
            size: "20-100",
            price: 2999,
            includes: "Trek, meals, transport"
          },
          {
            name: "Mid-Level Trek",
            duration: "3-4 Days",
            size: "10-40",
            price: 7999,
            includes: "Trek, camping, all meals, gear"
          },
          {
            name: "Elite Expedition",
            duration: "6-8 Days",
            size: "8-20",
            price: 15999,
            includes: "Premium trek, hotels, all inclusive"
          }
        ].map((pkg) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 font-medium text-foreground", children: pkg.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-muted-foreground", children: pkg.duration }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-muted-foreground", children: pkg.size }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "p-4 font-mono text-primary", children: [
            "₹",
            pkg.price.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-4 text-muted-foreground", children: pkg.includes })
        ] }, pkg.name)) })
      ] }) })
    ] })
  ] });
}
export {
  Corporate as default
};
