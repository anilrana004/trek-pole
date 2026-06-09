import { SEOMeta } from "@/components/SEOMeta";

export default function About() {
  return (
    <>
      <SEOMeta
        title="About Us"
        description="Trek Pole — Uttarakhand's premier trekking company since 2015. Born in the Himalayas, built for adventurers."
      />
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-6xl lg:text-8xl text-foreground mb-8">
          ABOUT TREK POLE
        </h1>
        <div className="prose prose-lg max-w-3xl">
          <p className="font-serif text-xl text-muted-foreground italic">
            Born in the shadow of the Himalayas, Trek Pole has been guiding
            adventurers through the world's greatest mountain range since 2015.
          </p>
          <p className="text-foreground mt-6">
            What started as a small team of local guides in Uttarkashi has grown
            into one of Uttarakhand's most trusted trekking companies. We have
            led over 10,000 trekkers across 14 legendary trails, from the
            snow-laden forests of Kedarkantha to the high-altitude deserts of
            Rupin Pass.
          </p>
          <p className="text-foreground mt-4">
            Our philosophy is simple: we believe that the Himalayas should be
            experienced, not just visited. Every trek we organize is designed to
            immerse you in the landscape, the culture, and the spirit of these
            mountains. Our guides are not just professionals—they are
            storytellers, naturalists, and friends who grew up in these valleys.
          </p>
          <p className="text-foreground mt-4">
            Safety, sustainability, and authentic experiences are the pillars of
            everything we do. We follow Leave No Trace principles, support local
            communities, and ensure that every trekker returns home with
            memories that last a lifetime.
          </p>
        </div>
      </div>
    </>
  );
}
