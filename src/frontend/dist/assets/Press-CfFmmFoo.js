import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { D as Download, F as FileText } from "./file-text-BhQvUGw3.js";
import { M as Mail } from "./mail-X0oiES3Y.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 18h-5", key: "95g1m2" }],
  ["path", { d: "M18 14h-8", key: "sponae" }],
  [
    "path",
    {
      d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2",
      key: "39pd36"
    }
  ],
  ["rect", { width: "8", height: "4", x: "10", y: "6", rx: "1", key: "aywv1n" }]
];
const Newspaper = createLucideIcon("newspaper", __iconNode);
const PRESS_RELEASES = [
  {
    date: "Dec 15, 2024",
    title: "Trek Pole Crosses 10,000 Trekker Milestone",
    excerpt: "Uttarkashi-based trekking company celebrates nine years of guiding adventurers through the Himalayas."
  },
  {
    date: "Oct 03, 2024",
    title: "New Route Added: Chaainsheel Bugyal Trek",
    excerpt: "Trek Pole opens its 14th trek route, a hidden meadow trek in the Garhwal Himalayas."
  },
  {
    date: "Jun 20, 2024",
    title: "Trek Pole Introduces Sustainable Trekking Initiative",
    excerpt: "New zero-waste camping policy and plastic-free trail pledge for all 2025 batches."
  }
];
function Press() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Press & Media",
        description: "Trek Pole press releases, media kit, and brand assets for journalists and partners."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#1A2A4A] px-6 lg:px-12 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3", children: "Media Kit" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-7xl lg:text-[120px] text-white leading-none", children: "PRESS" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-6 lg:px-12 py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl text-[#0F1D38] mb-6 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Newspaper, { className: "w-6 h-6 text-[#E8541A]" }),
            "Press Releases"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: PRESS_RELEASES.map((pr) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-white border border-[#E0E6F0] p-6 hover:border-[#E8541A] transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[#6A7A9A] uppercase tracking-wider mb-2", children: pr.date }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[#0F1D38] mb-2", children: pr.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#3A4A6A]", children: pr.excerpt })
              ]
            },
            pr.title
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl text-[#0F1D38] mb-6 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-6 h-6 text-[#E8541A]" }),
            "Media Assets"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-4", children: [
            { label: "Logo Pack (PNG, SVG)", icon: Download },
            { label: "Brand Guidelines (PDF)", icon: FileText },
            { label: "Photo Library (ZIP)", icon: Image }
          ].map((asset, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "bg-white border border-[#E0E6F0] p-6 text-left hover:border-[#E8541A] transition-colors group",
              "data-ocid": `press.download_asset_button.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(asset.icon, { className: "w-6 h-6 text-[#E8541A] mb-3 group-hover:scale-110 transition-transform" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm text-[#0F1D38]", children: asset.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#6A7A9A] mt-1", children: "Click to download" })
              ]
            },
            asset.label
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#1A2A4A] p-8 text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-xl mb-4 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-5 h-5 text-[#E8541A]" }),
            "Press Contact"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 mb-4", children: "For press inquiries, interview requests, and media partnerships, please contact our communications team." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "mailto:media@trekpole.in",
              className: "font-mono text-[#E8541A] hover:underline text-lg",
              "data-ocid": "press.email_link",
              children: "media@trekpole.in"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm mt-2", children: "Response within 24 hours" })
        ] })
      ] })
    ] })
  ] });
}
export {
  Press as default
};
