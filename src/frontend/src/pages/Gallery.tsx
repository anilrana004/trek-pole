import { SEOMeta } from "@/components/SEOMeta";
import { useState } from "react";

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const categories = [
    "all",
    "treks",
    "tours",
    "wildlife",
    "landscapes",
    "people",
  ];

  return (
    <>
      <SEOMeta
        title="Gallery"
        description="Stunning photographs from the Himalayas. Trekking, tours, wildlife, and landscapes captured by our team."
      />
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-6xl lg:text-8xl text-foreground mb-4">
          GALLERY
        </h1>
        <p className="font-serif text-xl text-muted-foreground italic mb-8">
          The Himalayas through our lens.
        </p>
        <div className="flex gap-4 mb-8">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 font-mono text-sm capitalize transition-colors ${
                filter === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-foreground hover:border-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((n) => (
            <div
              key={`gallery-item-${n}`}
              className={`bg-muted ${n % 5 === 0 ? "col-span-2 row-span-2" : ""} aspect-square`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
