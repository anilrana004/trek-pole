import { SEOMeta } from "@/components/SEOMeta";
import { TREKS } from "@/data/treks";
import { useCallback, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

const MAX_COMPARE = 6;

interface TrekMeta {
  fitness: number;
  technical: number;
  crowd: number;
  solitude: number;
  photography: number;
  nightSky: number;
  signatureFeature: string;
  priorTrekNeeded: boolean;
  nearestAirport: string;
  distFromDehradun: number;
  permitRequired: boolean;
  permitName?: string;
  maxGroupSize: number;
  guideLanguage: string;
  unescoListed: boolean;
  wildlife: string;
  meals: string;
  accommodation: string;
  transport: boolean;
  safetyGear: boolean;
  oxygenCylinder: boolean;
  cancellationPolicy: string;
  availability: "OPEN" | "FILLING" | "FULL";
}

const trekMeta: Record<string, TrekMeta> = {
  kedarkantha: {
    fitness: 2,
    technical: 1,
    crowd: 3,
    solitude: 3,
    photography: 4,
    nightSky: 5,
    signatureFeature: "Snowbound summit crater at 12,500ft",
    priorTrekNeeded: false,
    nearestAirport: "Dehradun (DED)",
    distFromDehradun: 200,
    permitRequired: true,
    permitName: "Forest Permit",
    maxGroupSize: 25,
    guideLanguage: "Hindi/English",
    unescoListed: false,
    wildlife: "Monal, Fox, Leopard",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Partial",
    availability: "OPEN",
  },
  "har-ki-dun": {
    fitness: 2,
    technical: 1,
    crowd: 2,
    solitude: 5,
    photography: 5,
    nightSky: 5,
    signatureFeature: "Untouched valley of gods with ancient villages",
    priorTrekNeeded: false,
    nearestAirport: "Dehradun (DED)",
    distFromDehradun: 190,
    permitRequired: true,
    permitName: "Forest Permit",
    maxGroupSize: 20,
    guideLanguage: "Hindi/English",
    unescoListed: false,
    wildlife: "Snow Leopard, Himalayan Tahr",
    meals: "All Meals",
    accommodation: "Mixed",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Partial",
    availability: "OPEN",
  },
  "valley-of-flowers": {
    fitness: 2,
    technical: 1,
    crowd: 4,
    solitude: 2,
    photography: 5,
    nightSky: 3,
    signatureFeature: "UNESCO wildflower paradise with 500+ species",
    priorTrekNeeded: false,
    nearestAirport: "Jolly Grant (DED)",
    distFromDehradun: 300,
    permitRequired: true,
    permitName: "National Park Permit",
    maxGroupSize: 30,
    guideLanguage: "Hindi/English",
    unescoListed: true,
    wildlife: "Snow Leopard, Blue Sheep",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Strict",
    availability: "FILLING",
  },
  "rupin-pass": {
    fitness: 4,
    technical: 3,
    crowd: 2,
    solitude: 4,
    photography: 5,
    nightSky: 5,
    signatureFeature: "Dramatic waterfall-to-snowbridge crossing at 15,250ft",
    priorTrekNeeded: true,
    nearestAirport: "Chandigarh (IXC)",
    distFromDehradun: 240,
    permitRequired: true,
    permitName: "Forest + Inner Line Permit",
    maxGroupSize: 15,
    guideLanguage: "Hindi/English",
    unescoListed: false,
    wildlife: "Monal, Himalayan Griffon",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: true,
    cancellationPolicy: "Partial",
    availability: "OPEN",
  },
  "buran-ghati": {
    fitness: 4,
    technical: 3,
    crowd: 1,
    solitude: 5,
    photography: 4,
    nightSky: 5,
    signatureFeature: "Thrilling rappel descent and glacial crossings",
    priorTrekNeeded: true,
    nearestAirport: "Chandigarh (IXC)",
    distFromDehradun: 260,
    permitRequired: true,
    permitName: "Forest Permit",
    maxGroupSize: 12,
    guideLanguage: "Hindi",
    unescoListed: false,
    wildlife: "Snow Leopard, Himalayan Tahr",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: true,
    cancellationPolicy: "Strict",
    availability: "OPEN",
  },
  "bali-pass": {
    fitness: 5,
    technical: 4,
    crowd: 1,
    solitude: 5,
    photography: 5,
    nightSky: 5,
    signatureFeature: "Highest pass in Govind Wildlife Sanctuary at 16,207ft",
    priorTrekNeeded: true,
    nearestAirport: "Dehradun (DED)",
    distFromDehradun: 195,
    permitRequired: true,
    permitName: "Wildlife Sanctuary Permit",
    maxGroupSize: 10,
    guideLanguage: "Hindi",
    unescoListed: false,
    wildlife: "Snow Leopard, Blue Sheep, Himalayan Wolf",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: true,
    cancellationPolicy: "Strict",
    availability: "OPEN",
  },
  "borasu-pass": {
    fitness: 5,
    technical: 5,
    crowd: 1,
    solitude: 5,
    photography: 5,
    nightSky: 5,
    signatureFeature: "Indo-Tibet border crossing — the Himalayan extreme",
    priorTrekNeeded: true,
    nearestAirport: "Chandigarh (IXC)",
    distFromDehradun: 270,
    permitRequired: true,
    permitName: "Inner Line Permit",
    maxGroupSize: 8,
    guideLanguage: "Hindi",
    unescoListed: false,
    wildlife: "Snow Leopard, Tibetan Wolf",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: true,
    cancellationPolicy: "Strict",
    availability: "OPEN",
  },
  "ruinsara-tal": {
    fitness: 3,
    technical: 2,
    crowd: 1,
    solitude: 5,
    photography: 5,
    nightSky: 5,
    signatureFeature: "Sacred glacial lake below Swargarohini peaks",
    priorTrekNeeded: false,
    nearestAirport: "Dehradun (DED)",
    distFromDehradun: 185,
    permitRequired: true,
    permitName: "Forest Permit",
    maxGroupSize: 15,
    guideLanguage: "Hindi/English",
    unescoListed: false,
    wildlife: "Snow Leopard, Musk Deer",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Partial",
    availability: "OPEN",
  },
  "dayara-bugyal": {
    fitness: 1,
    technical: 1,
    crowd: 3,
    solitude: 3,
    photography: 4,
    nightSky: 4,
    signatureFeature: "Asia's finest alpine meadow at 12,000ft",
    priorTrekNeeded: false,
    nearestAirport: "Dehradun (DED)",
    distFromDehradun: 220,
    permitRequired: false,
    maxGroupSize: 30,
    guideLanguage: "Hindi/English",
    unescoListed: false,
    wildlife: "Monal, Himalayan Fox",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Free",
    availability: "OPEN",
  },
  "nag-tibba": {
    fitness: 1,
    technical: 1,
    crowd: 3,
    solitude: 3,
    photography: 3,
    nightSky: 4,
    signatureFeature: "Best weekend trek — Delhi to summit and back",
    priorTrekNeeded: false,
    nearestAirport: "Dehradun (DED)",
    distFromDehradun: 85,
    permitRequired: false,
    maxGroupSize: 40,
    guideLanguage: "Hindi/English",
    unescoListed: false,
    wildlife: "Barking Deer, Leopard",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Free",
    availability: "OPEN",
  },
  "chopta-chandrashila": {
    fitness: 2,
    technical: 1,
    crowd: 3,
    solitude: 3,
    photography: 4,
    nightSky: 5,
    signatureFeature: "Tungnath temple trek to 13,123ft panoramic summit",
    priorTrekNeeded: false,
    nearestAirport: "Jolly Grant (DED)",
    distFromDehradun: 260,
    permitRequired: false,
    maxGroupSize: 30,
    guideLanguage: "Hindi/English",
    unescoListed: false,
    wildlife: "Monal, Himalayan Marmot",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Partial",
    availability: "OPEN",
  },
  "phulara-ridge": {
    fitness: 3,
    technical: 2,
    crowd: 1,
    solitude: 5,
    photography: 5,
    nightSky: 5,
    signatureFeature: "Continuous ridge walk — camping at sky level",
    priorTrekNeeded: false,
    nearestAirport: "Dehradun (DED)",
    distFromDehradun: 215,
    permitRequired: true,
    permitName: "Forest Permit",
    maxGroupSize: 15,
    guideLanguage: "Hindi/English",
    unescoListed: false,
    wildlife: "Monal, Himalayan Fox, Griffon",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Partial",
    availability: "OPEN",
  },
  "chandernahan-lake": {
    fitness: 3,
    technical: 2,
    crowd: 1,
    solitude: 5,
    photography: 5,
    nightSky: 5,
    signatureFeature: "Hidden glacial lake with ancient forest trail",
    priorTrekNeeded: false,
    nearestAirport: "Chandigarh (IXC)",
    distFromDehradun: 280,
    permitRequired: true,
    permitName: "Forest Permit",
    maxGroupSize: 15,
    guideLanguage: "Hindi",
    unescoListed: false,
    wildlife: "Himalayan Tahr, Snow Leopard",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Partial",
    availability: "OPEN",
  },
  "chaainsheel-bugyal": {
    fitness: 2,
    technical: 1,
    crowd: 1,
    solitude: 5,
    photography: 4,
    nightSky: 5,
    signatureFeature: "Undiscovered meadow beyond Tons Valley",
    priorTrekNeeded: false,
    nearestAirport: "Dehradun (DED)",
    distFromDehradun: 180,
    permitRequired: true,
    permitName: "Forest Permit",
    maxGroupSize: 20,
    guideLanguage: "Hindi",
    unescoListed: false,
    wildlife: "Himalayan Fox, Monal, Musk Deer",
    meals: "All Meals",
    accommodation: "Tents",
    transport: true,
    safetyGear: true,
    oxygenCylinder: false,
    cancellationPolicy: "Free",
    availability: "OPEN",
  },
};

function getMeta(slug: string): TrekMeta | undefined {
  return trekMeta[slug];
}

function getBestPickScore(trek: (typeof TREKS)[0]): number {
  const meta = getMeta(trek.slug);
  if (!meta) return 0;
  return (
    (5 - meta.fitness) * 2 +
    meta.photography +
    meta.nightSky +
    meta.solitude +
    trek.altitude / 1000
  );
}

function RatingDots({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <span className="inline-flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: static star dots, order never changes
          key={i}
          className={i < value ? "text-[#E8541A]" : "text-[#D0D8E8]"}
        >
          {i < value ? "●" : "○"}
        </span>
      ))}
    </span>
  );
}

