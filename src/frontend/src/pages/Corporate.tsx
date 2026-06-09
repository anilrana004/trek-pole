import { SEOMeta } from "@/components/SEOMeta";

export default function Corporate() {
  return (
    <>
      <SEOMeta
        title="Corporate Treks"
        description="Team building through Himalayan adventures. Corporate trekking packages for companies and organizations."
      />
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-[120px] lg:text-[160px] text-foreground leading-none overflow-hidden">
          CORPORATE
        </h1>
        <p className="font-serif text-xl text-muted-foreground italic mb-12 mt-4">
          Team building at 12,000 feet.
        </p>

        <div className="grid grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-display text-3xl text-foreground mb-4">
              WHY CORPORATE TREKS?
            </h2>
            <p className="text-foreground mb-4">
              The Himalayas have a unique way of breaking down barriers. When
              your team faces a challenging trail together, something
              transformative happens. Hierarchies flatten, communication
              improves, and bonds form that no conference room activity can
              replicate.
            </p>
            <p className="text-foreground">
              We have organized corporate treks for over 50 companies, from
              startups to Fortune 500 firms. Our programs are designed to
              challenge, inspire, and unite your team.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: "50+", label: "Corporate Groups" },
              { num: "3,000+", label: "Corporate Trekkers" },
              { num: "98%", label: "Satisfaction Rate" },
              { num: "4.9★", label: "Average Rating" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-6 bg-card border border-border text-center"
              >
                <div className="font-display text-4xl text-primary">
                  {stat.num}
                </div>
                <p className="font-mono text-xs text-muted-foreground mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <h2 className="font-display text-3xl text-foreground mb-6">
          CORPORATE PACKAGES
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="text-left p-4 font-display">PACKAGE</th>
                <th className="text-left p-4 font-display">DURATION</th>
                <th className="text-left p-4 font-display">GROUP SIZE</th>
                <th className="text-left p-4 font-display">PRICE/PERSON</th>
                <th className="text-left p-4 font-display">INCLUDES</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  name: "Day Retreat",
                  duration: "1 Day",
                  size: "20-100",
                  price: 2999,
                  includes: "Trek, meals, transport",
                },
                {
                  name: "Mid-Level Trek",
                  duration: "3-4 Days",
                  size: "10-40",
                  price: 7999,
                  includes: "Trek, camping, all meals, gear",
                },
                {
                  name: "Elite Expedition",
                  duration: "6-8 Days",
                  size: "8-20",
                  price: 15999,
                  includes: "Premium trek, hotels, all inclusive",
                },
              ].map((pkg) => (
                <tr key={pkg.name} className="border-b border-border">
                  <td className="p-4 font-medium text-foreground">
                    {pkg.name}
                  </td>
                  <td className="p-4 text-muted-foreground">{pkg.duration}</td>
                  <td className="p-4 text-muted-foreground">{pkg.size}</td>
                  <td className="p-4 font-mono text-primary">
                    ₹{pkg.price.toLocaleString()}
                  </td>
                  <td className="p-4 text-muted-foreground">{pkg.includes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
