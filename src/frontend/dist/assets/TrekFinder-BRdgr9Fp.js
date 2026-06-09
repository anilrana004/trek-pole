import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-0q1wt1y1.js";
import { S as SEOMeta } from "./SEOMeta-CR4xL0LI.js";
import { T as TREKS } from "./treks-Dk_GZBka.js";
function TrekFinder() {
  const [step, setStep] = reactExports.useState(0);
  const [answers, setAnswers] = reactExports.useState([]);
  const questions = [
    {
      q: "How many days can you spare?",
      options: ["2-3 days", "4-5 days", "6-8 days", "8+ days"]
    },
    {
      q: "What's your fitness level?",
      options: ["Beginner", "Moderate", "Fit", "Athletic"]
    },
    {
      q: "What scenery do you prefer?",
      options: [
        "Forests & Meadows",
        "High Peaks",
        "Lakes & Rivers",
        "Snow & Ice"
      ]
    },
    {
      q: "What's your budget range?",
      options: ["Under ₹5,000", "₹5,000-10,000", "₹10,000-15,000", "₹15,000+"]
    }
  ];
  const handleAnswer = (answer) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    }
  };
  const matchedTreks = step === questions.length - 1 ? TREKS.slice(0, 3) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Trek Finder",
        description: "Find your perfect Himalayan trek with our interactive quiz."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-8 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-6xl lg:text-8xl text-foreground mb-4", children: "TREK FINDER" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-muted-foreground italic mb-12", children: "Answer a few questions and we'll match you with your perfect Himalayan adventure." }),
      step < questions.length - 1 || answers.length < questions.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1 bg-muted mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full bg-primary transition-all",
            style: { width: `${(step + 1) / questions.length * 100}%` }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-foreground mb-6", children: questions[step].q }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: questions[step].options.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => handleAnswer(opt),
            className: "p-6 border border-border hover:border-primary hover:bg-primary/5 transition-colors text-left font-mono text-foreground",
            children: opt
          },
          opt
        )) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-foreground mb-6", children: "YOUR MATCHES" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: matchedTreks.map((trek, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: `/treks/${trek.id}`,
            className: "block p-6 bg-card border border-border hover:border-primary transition-colors",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-1 bg-primary text-primary-foreground font-display text-xs", children: i === 0 ? "BEST MATCH" : `${90 - i * 10}% MATCH` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-foreground mt-2", children: trek.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                  trek.altitude,
                  " · ",
                  trek.duration,
                  " · ",
                  trek.difficulty
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xl text-primary", children: [
                "₹",
                trek.price.toLocaleString()
              ] })
            ] })
          },
          trek.id
        )) })
      ] })
    ] })
  ] });
}
export {
  TrekFinder as default
};
