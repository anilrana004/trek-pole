import { e as useParams, j as jsxRuntimeExports, L as Link } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { g as getBlogPostBySlug } from "./blog-sbZ5vlE0.js";
function BlogDetail() {
  const { slug } = useParams();
  const post = slug ? getBlogPostBySlug(slug) : void 0;
  if (!post) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-foreground", children: "Article Not Found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", className: "text-primary mt-4 inline-block", children: "← Back to blog" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SEOMeta, { title: post.title, description: post.excerpt }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "max-w-4xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary", children: post.category }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl lg:text-6xl text-foreground mt-2 mb-4", children: post.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8 text-muted-foreground font-mono text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.author }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.readTime }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.date })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-[400px] bg-muted mb-12" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "prose prose-lg max-w-none prose-headings:font-display prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-a:text-primary",
          dangerouslySetInnerHTML: { __html: post.content }
        }
      )
    ] })
  ] });
}
export {
  BlogDetail as default
};
