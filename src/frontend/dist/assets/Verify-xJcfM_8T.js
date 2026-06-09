import { j as jsxRuntimeExports, L as Link } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
function Verify() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Verify Account",
        description: "Verify your Trek Pole account."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/",
          className: "font-display text-3xl tracking-wider mb-8 block text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "TREK" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "POLE" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-6 text-center", children: "VERIFY ACCOUNT" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-center mb-6", children: "Enter the 6-digit OTP sent to your phone" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 justify-center mb-6", children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          maxLength: 1,
          className: "w-12 h-14 text-center bg-card border border-input text-foreground font-mono text-2xl focus:outline-none focus:border-primary"
        },
        `otp-digit-${i + 1}`
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "w-full py-4 bg-primary text-primary-foreground font-display tracking-wider",
          children: "VERIFY"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth/login", className: "text-primary", children: "Back to login" }) })
    ] }) })
  ] });
}
export {
  Verify as default
};