function AvailabilityBadge({
  status,
}: { status: "OPEN" | "FILLING" | "FULL" }) {
  const styles: Record<string, string> = {
    OPEN: "bg-emerald-100 text-emerald-800",
    FILLING: "bg-amber-100 text-amber-800",
    FULL: "bg-red-100 text-red-800",
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-medium ${styles[status] || styles.OPEN}`}
    >
      {status}
    </span>
  );
}

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const colors: Record<string, string> = {
    Easy: "bg-emerald-100 text-emerald-800",
    "Easy–Moderate": "bg-emerald-100 text-emerald-800",
    Moderate: "bg-amber-100 text-amber-800",
    "Moderate–Difficult": "bg-amber-100 text-amber-800",
    Difficult: "bg-orange-100 text-orange-800",
    "Very Difficult": "bg-orange-100 text-orange-800",
    Extreme: "bg-red-100 text-red-800",
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-medium ${colors[difficulty] || "bg-muted text-muted-foreground"}`}
    >
      {difficulty}
    </span>
  );
}

function getCampingNights(duration: string): number {
  const match = duration.match(/(\d+)D/);
  return match ? Number.parseInt(match[1]) - 1 : 0;
}

function getTotalDistance(itineraryLength: number, duration: string): string {
  const days = Number.parseInt(duration.match(/(\d+)D/)?.[1] || "0");
  const dist = itineraryLength > 0 ? itineraryLength * 8 : days * 8;
  return `${dist} km`;
}

