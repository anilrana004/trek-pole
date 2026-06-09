import { SEOMeta } from "@/components/SEOMeta";

export default function Team() {
  const team = [
    {
      name: "Arjun Rawat",
      role: "Founder & Lead Guide",
      bio: "Born in Uttarkashi, Arjun has led over 500 treks across the Himalayas.",
    },
    {
      name: "Priya Sharma",
      role: "Operations Director",
      bio: "Former mountaineering instructor with 10+ years of experience.",
    },
    {
      name: "Vikram Singh",
      role: "Head Guide",
      bio: "UIAGM certified mountain guide with expertise in high-altitude rescue.",
    },
    {
      name: "Anita Desai",
      role: "Content & Marketing",
      bio: "Travel writer and photographer who captures the soul of the Himalayas.",
    },
    {
      name: "Ramesh Gupta",
      role: "Logistics Manager",
      bio: "Ensures every trek runs like clockwork, from permits to porters.",
    },
    {
      name: "Sunita Devi",
      role: "Customer Experience",
      bio: "Your first point of contact. Sunita helps plan the perfect trek.",
    },
  ];

  return (
    <>
      <SEOMeta
        title="Our Team"
        description="Meet the passionate team behind Trek Pole. Local guides, mountaineers, and adventure enthusiasts."
      />
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-6xl lg:text-8xl text-foreground mb-4">
          THE TEAM
        </h1>
        <p className="font-serif text-xl text-muted-foreground italic mb-12">
          The people who make the magic happen.
        </p>
        <div className="grid grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="w-full aspect-square bg-muted rounded-lg mb-4 border-2 border-transparent group-hover:border-primary transition-colors" />
              <h3 className="font-display text-2xl text-foreground">
                {member.name}
              </h3>
              <p className="font-mono text-xs text-primary mt-1">
                {member.role}
              </p>
              <p className="text-muted-foreground mt-2 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
