import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, M as MapPin } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { C as Clock } from "./clock-B40zrCMu.js";
import { P as Phone } from "./phone-DEXJSNuS.js";
import { M as Mail } from "./mail-X0oiES3Y.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$1);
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
const TREK_OPTIONS = [
  "Kedarkantha",
  "Har Ki Dun",
  "Valley of Flowers",
  "Rupin Pass",
  "Buran Ghati",
  "Bali Pass",
  "Borasu Pass",
  "Ruinsara Tal",
  "Dayara Bugyal",
  "Nag Tibba",
  "Chopta Chandrashila",
  "Phulara Ridge",
  "Chandernahan Lake",
  "Chaainsheel Bugyal",
  "Chardham Yatra",
  "Kailash Mansarovar",
  "Amarnath Yatra",
  "Hemkund Sahib",
  "General Inquiry"
];
function Contact() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    trekInterest: "",
    message: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Contact Us",
        description: "Get in touch with Trek Pole. Emergency helpline, office address, and inquiry form for Himalayan trekking adventures."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#1A2A4A] px-6 lg:px-12 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3", children: "We are here to help" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-white leading-none", children: "GET IN TOUCH" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 lg:px-12 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-12 gap-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-7", children: [
          submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#E8541A]/10 border border-[#E8541A] p-8 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CheckIcon, { className: "w-12 h-12 text-[#E8541A] mx-auto mb-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-[#0F1D38] mb-2", children: "Message Sent!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#3A4A6A]", children: "We will get back to you within 24 hours." })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "contact-name",
                    className: "block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2",
                    children: "Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "contact-name",
                    type: "text",
                    required: true,
                    value: form.name,
                    onChange: (e) => setForm({ ...form, name: e.target.value }),
                    className: "w-full h-14 px-4 border border-[#E0E6F0] text-[#0F1D38] placeholder:text-[#6A7A9A] focus:outline-none focus:border-[#E8541A]",
                    placeholder: "Your full name",
                    "data-ocid": "contact.name_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "contact-email",
                    className: "block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2",
                    children: "Email"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "contact-email",
                    type: "email",
                    required: true,
                    value: form.email,
                    onChange: (e) => setForm({ ...form, email: e.target.value }),
                    className: "w-full h-14 px-4 border border-[#E0E6F0] text-[#0F1D38] placeholder:text-[#6A7A9A] focus:outline-none focus:border-[#E8541A]",
                    placeholder: "you@example.com",
                    "data-ocid": "contact.email_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "contact-phone",
                    className: "block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2",
                    children: "Phone"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "contact-phone",
                    type: "tel",
                    value: form.phone,
                    onChange: (e) => setForm({ ...form, phone: e.target.value }),
                    className: "w-full h-14 px-4 border border-[#E0E6F0] text-[#0F1D38] placeholder:text-[#6A7A9A] focus:outline-none focus:border-[#E8541A]",
                    placeholder: "+91-9876543210",
                    "data-ocid": "contact.phone_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "contact-trek",
                    className: "block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2",
                    children: "Trek Interest"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    id: "contact-trek",
                    value: form.trekInterest,
                    onChange: (e) => setForm({ ...form, trekInterest: e.target.value }),
                    className: "w-full h-14 px-4 border border-[#E0E6F0] text-[#0F1D38] focus:outline-none focus:border-[#E8541A] bg-white",
                    "data-ocid": "contact.trek_select",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a trek or tour" }),
                      TREK_OPTIONS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: t, children: t }, t))
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "contact-message",
                  className: "block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2",
                  children: "Message"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "contact-message",
                  required: true,
                  rows: 5,
                  value: form.message,
                  onChange: (e) => setForm({ ...form, message: e.target.value }),
                  className: "w-full px-4 py-3 border border-[#E0E6F0] text-[#0F1D38] placeholder:text-[#6A7A9A] focus:outline-none focus:border-[#E8541A] resize-none",
                  placeholder: "Tell us about your trekking plans, questions, or requirements...",
                  "data-ocid": "contact.message_textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "submit",
                className: "w-full h-14 bg-[#E8541A] text-white font-display tracking-wider hover:bg-[#C94210] transition-colors flex items-center justify-center gap-2",
                "data-ocid": "contact.send_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
                  "SEND MESSAGE"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 border-l-[6px] border-[#E8541A] bg-[#FEF4F0] p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-[#E8541A] flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-lg text-[#0F1D38] mb-1", children: "Emergency Helpline" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#3A4A6A] mb-2", children: "24/7 support for trekkers on the trail" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "tel:+919548243653",
                  className: "font-mono text-xl text-[#E8541A] hover:underline",
                  "data-ocid": "contact.emergency_phone_link",
                  children: "+91-95482-43653"
                }
              )
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-5 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white border border-[#E0E6F0] p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg text-[#0F1D38] mb-4", children: "Office" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-[#E8541A] mt-0.5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#0F1D38]", children: "Trek Pole Adventures" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#3A4A6A]", children: "Near Bus Stand, Uttarkashi" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#3A4A6A]", children: "Uttarakhand, India — 249193" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-[#E8541A] flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#3A4A6A]", children: "Mon–Sat: 9:00 AM – 7:00 PM" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5 text-[#E8541A] flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "tel:+919548243653",
                    className: "text-sm text-[#0F1D38] hover:text-[#E8541A]",
                    children: "+91-95482-43653"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-5 h-5 text-[#E8541A] flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "mailto:hello@trekpole.in",
                    className: "text-sm text-[#0F1D38] hover:text-[#E8541A]",
                    children: "hello@trekpole.in"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-64 bg-[#1A2A4A] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-8 h-8 text-[#E8541A] mx-auto mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl text-white tracking-wider", children: "UTTARKASHI" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-white/50 mt-1", children: "30.7267°N, 78.4356°E" })
          ] }) })
        ] })
      ] }) })
    ] })
  ] });
}
function CheckIcon({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      className,
      role: "img",
      "aria-label": "Check",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M5 13l4 4L19 7" })
    }
  );
}
export {
  Contact as default
};
