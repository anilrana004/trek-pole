import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, M as MapPin } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode);
function NotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "404 — Page Not Found",
        description: "The page you are looking for does not exist. Explore treks or return home."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-80px)] bg-[#1A2A4A] flex items-center justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-4", children: "Error 404" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-[120px] lg:text-[200px] text-[#E8541A] leading-none mb-2", children: "404" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl lg:text-6xl text-white mb-4", children: "TREK NOT FOUND" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif italic text-lg text-white/70 mb-10", children: "Looks like you wandered off the trail." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/",
            className: "inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#E8541A] text-white font-display tracking-wider hover:bg-[#C94210] transition-colors",
            "data-ocid": "notfound.home_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4" }),
              "BACK HOME"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/treks",
            className: "inline-flex items-center justify-center gap-2 px-8 py-4 border border-white text-white font-display tracking-wider hover:bg-white/10 transition-colors",
            "data-ocid": "notfound.view_treks_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4" }),
              "VIEW ALL TREKS"
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  NotFound as default
};
