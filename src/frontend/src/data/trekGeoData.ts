export interface TrekGeoData {
  slug: string;
  center: [number, number]; // [lng, lat]
  zoom: number;
  routeCoordinates: [number, number][]; // lng, lat pairs for the route line
  campCoordinates: {
    lng: number;
    lat: number;
    day: number;
    campName: string;
  }[];
  elevationProfile: { distance: number; altitude: number }[]; // 20+ points
  dayElevation: {
    day: number;
    name: string;
    startAlt: number;
    endAlt: number;
    gain: number;
    loss: number;
  }[];
  totalDistance: number; // km
  maxAltitude: number; // meters
  baseAltitude: number; // meters
  totalAscent: number; // meters
  totalDescent: number; // meters
  days: number;
}

function buildElevationProfile(
  baseFt: number,
  summitFt: number,
  _days: number,
  totalKm: number,
  points: number,
): { distance: number; altitude: number }[] {
  const baseM = Math.round(baseFt * 0.3048);
  const summitM = Math.round(summitFt * 0.3048);
  const profile: { distance: number; altitude: number }[] = [];
  const half = Math.floor(points / 2);
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    const dist = Math.round((t * totalKm + Number.EPSILON) * 100) / 100;
    let alt: number;
    if (i <= half) {
      const ascentT = i / half;
      alt = Math.round(baseM + (summitM - baseM) * ascentT ** 0.85);
    } else {
      const descentT = (i - half) / (points - 1 - half);
      alt = Math.round(summitM - (summitM - baseM) * descentT ** 0.9);
    }
    profile.push({ distance: dist, altitude: alt });
  }
  return profile;
}

function buildDayElevation(
  days: number,
  baseFt: number,
  summitFt: number,
  names: string[],
): {
  day: number;
  name: string;
  startAlt: number;
  endAlt: number;
  gain: number;
  loss: number;
}[] {
  const baseM = Math.round(baseFt * 0.3048);
  const summitM = Math.round(summitFt * 0.3048);
  const result: {
    day: number;
    name: string;
    startAlt: number;
    endAlt: number;
    gain: number;
    loss: number;
  }[] = [];
  const midDay = Math.ceil(days / 2);
  for (let d = 1; d <= days; d++) {
    const name = names[d - 1] || `Day ${d}`;
    let startAlt: number;
    let endAlt: number;
    if (d === 1) {
      startAlt = baseM;
      endAlt = Math.round(baseM + (summitM - baseM) * 0.18);
    } else if (d < midDay) {
      const prevRatio = (d - 1) / midDay;
      const currRatio = d / midDay;
      startAlt = Math.round(baseM + (summitM - baseM) * prevRatio ** 0.85);
      endAlt = Math.round(baseM + (summitM - baseM) * currRatio ** 0.85);
    } else if (d === midDay) {
      const prevRatio = (d - 1) / midDay;
      startAlt = Math.round(baseM + (summitM - baseM) * prevRatio ** 0.85);
      endAlt = summitM;
    } else if (d === days) {
      const prevRatio = (d - 1 - midDay) / (days - midDay);
      startAlt = Math.round(summitM - (summitM - baseM) * prevRatio ** 0.9);
      endAlt = baseM;
    } else {
      const prevRatio = (d - 1 - midDay) / (days - midDay);
      const currRatio = (d - midDay) / (days - midDay);
      startAlt = Math.round(summitM - (summitM - baseM) * prevRatio ** 0.9);
      endAlt = Math.round(summitM - (summitM - baseM) * currRatio ** 0.9);
    }
    const gain = Math.max(0, endAlt - startAlt);
    const loss = Math.max(0, startAlt - endAlt);
    result.push({ day: d, name, startAlt, endAlt, gain, loss });
  }
  return result;
}

