import { j as jsxRuntimeExports, H as Helmet } from "./index-0q1wt1y1.js";
function SEOMeta({
  title,
  description,
  image = "/assets/images/og-default.jpg",
  type = "website"
}) {
  const fullTitle = `${title} | Trek Pole`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Helmet, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: fullTitle }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "description", content: description }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:title", content: fullTitle }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:description", content: description }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:image", content: image }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { property: "og:type", content: type }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "twitter:card", content: "summary_large_image" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "twitter:title", content: fullTitle }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "twitter:description", content: description }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "twitter:image", content: image }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "geo.region", content: "IN-UT" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "geo.placename", content: "Uttarkashi, Uttarakhand" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meta", { name: "ICBM", content: "30.7267, 78.4356" })
  ] });
}
export {
  SEOMeta as S
};