function getPermits(trek: (typeof TREKS)[0]): string {
  if (!trek.permits || trek.permits.length === 0) return "None required";
  const required = trek.permits.filter((p) => p.required);
  if (required.length === 0) return "None required";
  return required.map((p) => p.name).join(", ");
}

function getPermitCost(trek: (typeof TREKS)[0]): string {
  if (!trek.permits || trek.permits.length === 0) return "₹0";
  const required = trek.permits.filter((p) => p.required);
  if (required.length === 0) return "₹0";
  const costs: Record<string, number> = {
    "Forest Permit": 150,
    "National Park Entry": 600,
    "Wildlife Sanctuary": 300,
    "Inner Line Permit": 500,
    "Trekking Permit": 200,
    "Camping Permit": 100,
  };
  let total = 0;
  for (const p of required) {
    total += costs[p.name] || 200;
  }
  return `₹${total}`;
}

function getFloraFauna(trek: (typeof TREKS)[0]): string {
  if (trek.floraFauna) return trek.floraFauna;
  const alt = trek.altitude;
  if (alt > 15000) return "Alpine meadows, snow leopards, Himalayan tahrs";
  if (alt > 12000) return "Rhododendrons, blue sheep, Himalayan monal";
  return "Oak forests, langurs, Himalayan black bears";
}

