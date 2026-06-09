import { r as reactExports, j as jsxRuntimeExports } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
function Gallery() {
  const [filter, setFilter] = reactExports.useState("all");
  const categories = [
    "all",
    "treks",
    "tours",
    "wildlife",
    "landscapes",
    "people"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Gallery",
        description: "Stunning photographs from the Himalayas. Trekking, tours, wildlife, and landscapes captured by our team."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-foreground mb-4", children: "GALLERY" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-muted-foreground italic mb-8", children: "The Himalayas through our lens." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4 mb-8", children: categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setFilter(cat),
          className: `px-4 py-2 font-mono text-sm capitalize transition-colors ${filter === cat ? "bg-primary text-primary-foreground" : "border border-border text-foreground hover:border-primary"}`,
          children: cat
        },
        cat
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-4", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `bg-muted ${n % 5 === 0 ? "col-span-2 row-span-2" : ""} aspect-square`
        },
        `gallery-item-${n}`
      )) })
    ] })
  ] });
}
export {
  Gallery as default
};