function buildRoutePoints(
  centerLng: number,
  centerLat: number,
  points: number,
  spreadLng: number,
  spreadLat: number,
): [number, number][] {
  const route: [number, number][] = [];
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    const lng =
      centerLng -
      spreadLng / 2 +
      spreadLng * t +
      Math.sin(t * Math.PI * 2) * 0.003;
    const lat =
      centerLat -
      spreadLat / 2 +
      spreadLat * t +
      Math.cos(t * Math.PI * 1.5) * 0.002;
    route.push([
      Math.round(lng * 10000) / 10000,
      Math.round(lat * 10000) / 10000,
    ]);
  }
  return route;
}

function buildCamps(
  route: [number, number][],
  days: number,
  names: string[],
): { lng: number; lat: number; day: number; campName: string }[] {
  const camps: { lng: number; lat: number; day: number; campName: string }[] =
    [];
  const step = Math.floor((route.length - 1) / days);
  for (let d = 1; d <= days; d++) {
    const idx = Math.min(d * step, route.length - 1);
    const [lng, lat] = route[idx];
    camps.push({ lng, lat, day: d, campName: names[d - 1] || `Camp Day ${d}` });
  }
  return camps;
}

export const TREK_GEO_DATA: Record<string, TrekGeoData> = {
  kedarkantha: {
    slug: "kedarkantha",
    center: [78.12, 30.94],
    zoom: 13,
    routeCoordinates: buildRoutePoints(78.12, 30.94, 20, 0.018, 0.024),
    campCoordinates: buildCamps(
      buildRoutePoints(78.12, 30.94, 20, 0.018, 0.024),
      5,
      ["Sankri", "Juda Ka Talab", "Kedarkantha Base", "Hargaon", "Sankri"],
    ),
    elevationProfile: buildElevationProfile(6400, 12500, 5, 20, 24),
    dayElevation: buildDayElevation(5, 6400, 12500, [
      "Sankri to Juda Ka Talab",
      "Juda Ka Talab to Kedarkantha Base",
      "Summit Day",
      "Descent to Hargaon",
      "Return to Sankri",
    ]),
    totalDistance: 20,
    maxAltitude: 3810,
    baseAltitude: 1950,
    totalAscent: 1860,
    totalDescent: 1860,
    days: 5,
  },
  "har-ki-dun": {
    slug: "har-ki-dun",
    center: [78.42, 31.16],
    zoom: 13,
    routeCoordinates: buildRoutePoints(78.42, 31.16, 22, 0.02, 0.028),
    campCoordinates: buildCamps(
      buildRoutePoints(78.42, 31.16, 22, 0.02, 0.028),
      7,
      ["Sankri", "Taluka", "Seema", "Har Ki Dun", "Seema", "Taluka", "Sankri"],
    ),
    elevationProfile: buildElevationProfile(6400, 11675, 7, 40, 28),
    dayElevation: buildDayElevation(7, 6400, 11675, [
      "Sankri to Taluka",
      "Taluka to Seema",
      "Seema to Har Ki Dun",
      "Exploration Day",
      "Har Ki Dun to Seema",
      "Seema to Taluka",
      "Taluka to Sankri",
    ]),
    totalDistance: 40,
    maxAltitude: 3566,
    baseAltitude: 1900,
    totalAscent: 1666,
    totalDescent: 1666,
    days: 7,
  },
  "valley-of-flowers": {
    slug: "valley-of-flowers",
    center: [79.62, 30.75],
    zoom: 13,
    routeCoordinates: buildRoutePoints(79.62, 30.75, 20, 0.016, 0.022),
    campCoordinates: buildCamps(
      buildRoutePoints(79.62, 30.75, 20, 0.016, 0.022),
      6,
      [
        "Govindghat",
        "Ghangaria",
        "Valley of Flowers",
        "Hemkund Sahib",
        "Ghangaria",
        "Govindghat",
      ],
    ),
    elevationProfile: buildElevationProfile(10200, 11778, 6, 38, 26),
    dayElevation: buildDayElevation(6, 10200, 11778, [
      "Govindghat to Ghangaria",
      "Ghangaria to Valley of Flowers",
      "Valley Exploration",
      "Hemkund Sahib Day",
      "Ghangaria to Govindghat",
      "Return Journey",
    ]),
    totalDistance: 38,
    maxAltitude: 3658,
    baseAltitude: 3048,
    totalAscent: 610,
    totalDescent: 610,
    days: 6,
  },
  "rupin-pass": {
    slug: "rupin-pass",
    center: [78.09, 31.2],
    zoom: 12,
    routeCoordinates: buildRoutePoints(78.09, 31.2, 24, 0.025, 0.035),
    campCoordinates: buildCamps(
      buildRoutePoints(78.09, 31.2, 24, 0.025, 0.035),
      8,
      [
        "Dhaula",
        "Sewa",
        "Jiskun",
        "Saruva Khad",
        "Dhanteras Thach",
        "Upper Waterfall",
        "Rupin Pass",
        "Sangla",
      ],
    ),
    elevationProfile: buildElevationProfile(7200, 15250, 8, 52, 30),
    dayElevation: buildDayElevation(8, 7200, 15250, [
      "Dhaula to Sewa",
      "Sewa to Jiskun",
      "Jiskun to Saruva Khad",
      "Saruva Khad to Dhanteras Thach",
      "Dhanteras Thach to Upper Waterfall",
      "Upper Waterfall to Rupin Pass",
      "Rupin Pass to Sangla",
      "Sangla to Shimla",
    ]),
    totalDistance: 52,
    maxAltitude: 4650,
    baseAltitude: 1480,
    totalAscent: 3170,
    totalDescent: 3170,
    days: 8,
  },
  "buran-ghati": {
    slug: "buran-ghati",
    center: [78.0, 31.2],
    zoom: 12,
    routeCoordinates: buildRoutePoints(78.0, 31.2, 22, 0.022, 0.03),
    campCoordinates: buildCamps(
      buildRoutePoints(78.0, 31.2, 22, 0.022, 0.03),
      7,
      [
        "Jiskun",
        "Buran",
        "Litham",
        "Chandranahan Lake",
        "Litham",
        "Dayara",
        "Sangla",
      ],
    ),
    elevationProfile: buildElevationProfile(9600, 15000, 7, 45, 28),
    dayElevation: buildDayElevation(7, 9600, 15000, [
      "Jiskun to Buran",
      "Buran to Litham",
      "Chandranahan Lake Day",
      "Litham to Buran Ghati Base",
      "Pass Crossing to Dayara",
      "Dayara to Sangla",
      "Sangla Departure",
    ]),
    totalDistance: 45,
    maxAltitude: 4580,
    baseAltitude: 2100,
    totalAscent: 2480,
    totalDescent: 2480,
    days: 7,
  },
  "bali-pass": {
    slug: "bali-pass",
    center: [78.23, 31.12],
    zoom: 12,
    routeCoordinates: buildRoutePoints(78.23, 31.12, 24, 0.024, 0.032),
    campCoordinates: buildCamps(
      buildRoutePoints(78.23, 31.12, 24, 0.024, 0.032),
      8,
      [
        "Taluka",
        "Seema",
        "Har Ki Dun",
        "Ruinsara Tal",
        "Devsu Thach",
        "Bali Pass Base",
        "Bali Pass",
        "Yamunotri",
      ],
    ),
    elevationProfile: buildElevationProfile(7000, 16207, 8, 48, 30),
    dayElevation: buildDayElevation(8, 7000, 16207, [
      "Taluka to Seema",
      "Seema to Har Ki Dun",
      "Har Ki Dun to Ruinsara Tal",
      "Ruinsara Tal to Devsu Thach",
      "Devsu Thach to Bali Pass Base",
      "Bali Pass Crossing",
      "Descent to Yamunotri",
      "Yamunotri to Janki Chatti",
    ]),
    totalDistance: 48,
    maxAltitude: 4940,
    baseAltitude: 2150,
    totalAscent: 2790,
    totalDescent: 2790,
    days: 8,
  },
  "borasu-pass": {
    slug: "borasu-pass",
    center: [78.0, 31.1],
    zoom: 12,
    routeCoordinates: buildRoutePoints(78.0, 31.1, 26, 0.028, 0.038),
    campCoordinates: buildCamps(
      buildRoutePoints(78.0, 31.1, 26, 0.028, 0.038),
      8,
      [
        "Sankri",
        "Taluka",
        "Seema",
        "Har Ki Dun",
        "Ruinsara Tal",
        "Borasu Pass Base",
        "Borasu Pass",
        "Chitkul",
      ],
    ),
    elevationProfile: buildElevationProfile(7800, 17100, 8, 55, 32),
    dayElevation: buildDayElevation(8, 7800, 17100, [
      "Sankri to Taluka",
      "Taluka to Seema",
      "Seema to Har Ki Dun",
      "Har Ki Dun to Ruinsara Tal",
      "Ruinsara Tal to Borasu Pass Base",
      "Borasu Pass Crossing",
      "Descent to Chitkul",
      "Chitkul to Shimla",
    ]),
    totalDistance: 55,
    maxAltitude: 5400,
    baseAltitude: 2400,
    totalAscent: 3000,
    totalDescent: 3000,
    days: 8,
  },
  "ruinsara-tal": {
    slug: "ruinsara-tal",
    center: [78.38, 31.18],
    zoom: 13,
    routeCoordinates: buildRoutePoints(78.38, 31.18, 20, 0.018, 0.024),
    campCoordinates: buildCamps(
      buildRoutePoints(78.38, 31.18, 20, 0.018, 0.024),
      6,
      ["Sankri", "Taluka", "Seema", "Ruinsara Tal", "Seema", "Sankri"],
    ),
    elevationProfile: buildElevationProfile(7800, 12205, 6, 42, 26),
    dayElevation: buildDayElevation(6, 7800, 12205, [
      "Sankri to Taluka",
      "Taluka to Seema",
      "Seema to Ruinsara Tal",
      "Ruinsara Exploration Day",
      "Ruinsara to Seema",
      "Seema to Sankri",
    ]),
    totalDistance: 42,
    maxAltitude: 3720,
    baseAltitude: 1900,
    totalAscent: 1820,
    totalDescent: 1820,
    days: 6,
  },
  "dayara-bugyal": {
    slug: "dayara-bugyal",
    center: [78.44, 30.98],
    zoom: 13,
    routeCoordinates: buildRoutePoints(78.44, 30.98, 18, 0.014, 0.02),
    campCoordinates: buildCamps(
      buildRoutePoints(78.44, 30.98, 18, 0.014, 0.02),
      4,
      ["Barsu", "Barnala Tal", "Dayara Bugyal", "Barsu"],
    ),
    elevationProfile: buildElevationProfile(7800, 12064, 4, 18, 24),
    dayElevation: buildDayElevation(4, 7800, 12064, [
      "Barsu to Barnala Tal",
      "Barnala Tal to Dayara Bugyal",
      "Dayara Bugyal Exploration",
      "Descent to Barsu",
    ]),
    totalDistance: 18,
    maxAltitude: 3680,
    baseAltitude: 2440,
    totalAscent: 1240,
    totalDescent: 1240,
    days: 4,
  },
  "nag-tibba": {
    slug: "nag-tibba",
    center: [78.08, 30.54],
    zoom: 13,
    routeCoordinates: buildRoutePoints(78.08, 30.54, 16, 0.01, 0.014),
    campCoordinates: buildCamps(
      buildRoutePoints(78.08, 30.54, 16, 0.01, 0.014),
      2,
      ["Pantwari", "Nag Tibba Summit Camp"],
    ),
    elevationProfile: buildElevationProfile(5800, 9915, 2, 8, 22),
    dayElevation: buildDayElevation(2, 5800, 9915, [
      "Pantwari to Nag Tibba Base",
      "Summit & Return to Pantwari",
    ]),
    totalDistance: 8,
    maxAltitude: 3022,
    baseAltitude: 2250,
    totalAscent: 772,
    totalDescent: 772,
    days: 2,
  },
  "chopta-chandrashila": {
    slug: "chopta-chandrashila",
    center: [79.09, 30.54],
    zoom: 13,
    routeCoordinates: buildRoutePoints(79.09, 30.54, 18, 0.012, 0.018),
    campCoordinates: buildCamps(
      buildRoutePoints(79.09, 30.54, 18, 0.012, 0.018),
      3,
      ["Chopta", "Tungnath", "Chandrashila"],
    ),
    elevationProfile: buildElevationProfile(8700, 13123, 3, 12, 24),
    dayElevation: buildDayElevation(3, 8700, 13123, [
      "Chopta to Tungnath",
      "Tungnath to Chandrashila & Back",
      "Return to Chopta",
    ]),
    totalDistance: 12,
    maxAltitude: 4000,
    baseAltitude: 2680,
    totalAscent: 1320,
    totalDescent: 1320,
    days: 3,
  },
  "phulara-ridge": {
    slug: "phulara-ridge",
    center: [78.33, 31.27],
    zoom: 13,
    routeCoordinates: buildRoutePoints(78.33, 31.27, 20, 0.018, 0.024),
    campCoordinates: buildCamps(
      buildRoutePoints(78.33, 31.27, 20, 0.018, 0.024),
      6,
      ["Sankri", "Sikolta", "Bhoj Gadi", "Phulara Ridge", "Sikolta", "Sankri"],
    ),
    elevationProfile: buildElevationProfile(5400, 12133, 6, 35, 26),
    dayElevation: buildDayElevation(6, 5400, 12133, [
      "Sankri to Sikolta",
      "Sikolta to Bhoj Gadi",
      "Bhoj Gadi to Phulara Ridge",
      "Ridge Walk Day",
      "Phulara to Sikolta",
      "Sikolta to Sankri",
    ]),
    totalDistance: 35,
    maxAltitude: 3700,
    baseAltitude: 2400,
    totalAscent: 1300,
    totalDescent: 1300,
    days: 6,
  },
  "chandernahan-lake": {
    slug: "chandernahan-lake",
    center: [77.68, 31.33],
    zoom: 12,
    routeCoordinates: buildRoutePoints(77.68, 31.33, 22, 0.02, 0.028),
    campCoordinates: buildCamps(
      buildRoutePoints(77.68, 31.33, 22, 0.02, 0.028),
      8,
      [
        "Rohru",
        "Janglik",
        "Dayara Thach",
        "Litham",
        "Chandernahan Lake",
        "Litham",
        "Dayara Thach",
        "Rohru",
      ],
    ),
    elevationProfile: buildElevationProfile(5800, 13800, 8, 48, 28),
    dayElevation: buildDayElevation(8, 5800, 13800, [
      "Rohru to Janglik",
      "Janglik to Dayara Thach",
      "Dayara Thach to Litham",
      "Litham to Chandernahan Lake",
      "Lake Exploration Day",
      "Chandernahan to Litham",
      "Litham to Dayara Thach",
      "Dayara Thach to Rohru",
    ]),
    totalDistance: 48,
    maxAltitude: 4200,
    baseAltitude: 2300,
    totalAscent: 1900,
    totalDescent: 1900,
    days: 8,
  },
  "chaainsheel-bugyal": {
    slug: "chaainsheel-bugyal",
    center: [78.26, 31.13],
    zoom: 12,
    routeCoordinates: buildRoutePoints(78.26, 31.13, 20, 0.018, 0.024),
    campCoordinates: buildCamps(
      buildRoutePoints(78.26, 31.13, 20, 0.018, 0.024),
      7,
      [
        "Mori",
        "Bhitri",
        "Chaainsheel Base",
        "Chaainsheel Bugyal",
        "Bhitri",
        "Mori",
      ],
    ),
    elevationProfile: buildElevationProfile(4800, 11800, 7, 40, 26),
    dayElevation: buildDayElevation(7, 4800, 11800, [
      "Mori to Bhitri",
      "Bhitri to Chaainsheel Base",
      "Base to Chaainsheel Bugyal",
      "Bugyal Exploration Day",
      "Bugyal to Base",
      "Base to Bhitri",
      "Bhitri to Mori",
    ]),
    totalDistance: 40,
    maxAltitude: 3600,
    baseAltitude: 1800,
    totalAscent: 1800,
    totalDescent: 1800,
    days: 7,
  },
};