function getSavings(trek: (typeof TREKS)[0]): string {
  if (trek.originalPrice && trek.originalPrice > trek.price) {
    const save = trek.originalPrice - trek.price;
    return `Save ₹${save.toLocaleString()}`;
  }
  return "—";
}

interface CompareGroup {
  label: string;
  rows: {
    label: string;
    key: string;
    getValue: (trek: (typeof TREKS)[0]) => string | number | React.ReactNode;
    bestValue?: "min" | "max" | "highest";
  }[];
}

export default function Compare() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const urlSlugs = searchParams.get("treks")?.split(",").filter(Boolean) || [];
  const defaultSlugs =
    urlSlugs.length >= 2
      ? urlSlugs
      : ["kedarkantha", "har-ki-dun", "rupin-pass", "valley-of-flowers"];
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(defaultSlugs);
  const [showComparison, setShowComparison] = useState(
    defaultSlugs.length >= 2,
  );

  const activeTreks = useMemo(
    () => TREKS.filter((t) => selectedSlugs.includes(t.slug)),
    [selectedSlugs],
  );

  const bestPick = useMemo(() => {
    if (activeTreks.length === 0) return null;
    return activeTreks.reduce((best, trek) =>
      getBestPickScore(trek) > getBestPickScore(best) ? trek : best,
    );
  }, [activeTreks]);

  const toggleTrek = useCallback(
    (slug: string) => {
      setSelectedSlugs((prev) => {
        if (prev.includes(slug)) {
          const next = prev.filter((s) => s !== slug);
          setSearchParams({ treks: next.join(",") });
          if (next.length < 2) setShowComparison(false);
          return next;
        }
        if (prev.length >= MAX_COMPARE) {
          toast.error(`You can compare up to ${MAX_COMPARE} treks at once`);
          return prev;
        }
        const next = [...prev, slug];
        setSearchParams({ treks: next.join(",") });
        return next;
      });
    },
    [setSearchParams],
  );

  const resetSelection = useCallback(() => {
    setSelectedSlugs([]);
    setShowComparison(false);
    setSearchParams({});
  }, [setSearchParams]);

  const compareGroups: CompareGroup[] = useMemo(
    () => [
      {
        label: "PHYSICAL",
        rows: [
          {
            label: "Altitude",
            key: "altitude",
            getValue: (t) => `${t.altitude.toLocaleString()} ft`,
            bestValue: "max",
          },
          {
            label: "Duration",
            key: "duration",
            getValue: (t) => t.duration,
            bestValue: "max",
          },
          {
            label: "Difficulty",
            key: "difficulty",
            getValue: (t) => <DifficultyBadge difficulty={t.difficulty} />,
          },
          {
            label: "Fitness Required",
            key: "fitness",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta ? <RatingDots value={meta.fitness} /> : "—";
            },
          },
          {
            label: "Technical",
            key: "technical",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta ? <RatingDots value={meta.technical} /> : "—";
            },
          },
          {
            label: "Min. Age",
            key: "minAge",
            getValue: (t) => {
              const d = t.difficulty.toLowerCase();
              if (d.includes("extreme")) return "18+";
              if (d.includes("very difficult")) return "16+";
              if (d.includes("difficult")) return "14+";
              if (d.includes("moderate")) return "10+";
              return "8+";
            },
          },
        ],
      },
      {
        label: "ROUTE & TERRAIN",
        rows: [
          {
            label: "Trek Type",
            key: "trekType",
            getValue: (t) => {
              if (t.slug.includes("pass")) return "Point-to-point crossover";
              if (t.slug.includes("valley") || t.slug.includes("bugyal"))
                return "Loop trail";
              return "Out-and-back";
            },
          },
          {
            label: "Base Camp",
            key: "basecamp",
            getValue: (t) => t.base || "Sankri",
          },
          {
            label: "Total Distance",
            key: "distance",
            getValue: (t) =>
              getTotalDistance(t.itinerary?.length || 0, t.duration),
          },
          {
            label: "Camping Nights",
            key: "camping",
            getValue: (t) => `${getCampingNights(t.duration)} nights`,
          },
          {
            label: "Best Months",
            key: "months",
            getValue: (t) => t.bestSeason,
          },
          {
            label: "Flora & Fauna",
            key: "flora",
            getValue: (t) => getFloraFauna(t),
          },
          {
            label: "Wildlife",
            key: "wildlife",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.wildlife || "—";
            },
          },
        ],
      },
      {
        label: "EXPERIENCE",
        rows: [
          {
            label: "Crowd Level",
            key: "crowd",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta ? <RatingDots value={meta.crowd} /> : "—";
            },
          },
          {
            label: "Solitude",
            key: "solitude",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta ? <RatingDots value={meta.solitude} /> : "—";
            },
          },
          {
            label: "Photography",
            key: "photography",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta ? <RatingDots value={meta.photography} /> : "—";
            },
          },
          {
            label: "Night Sky",
            key: "nightSky",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta ? <RatingDots value={meta.nightSky} /> : "—";
            },
          },
          {
            label: "Signature Feature",
            key: "signature",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.signatureFeature || "—";
            },
          },
          {
            label: "Prior Trek Needed",
            key: "priorTrek",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.priorTrekNeeded ? "Yes" : "No";
            },
          },
        ],
      },
      {
        label: "LOGISTICS",
        rows: [
          {
            label: "Nearest Airport",
            key: "airport",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.nearestAirport || "—";
            },
          },
          {
            label: "Dist. from Dehradun",
            key: "distDehradun",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta ? `${meta.distFromDehradun} km` : "—";
            },
          },
          {
            label: "Permits Required",
            key: "permits",
            getValue: (t) => getPermits(t),
          },
          {
            label: "Permit Cost",
            key: "permitCost",
            getValue: (t) => getPermitCost(t),
            bestValue: "min",
          },
          {
            label: "Max Group Size",
            key: "maxGroup",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.maxGroupSize.toString() || "—";
            },
          },
          {
            label: "Guide Language",
            key: "guideLang",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.guideLanguage || "—";
            },
          },
          {
            label: "UNESCO Listed",
            key: "unesco",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.unescoListed ? "Yes" : "No";
            },
          },
        ],
      },
      {
        label: "INCLUSIONS",
        rows: [
          {
            label: "Meals",
            key: "meals",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.meals || "All Meals";
            },
          },
          {
            label: "Accommodation",
            key: "accommodation",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.accommodation || "Tents";
            },
          },
          {
            label: "Transport",
            key: "transport",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.transport ? "Included" : "Not included";
            },
          },
          {
            label: "Safety Gear",
            key: "safetyGear",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.safetyGear ? "Provided" : "—";
            },
          },
          {
            label: "Oxygen Cylinder",
            key: "oxygen",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.oxygenCylinder ? "Carried" : "—";
            },
          },
          {
            label: "Cancellation",
            key: "cancellation",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta?.cancellationPolicy || "—";
            },
          },
          {
            label: "Availability",
            key: "availability",
            getValue: (t) => {
              const meta = getMeta(t.slug);
              return meta ? (
                <AvailabilityBadge status={meta.availability} />
              ) : (
                "—"
              );
            },
          },
        ],
      },
      {
        label: "COSTS",
        rows: [
          {
            label: "Price",
            key: "price",
            getValue: (t) => `₹${t.price.toLocaleString()}`,
            bestValue: "min",
          },
          {
            label: "Original Price",
            key: "originalPrice",
            getValue: (t) =>
              t.originalPrice ? `₹${t.originalPrice.toLocaleString()}` : "—",
          },
          { label: "Savings", key: "savings", getValue: (t) => getSavings(t) },
          {
            label: "Rating",
            key: "rating",
            getValue: (t) => `${t.rating}★ (${t.reviewCount})`,
            bestValue: "max",
          },
        ],
      },
    ],
    [],
  );

  function isBestValue(
    rowKey: string,
    trek: (typeof TREKS)[0],
    bestValue?: "min" | "max" | "highest",
  ): boolean {
    if (!bestValue || activeTreks.length < 2) return false;

    const values = activeTreks.map((t) => {
      if (rowKey === "altitude") return t.altitude;
      if (rowKey === "price") return t.price;
      if (rowKey === "rating") return t.rating;
      if (rowKey === "duration") {
        const match = t.duration.match(/(\d+)D/);
        return match ? Number.parseInt(match[1]) : 0;
      }
      if (rowKey === "permitCost") {
        const cost = getPermitCost(t);
        const num = Number.parseInt(cost.replace(/[^0-9]/g, "")) || 0;
        return num;
      }
      return 0;
    });

    const trekIndex = activeTreks.indexOf(trek);
    const trekValue = values[trekIndex];

    if (bestValue === "min") return trekValue === Math.min(...values);
    if (bestValue === "max" || bestValue === "highest")
      return trekValue === Math.max(...values);
    return false;
  }

  return (
    <>
      <SEOMeta
        title="Compare Treks"
        description="Side-by-side comparison of Himalayan treks. Compare altitude, difficulty, price, duration, and more across 25+ parameters."
      />
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="flex items-baseline gap-4 mb-4">
            <h1 className="font-display text-6xl lg:text-8xl text-foreground">
              COMPARE
            </h1>
            <h1
              className="font-display text-6xl lg:text-8xl text-transparent"
              style={{ WebkitTextStroke: "2px hsl(var(--foreground))" }}
            >
              TREKS
            </h1>
          </div>
          <p className="font-mono text-sm text-muted-foreground max-w-xl">
            Select 2–6 treks to compare side-by-side across 25+ parameters.
            Best-value cells are highlighted automatically.
          </p>
        </div>

        {/* Trek Selector Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl text-foreground">
              SELECT TREKS TO COMPARE
            </h2>
            <div className="flex items-center gap-4">
              {selectedSlugs.length > 0 && (
                <button
                  type="button"
                  onClick={resetSelection}
                  className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-ocid="compare.reset_button"
                >
                  Reset
                </button>
              )}
              <span className="font-mono text-sm text-muted-foreground">
                {selectedSlugs.length}/{MAX_COMPARE} selected
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {TREKS.map((trek) => {
              const isSelected = selectedSlugs.includes(trek.slug);
              return (
                <button
                  type="button"
                  key={trek.slug}
                  onClick={() => toggleTrek(trek.slug)}
                  className={`relative group text-left border-2 transition-all duration-200 ${
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50 bg-card"
                  }`}
                  data-ocid={`compare.select.${trek.slug}`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={trek.image}
                      alt={trek.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-primary text-primary-foreground flex items-center justify-center font-mono text-xs font-bold">
                        {selectedSlugs.indexOf(trek.slug) + 1}
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-display text-lg text-foreground leading-tight">
                      {trek.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-mono text-xs text-muted-foreground">
                        {trek.altitude.toLocaleString()} ft
                      </span>
                      <span className="text-muted-foreground">·</span>
                      <span className="font-mono text-xs text-primary">
                        ₹{trek.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Compare Button */}
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => {
                if (selectedSlugs.length < 2) {
                  toast.error("Select at least 2 treks to compare");
                  return;
                }
                setShowComparison(true);
              }}
              disabled={selectedSlugs.length < 2}
              className={`font-display text-lg px-12 py-4 transition-all ${
                selectedSlugs.length >= 2
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
              data-ocid="compare.compare_button"
            >
              COMPARE {selectedSlugs.length} TREK
              {selectedSlugs.length !== 1 ? "S" : ""}
            </button>
          </div>
        </div>

        {/* Best Pick Banner */}
        {showComparison && bestPick && activeTreks.length >= 2 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
            <div className="bg-[#1A2A4A] p-4 flex items-center gap-4">
              <span className="font-display text-sm text-white tracking-wider">
                BEST PICK
              </span>
              <span className="font-display text-xl text-[#E8541A]">
                {bestPick.name}
              </span>
              <span className="font-mono text-xs text-white/70">
                Score: {getBestPickScore(bestPick).toFixed(1)}
              </span>
            </div>
          </div>
        )}

        {/* Comparison Table */}
        {showComparison && activeTreks.length >= 2 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <div className="overflow-x-auto">
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                {/* Sticky Header */}
                <thead className="sticky top-0 z-20">
                  <tr>
                    <th
                      className="sticky left-0 z-30 bg-background p-4 text-left border-b-2 border-primary"
                      style={{ minWidth: 200 }}
                    >
                      <span className="font-display text-sm text-muted-foreground tracking-wider">
                        PARAMETER
                      </span>
                    </th>
                    {activeTreks.map((trek) => (
                      <th
                        key={trek.slug}
                        className="p-4 text-left border-b-2 border-primary bg-background"
                        style={{ minWidth: 200 }}
                      >
                        <div className="space-y-2">
                          <h3 className="font-display text-xl text-primary leading-tight">
                            {trek.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-muted-foreground">
                              {trek.altitude.toLocaleString()} ft
                            </span>
                            <span className="font-mono text-xs text-primary">
                              ₹{trek.price.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {compareGroups.map((group) => (
                    <>
                      {/* Group Header */}
                      <tr key={group.label}>
                        <td
                          colSpan={activeTreks.length + 1}
                          style={{
                            background: "#1A2A4A",
                            padding: "12px 16px",
                          }}
                        >
                          <span className="font-display text-sm text-white tracking-wider">
                            {group.label}
                          </span>
                        </td>
                      </tr>

                      {/* Group Rows */}
                      {group.rows.map((row) => (
                        <tr
                          key={row.key}
                          className="border-b border-border hover:bg-muted/30 transition-colors"
                        >
                          <td
                            className="sticky left-0 z-10 p-4 font-mono text-sm text-muted-foreground border-r border-border"
                            style={{ background: "white", width: 220 }}
                          >
                            {row.label}
                          </td>
                          {activeTreks.map((trek) => {
                            const isBest = isBestValue(
                              row.key,
                              trek,
                              row.bestValue,
                            );
                            const value = row.getValue(trek);
                            return (
                              <td
                                key={trek.slug}
                                className="p-4 font-mono text-sm"
                                style={{
                                  textAlign: "center",
                                  minWidth: 200,
                                  background: isBest
                                    ? "rgba(232,84,26,0.08)"
                                    : undefined,
                                  borderLeft: isBest
                                    ? "2px solid #E8541A"
                                    : undefined,
                                }}
                              >
                                <span
                                  className={
                                    isBest
                                      ? "text-primary font-semibold"
                                      : "text-foreground"
                                  }
                                >
                                  {value}
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </>
                  ))}

                  {/* CTA Row */}
                  <tr>
                    <td
                      className="sticky left-0 z-10 bg-background p-4 font-mono text-sm text-muted-foreground border-r border-border"
                      style={{ width: 220 }}
                    >
                      ACTIONS
                    </td>
                    {activeTreks.map((trek) => (
                      <td
                        key={trek.slug}
                        className="p-4 space-y-2"
                        style={{ minWidth: 200 }}
                      >
                        <button
                          type="button"
                          onClick={() => navigate(`/book/${trek.slug}`)}
                          className="w-full font-display text-sm bg-primary text-primary-foreground py-3 hover:bg-primary/90 transition-colors"
                          data-ocid={`compare.book.${trek.slug}`}
                        >
                          BOOK NOW →
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/treks/${trek.slug}`)}
                          className="w-full font-display text-sm border border-foreground text-foreground py-3 hover:bg-foreground hover:text-background transition-colors"
                          data-ocid={`compare.details.${trek.slug}`}
                        >
                          DETAILS →
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
