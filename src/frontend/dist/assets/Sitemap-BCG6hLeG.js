import { j as jsxRuntimeExports, L as Link } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
const SITEMAP_GROUPS = [
  {
    title: "Main",
    links: [
      { label: "Home", path: "/" },
      { label: "About Us", path: "/about" },
      { label: "Our Team", path: "/team" },
      { label: "Contact", path: "/contact" },
      { label: "Gallery", path: "/gallery" }
    ]
  },
  {
    title: "Treks",
    links: [
      { label: "All Treks", path: "/treks" },
      { label: "Kedarkantha", path: "/treks/kedarkantha" },
      { label: "Har Ki Dun", path: "/treks/har-ki-dun" },
      { label: "Valley of Flowers", path: "/treks/valley-of-flowers" },
      { label: "Rupin Pass", path: "/treks/rupin-pass" },
      { label: "Buran Ghati", path: "/treks/buran-ghati" },
      { label: "Bali Pass", path: "/treks/bali-pass" },
      { label: "Borasu Pass", path: "/treks/borasu-pass" }
    ]
  },
  {
    title: "Tours",
    links: [
      { label: "All Tours", path: "/tours" },
      { label: "Chardham Yatra", path: "/tours/chardham" },
      { label: "Kailash Mansarovar", path: "/tours/kailash" },
      { label: "Amarnath Yatra", path: "/tours/amarnath" },
      { label: "Hemkund Sahib", path: "/tours/hemkund" }
    ]
  },
  {
    title: "Blog & Resources",
    links: [
      { label: "Blog", path: "/blog" },
      { label: "Trek Finder", path: "/trek-finder" },
      { label: "Compare Treks", path: "/compare" },
      { label: "Packages", path: "/packages" },
      { label: "Corporate", path: "/corporate" }
    ]
  },
  {
    title: "Auth & Legal",
    links: [
      { label: "Login", path: "/auth/login" },
      { label: "Dashboard", path: "/dashboard" },
      { label: "Cancellation Policy", path: "/cancellation-policy" },
      { label: "Terms of Service", path: "/terms" },
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Press", path: "/press" },
      { label: "Sitemap", path: "/sitemap" }
    ]
  }
];
function Sitemap() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Sitemap",
        description: "Complete sitemap of Trek Pole website. Navigate all pages, treks, tours, and resources."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#1A2A4A] px-6 lg:px-12 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3", children: "Navigation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-white leading-none", children: "SITEMAP" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-6 lg:px-12 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-5 gap-8", children: SITEMAP_GROUPS.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm text-[#E8541A] uppercase tracking-wider mb-4 pb-2 border-b border-[#E0E6F0]", children: group.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: group.links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: link.path,
            className: "text-sm text-[#3A4A6A] hover:text-[#E8541A] transition-colors",
            "data-ocid": `sitemap.link.${link.label.toLowerCase().replace(/\s+/g, "_")}`,
            children: link.label
          }
        ) }, link.path)) })
      ] }, group.title)) }) })
    ] })
  ] });
}
export {
  Sitemap as default
};
