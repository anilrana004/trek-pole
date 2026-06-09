import { j as jsxRuntimeExports } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
function Team() {
  const team = [
    {
      name: "Arjun Rawat",
      role: "Founder & Lead Guide",
      bio: "Born in Uttarkashi, Arjun has led over 500 treks across the Himalayas."
    },
    {
      name: "Priya Sharma",
      role: "Operations Director",
      bio: "Former mountaineering instructor with 10+ years of experience."
    },
    {
      name: "Vikram Singh",
      role: "Head Guide",
      bio: "UIAGM certified mountain guide with expertise in high-altitude rescue."
    },
    {
      name: "Anita Desai",
      role: "Content & Marketing",
      bio: "Travel writer and photographer who captures the soul of the Himalayas."
    },
    {
      name: "Ramesh Gupta",
      role: "Logistics Manager",
      bio: "Ensures every trek runs like clockwork, from permits to porters."
    },
    {
      name: "Sunita Devi",
      role: "Customer Experience",
      bio: "Your first point of contact. Sunita helps plan the perfect trek."
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Our Team",
        description: "Meet the passionate team behind Trek Pole. Local guides, mountaineers, and adventure enthusiasts."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-foreground mb-4", children: "THE TEAM" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-muted-foreground italic mb-12", children: "The people who make the magic happen." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-8", children: team.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full aspect-square bg-muted rounded-lg mb-4 border-2 border-transparent group-hover:border-primary transition-colors" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-foreground", children: member.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-primary mt-1", children: member.role }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 text-sm", children: member.bio })
      ] }, member.name)) })
    ] })
  ] });
}
export {
  Team as default
};
