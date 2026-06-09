import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { C as Calendar } from "./calendar-_Upl1Led.js";
import { P as Phone } from "./phone-DEXJSNuS.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
const POLICY_SECTIONS = [
  {
    icon: Calendar,
    title: "30+ Days Before Trek",
    refund: "100% Refund",
    detail: "Minus a nominal processing fee of ₹500 per person. The full trek fee is returned to your original payment method within 7-10 business days.",
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  {
    icon: Calendar,
    title: "15–29 Days Before Trek",
    refund: "75% Refund",
    detail: "We retain 25% of the trek fee to cover pre-booked permits, transport, and campsite reservations. The remaining 75% is refunded within 7-10 business days.",
    color: "text-[#D4A843]",
    bg: "bg-amber-50"
  },
  {
    icon: Calendar,
    title: "7–14 Days Before Trek",
    refund: "50% Refund",
    detail: "At this stage, most logistics are committed. We retain 50% of the trek fee. The remaining 50% is refunded within 7-10 business days.",
    color: "text-[#E8541A]",
    bg: "bg-orange-50"
  },
  {
    icon: TriangleAlert,
    title: "Less Than 7 Days Before Trek",
    refund: "No Refund",
    detail: "Within 7 days of departure, all arrangements are finalized and non-refundable. However, you may reschedule to a later batch within the same season (subject to availability and a ₹1,000 rescheduling fee).",
    color: "text-red-600",
    bg: "bg-red-50"
  }
];
function CancellationPolicy() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Cancellation Policy",
        description: "Trek Pole cancellation and refund policy. Transparent terms for all Himalayan trekking bookings."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#1A2A4A] px-6 lg:px-12 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3", children: "Booking Terms" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-white leading-none", children: "CANCELLATION POLICY" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-6 lg:px-12 py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-6 mb-12", children: POLICY_SECTIONS.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-white border border-[#E0E6F0] p-6 hover:border-[#E8541A] transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(section.icon, { className: `w-6 h-6 ${section.color}` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `px-3 py-1 text-xs font-mono uppercase tracking-wider ${section.bg} ${section.color}`,
                    children: section.refund
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[#0F1D38] mb-2", children: section.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#3A4A6A] leading-relaxed", children: section.detail })
            ]
          },
          section.title
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l-4 border-[#E8541A] pl-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-[#E8541A]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[#0F1D38]", children: "Force Majeure Policy" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#3A4A6A] leading-relaxed", children: "In the event of natural disasters, landslides, government restrictions, pandemics, or other force majeure events that make the trek impossible or unsafe, Trek Pole will offer a full credit voucher valid for 18 months from the original trek date. No cash refunds are issued for force majeure cancellations, as our costs are largely committed in advance. We will work with you to reschedule to the earliest available batch." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l-4 border-[#E8541A] pl-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5 text-[#E8541A]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[#0F1D38]", children: "Trek Postponement" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#3A4A6A] leading-relaxed", children: "You may postpone your trek to a later batch within the same calendar year, subject to availability. Postponement requests made more than 15 days before the trek incur no fee. Requests made 7-14 days before incur a ₹1,000 rescheduling fee. Postponement within 7 days is treated as a cancellation with no refund." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l-4 border-[#E8541A] pl-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 text-[#E8541A]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[#0F1D38]", children: "Trek Pole Cancellation" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#3A4A6A] leading-relaxed", children: "If Trek Pole cancels a trek due to insufficient batch size (minimum 4 trekkers), unsafe weather conditions, or guide unavailability, you will receive a 100% refund including the processing fee, or the option to transfer to another batch at no extra cost. We will notify you at least 48 hours in advance whenever possible." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l-4 border-[#E8541A] pl-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-[#E8541A]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[#0F1D38]", children: "Travel Insurance Recommendation" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#3A4A6A] leading-relaxed", children: "We strongly recommend purchasing comprehensive travel insurance that covers trek cancellation, medical evacuation, and trip interruption. Trek Pole does not provide travel insurance, and our liability is limited to the trek fee paid. Several Indian insurers offer adventure sports coverage suitable for Himalayan trekking." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#1A2A4A] p-6 text-white", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5 text-[#E8541A]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg", children: "Questions About Cancellations?" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm mb-3", children: "Our team is available to discuss your specific situation and find the best solution." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "tel:+919548243653",
                className: "font-mono text-[#E8541A] hover:underline",
                children: "+91-95482-43653"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/40 mx-3", children: "|" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "mailto:hello@trekpole.in",
                className: "font-mono text-[#E8541A] hover:underline",
                children: "hello@trekpole.in"
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] });
}
export {
  CancellationPolicy as default
};
