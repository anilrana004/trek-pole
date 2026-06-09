import { j as jsxRuntimeExports } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
const SECTIONS = [
  {
    title: "Data We Collect",
    content: "We collect personal information that you provide directly to us when booking a trek, creating an account, or contacting us. This includes your name, email address, phone number, age, emergency contact details, and medical information relevant to trek safety. We also collect payment information through our secure payment processor (Razorpay) — we do not store your card details on our servers."
  },
  {
    title: "How We Use Data",
    content: "Your data is used to process bookings, communicate trek details, ensure your safety on the trail, and improve our services. We may send you transactional emails (booking confirmations, trek updates) and occasional promotional emails about new treks and offers. You can opt out of promotional emails at any time. We do not sell your personal data to third parties."
  },
  {
    title: "Data Storage",
    content: "Your personal data is stored on secure servers with encryption at rest and in transit. We retain booking records for 7 years for legal and accounting purposes. Medical information is retained only for the duration of the trek plus 30 days, after which it is securely deleted. Account information is retained until you request deletion."
  },
  {
    title: "Third Party Services",
    content: "We use trusted third-party services for payment processing (Razorpay), email delivery, and analytics. These providers have access only to the data necessary to perform their functions and are contractually bound to protect your information. We do not share your data with advertisers or data brokers."
  },
  {
    title: "Cookies",
    content: "Our website uses essential cookies to maintain your session and preferences. We also use analytics cookies to understand how visitors use our site. You can disable non-essential cookies through your browser settings. Disabling cookies may affect some website functionality."
  },
  {
    title: "User Rights",
    content: "You have the right to access, correct, or delete your personal data. You may request a copy of all data we hold about you. To exercise these rights, contact us at privacy@trekpole.in. We will respond to all requests within 30 days. If you are not satisfied with our response, you have the right to complain to the relevant data protection authority."
  },
  {
    title: "Contact for Data Requests",
    content: "For any questions about this privacy policy, to exercise your data rights, or to report a data breach, please contact our Data Protection Officer at privacy@trekpole.in or call +91-95482-43653. We take data protection seriously and will address all concerns promptly."
  }
];
function Privacy() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Privacy Policy",
        description: "Trek Pole Privacy Policy. How we collect, use, and protect your personal data."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#1A2A4A] px-6 lg:px-12 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3", children: "Legal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-white leading-none", children: "PRIVACY POLICY" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-6 lg:px-12 py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: SECTIONS.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "py-8 border-b border-[#E0E6F0]",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl text-[#E8541A] flex-shrink-0", children: String(SECTIONS.indexOf(section) + 1).padStart(2, "0") }),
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
            "Contact our DPO at",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "mailto:privacy@trekpole.in",
                className: "text-[#E8541A] hover:underline",
                children: "privacy@trekpole.in"
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] });
}
export {
  Privacy as default
};
