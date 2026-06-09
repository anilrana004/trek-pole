import { j as jsxRuntimeExports, m as motion, L as Link } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { b as blogPosts } from "./blog-sbZ5vlE0.js";
function Blog() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Trail Tales",
        description: "Stories from the Himalayas. Trekking guides, travelogues, and mountain wisdom from the Trek Pole team."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-4 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-foreground", children: "TRAIL" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "font-display text-6xl lg:text-8xl text-transparent",
            style: { WebkitTextStroke: "2px hsl(var(--primary))" },
            children: "TALES"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-muted-foreground italic mb-12", children: "Stories from the roof of the world." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: blogPosts.map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: `/blog/${post.id}`,
              className: `group flex border-b border-border hover:bg-primary transition-colors duration-300 ${i % 2 === 0 ? "bg-background" : "bg-muted/30"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[40%] bg-muted h-[280px] relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[60%] flex flex-col justify-center px-8 py-6 border-l-4 border-primary", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary mb-2", children: post.category }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl lg:text-3xl text-foreground group-hover:text-primary-foreground transition-colors", children: post.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground group-hover:text-primary-foreground/80 transition-colors mt-3 line-clamp-2", children: post.excerpt }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/70", children: post.author }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/70", children: post.readTime }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground group-hover:text-primary-foreground/70", children: post.date })
                  ] })
                ] })
              ]
            }
          )
        },
        post.id
      )) })
    ] })
  ] });
}
export {
  Blog as default
};
