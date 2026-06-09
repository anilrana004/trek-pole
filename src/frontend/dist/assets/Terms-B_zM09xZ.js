import { r as reactExports, j as jsxRuntimeExports } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
const SECTIONS = [
  {
    num: "01",
    title: "Acceptance of Terms",
    content: "By booking a trek or tour with Trek Pole, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. These terms constitute a legally binding agreement between you and Trek Pole Adventures. If you do not agree with any part of these terms, you must not proceed with the booking."
  },
  {
    num: "02",
    title: "Booking and Payments",
    content: "A minimum advance payment of 50% of the total trek fee is required to confirm your booking. The remaining balance must be paid at least 15 days before the trek departure date. Bookings made within 15 days of departure require full payment at the time of booking. All payments are processed through secure channels. Prices are inclusive of all applicable taxes unless stated otherwise."
  },
  {
    num: "03",
    title: "Trek Participation",
    content: "Participation in any trek or tour is subject to meeting the minimum fitness and age requirements specified for each trek. Trekkers must disclose any pre-existing medical conditions, allergies, or physical limitations at the time of booking. Trek Pole reserves the right to refuse participation to any individual who, in the opinion of the trek leader, poses a safety risk to themselves or the group."
  },
  {
    num: "04",
    title: "Safety and Liability",
    content: "Himalayan trekking involves inherent risks including but not limited to altitude sickness, landslides, extreme weather, and wildlife encounters. While Trek Pole takes every reasonable precaution to ensure safety, we cannot eliminate all risks. Trek Pole's liability is limited to the amount paid for the trek. We strongly recommend that all trekkers purchase comprehensive travel and adventure sports insurance."
  },
  {
    num: "05",
    title: "Medical Requirements",
    content: "All trekkers must submit a completed medical declaration form before departure. For treks above 15,000 feet, a medical certificate from a registered physician is mandatory. Trekkers with heart conditions, severe asthma, uncontrolled diabetes, or recent surgeries are advised to consult their doctor before booking. Our trek leaders carry first-aid kits and oxygen cylinders, but they are not substitutes for personal medical preparedness."
  },
  {
    num: "06",
    title: "Equipment and Gear",
    content: "Trekkers are responsible for bringing the mandatory gear listed in the trek-specific packing list. Trek Pole provides camping equipment (tents, sleeping bags, mats) as part of the trek fee. Personal gear such as trekking shoes, warm clothing, and rain gear must be brought by the trekker. Gear rental is available for select items and must be booked in advance."
  },
  {
    num: "07",
    title: "Weather and Trail Conditions",
    content: "The Himalayas are subject to unpredictable weather. Trek Pole reserves the right to alter itineraries, change campsites, or turn back if weather or trail conditions become unsafe. No refunds or compensation will be provided for itinerary changes made due to weather, landslides, or other natural conditions beyond our control."
  },
  {
    num: "08",
    title: "Guide Authority",
    content: "The trek leader's decision on all matters related to safety, itinerary changes, and group conduct is final and binding. Trekkers must follow the instructions of guides and support staff at all times. Disruptive behavior, disregard for safety protocols, or refusal to follow guide instructions may result in removal from the trek without refund."
  },
  {
    num: "09",
    title: "Privacy",
    content: "Trek Pole collects personal information solely for the purpose of booking management, safety, and communication. We do not sell or share your data with third parties for marketing purposes. Photographs taken during treks may be used for promotional purposes unless you explicitly opt out in writing. For full details, please refer to our Privacy Policy."
  },
  {
    num: "10",
    title: "Dispute Resolution",
    content: "Any disputes arising from bookings or trek participation shall first be attempted to be resolved through mutual discussion. If unresolved, disputes shall be subject to the exclusive jurisdiction of the courts in Uttarkashi, Uttarakhand, India. These terms are governed by the laws of India."
  }
];
function Terms() {
  const [hovered, setHovered] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Terms of Service",
        description: "Trek Pole Terms of Service. Booking conditions, safety policies, and liability terms for Himalayan trekking."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#1A2A4A] px-6 lg:px-12 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3", children: "Legal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-white leading-none", children: "TERMS OF SERVICE" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-6 lg:px-12 py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: SECTIONS.map((section, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `py-8 border-b border-[#E0E6F0] transition-colors ${hovered === i ? "border-l-4 border-l-[#E8541A] pl-6 -ml-6" : ""}`,
            onMouseEnter: () => setHovered(i),
            onMouseLeave: () => setHovered(null),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl text-[#E8541A] flex-shrink-0", children: section.num }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-[#0F1D38] mb-3", children: section.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#3A4A6A] leading-relaxed", children: section.content })
              ] })
            ] })
          },
          section.title
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 bg-[#EDF0F7] p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-[#3A4A6A]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-[#0F1D38]", children: "Last Updated:" }),
            " January 1, 2025"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-[#3A4A6A] mt-2", children: [
            "For questions about these terms, contact us at",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "mailto:hello@trekpole.in",
                className: "text-[#E8541A] hover:underline",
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
  Terms as default
};
