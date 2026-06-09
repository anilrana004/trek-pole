import { j as jsxRuntimeExports, L as Link } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
function Login() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: "Login", description: "Sign in to your Trek Pole account." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[55%] bg-muted relative hidden lg:block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-12 left-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl text-primary-foreground", children: "WELCOME TO" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl text-primary-foreground", children: "THE HIMALAYAS" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/",
            className: "font-display text-3xl tracking-wider mb-8 block",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "TREK" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "POLE" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-6", children: "SIGN IN" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "email",
              placeholder: "Email",
              className: "w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "password",
              placeholder: "Password",
              className: "w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "w-full py-4 bg-primary text-primary-foreground font-display tracking-wider",
              children: "SIGN IN"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "w-full py-4 border border-border text-foreground font-display tracking-wider hover:border-primary transition-colors",
              children: "SIGN IN WITH GOOGLE"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-muted-foreground mt-6", children: [
          "Don't have an account?",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth/verify", className: "text-primary", children: "Register" })
        ] })
      ] }) })
    ] })
  ] });
}
export {
  Login as default
};
