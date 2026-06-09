import { SEOMeta } from "@/components/SEOMeta";

export default function Packages() {
  const packages = [
    {
      name: "Weekend Warrior",
      duration: "2-3 Days",
      price: 5999,
      savings: 1000,
      features: ["2 treks", "Basic gear", "Shared accommodation"],
    },
    {
      name: "Himalayan Explorer",
      duration: "5-7 Days",
      price: 12999,
      savings: 3000,
      features: [
        "4 treks",
        "Full gear rental",
        "Private rooms",
        "Airport pickup",
      ],
      popular: true,
    },
    {
      name: "Ultimate Adventure",
      duration: "10-14 Days",
      price: 24999,
      savings: 5000,
      features: [
        "All 14 treks",
        "Premium gear",
        "Private guide",
        "All meals",
        "Helicopter option",
      ],
    },
  ];

  return (
    <>
      <SEOMeta
        title="Packages"
        description="Choose your Himalayan adventure package. Save more with bundled treks and premium inclusions."
      />
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-6xl lg:text-8xl text-foreground mb-4">
          PACKAGES
        </h1>
        <p className="font-serif text-xl text-muted-foreground italic mb-12">
          Bundle your adventures and save.
        </p>
        <div className="grid grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative bg-card border ${pkg.popular ? "border-primary" : "border-border"} p-8`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground font-display text-xs tracking-wider">
                  MOST POPULAR
                </div>
              )}
              <h3 className="font-display text-3xl text-foreground">
                {pkg.name}
              </h3>
              <p className="font-mono text-sm text-muted-foreground mt-2">
                {pkg.duration}
              </p>
              <div className="mt-6">
                <span className="font-mono text-4xl text-primary">
                  ₹{pkg.price.toLocaleString()}
                </span>
                {pkg.savings > 0 && (
                  <span className="ml-2 px-2 py-1 bg-primary text-primary-foreground font-display text-xs">
                    SAVE ₹{pkg.savings}
                  </span>
                )}
              </div>
              <ul className="mt-6 space-y-2">
                {pkg.features.map((f) => (
                  <li
                    key={f.slice(0, 20)}
                    className="flex items-center gap-2 text-foreground"
                  >
                    <span className="text-primary">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
