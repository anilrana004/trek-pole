import { SEOMeta } from "@/components/SEOMeta";
import { TREKS as treks } from "@/data/treks";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function TrekFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const questions = [
    {
      q: "How many days can you spare?",
      options: ["2-3 days", "4-5 days", "6-8 days", "8+ days"],
    },
    {
      q: "What's your fitness level?",
      options: ["Beginner", "Moderate", "Fit", "Athletic"],
    },
    {
      q: "What scenery do you prefer?",
      options: [
        "Forests & Meadows",
        "High Peaks",
        "Lakes & Rivers",
        "Snow & Ice",
      ],
    },
    {
      q: "What's your budget range?",
      options: ["Under ₹5,000", "₹5,000-10,000", "₹10,000-15,000", "₹15,000+"],
    },
  ];

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    }
  };

  const matchedTreks = step === questions.length - 1 ? treks.slice(0, 3) : [];

  return (
    <>
      <SEOMeta
        title="Trek Finder"
        description="Find your perfect Himalayan trek with our interactive quiz."
      />
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-6xl lg:text-8xl text-foreground mb-4">
          TREK FINDER
        </h1>
        <p className="font-serif text-xl text-muted-foreground italic mb-12">
          Answer a few questions and we'll match you with your perfect Himalayan
          adventure.
        </p>

        {step < questions.length - 1 || answers.length < questions.length ? (
          <div className="max-w-2xl">
            <div className="w-full h-1 bg-muted mb-8">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${((step + 1) / questions.length) * 100}%` }}
              />
            </div>
            <h2 className="font-display text-3xl text-foreground mb-6">
              {questions[step].q}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {questions[step].options.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className="p-6 border border-border hover:border-primary hover:bg-primary/5 transition-colors text-left font-mono text-foreground"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <h2 className="font-display text-3xl text-foreground mb-6">
              YOUR MATCHES
            </h2>
            <div className="space-y-4">
              {matchedTreks.map((trek, i) => (
                <Link
                  key={trek.id}
                  to={`/treks/${trek.id}`}
                  className="block p-6 bg-card border border-border hover:border-primary transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="px-2 py-1 bg-primary text-primary-foreground font-display text-xs">
                        {i === 0 ? "BEST MATCH" : `${90 - i * 10}% MATCH`}
                      </span>
                      <h3 className="font-display text-2xl text-foreground mt-2">
                        {trek.name}
                      </h3>
                      <p className="text-muted-foreground">
                        {trek.altitude} · {trek.duration} · {trek.difficulty}
                      </p>
                    </div>
                    <span className="font-mono text-xl text-primary">
                      ₹{trek.price.toLocaleString()}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
