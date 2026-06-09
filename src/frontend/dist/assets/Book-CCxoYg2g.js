import { e as useParams, f as useSearchParams, r as reactExports, j as jsxRuntimeExports } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { g as getTourBySlug } from "./tours--dv0ki0a.js";
import { g as getTrekBySlug } from "./treks-Dk_GZBka.js";
function Book() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const batchDate = searchParams.get("batch");
  const trek = slug ? getTrekBySlug(slug) : void 0;
  const tour = slug ? getTourBySlug(slug) : void 0;
  const item = trek || tour;
  const [step, setStep] = reactExports.useState(1);
  const [formData, setFormData] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    batch: batchDate || "",
    travelers: 1
  });
  const ADDONS = [
    { id: "porter", name: "Porter Hire", price: 800, unit: "/day" },
    { id: "tent", name: "Private Tent", price: 500, unit: "/night" },
    { id: "meal", name: "Meal Upgrade", price: 200, unit: "/day" },
    { id: "photo", name: "Photography", price: 3999, unit: "" },
    { id: "prestay", name: "Pre-trek Stay", price: 699, unit: "/person" },
    { id: "poststay", name: "Post-trek Stay", price: 699, unit: "/person" },
    { id: "merch", name: "Merch Kit", price: 499, unit: "/person" },
    { id: "insurance", name: "Insurance Upgrade", price: 299, unit: "/person" },
    { id: "pickup", name: "Airport Pickup", price: 399, unit: "/person" },
    { id: "certificate", name: "Physical Certificate", price: 199, unit: "" },
    { id: "guidebook", name: "Guidebook", price: 149, unit: "" },
    { id: "gear", name: "Gear Rental", price: 350, unit: "/day" }
  ];
  const [selectedAddons, setSelectedAddons] = reactExports.useState(
    {}
  );
  if (!item) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-8 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-foreground", children: "Not Found" }) });
  }
  const batches = trek ? trek.batches : tour ? tour.batches : [];
  const addonTotal = Object.entries(selectedAddons).filter(([, v]) => v).reduce((sum, [id]) => {
    const addon = ADDONS.find((a) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);
  const baseTotal = item.price * formData.travelers;
  const grandTotal = baseTotal + addonTotal;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: `Book ${item.name}`,
        description: `Book your ${item.name} adventure with Trek Pole.`
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1 bg-muted mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full bg-primary transition-all",
          style: { width: `${step / 4 * 100}%` }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl text-foreground mb-2", children: [
        "BOOK ",
        item.name.toUpperCase()
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-primary text-xl mb-8", children: [
        "₹",
        item.price.toLocaleString()
      ] }),
      step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-4", children: "SELECT BATCH" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 mb-8", children: batches.map((batch) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setFormData({ ...formData, batch: batch.date }),
            className: `p-4 border text-left transition-colors ${formData.batch === batch.date ? "border-primary bg-primary/5" : "border-border hover:border-primary"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-foreground", children: batch.date }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                batch.seats,
                " seats"
              ] })
            ]
          },
          batch.date
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setStep(2),
            disabled: !formData.batch,
            className: "w-full py-4 bg-primary text-primary-foreground font-display tracking-wider disabled:opacity-50",
            children: "CONTINUE →"
          }
        )
      ] }),
      step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-4", children: "TRAVELER DETAILS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              placeholder: "Full Name",
              value: formData.name,
              onChange: (e) => setFormData({ ...formData, name: e.target.value }),
              className: "w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "email",
              placeholder: "Email",
              value: formData.email,
              onChange: (e) => setFormData({ ...formData, email: e.target.value }),
              className: "w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "tel",
              placeholder: "Phone Number",
              value: formData.phone,
              onChange: (e) => setFormData({ ...formData, phone: e.target.value }),
              className: "w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Number of travelers:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setFormData({
                    ...formData,
                    travelers: Math.max(1, formData.travelers - 1)
                  }),
                  className: "w-10 h-10 border border-border text-foreground hover:border-primary",
                  children: "−"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-lg w-8 text-center", children: formData.travelers }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setFormData({
                    ...formData,
                    travelers: formData.travelers + 1
                  }),
                  className: "w-10 h-10 border border-border text-foreground hover:border-primary",
                  children: "+"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setStep(1),
              className: "flex-1 py-4 border border-foreground text-foreground font-display tracking-wider",
              children: "← BACK"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setStep(3),
              disabled: !formData.name || !formData.email || !formData.phone,
              className: "flex-1 py-4 bg-primary text-primary-foreground font-display tracking-wider disabled:opacity-50",
              children: "CONTINUE →"
            }
          )
        ] })
      ] }),
      step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-4", children: "ADD-ONS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 mb-8", children: ADDONS.map((addon) => {
          const selected = !!selectedAddons[addon.id];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setSelectedAddons((prev) => ({
                ...prev,
                [addon.id]: !prev[addon.id]
              })),
              className: `p-4 border text-left transition-colors ${selected ? "border-primary bg-primary/10" : "border-border hover:border-primary"}`,
              "data-ocid": `book.addon.${addon.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm text-foreground", children: addon.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-primary", children: [
                  "₹",
                  addon.price.toLocaleString(),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: addon.unit })
                ] })
              ]
            },
            addon.id
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setStep(2),
              className: "flex-1 py-4 border border-foreground text-foreground font-display tracking-wider",
              children: "← BACK"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setStep(4),
              className: "flex-1 py-4 bg-primary text-primary-foreground font-display tracking-wider",
              children: "CONTINUE →"
            }
          )
        ] })
      ] }),
      step === 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-4", children: "REVIEW & PAY" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: item.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
              "₹",
              item.price.toLocaleString()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Batch" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: formData.batch })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Travelers" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: formData.travelers })
          ] }),
          addonTotal > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Add-ons" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
              "₹",
              addonTotal.toLocaleString()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border mt-4 pt-4 flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl text-foreground", children: "TOTAL" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-2xl text-primary", children: [
              "₹",
              grandTotal.toLocaleString()
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setStep(3),
              className: "flex-1 py-4 border border-foreground text-foreground font-display tracking-wider",
              children: "← BACK"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://pages.razorpay.com/pl_I2OvaMYpDpJ1JB/view",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-1 py-4 bg-primary text-primary-foreground font-display tracking-wider text-center",
              children: "PAY VIA RAZORPAY →"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  Book as default
};
