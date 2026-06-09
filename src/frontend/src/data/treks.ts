export interface TrekDay {
  day: number;
  title: string;
  description: string;
  altitudeGain?: number;
  altitudeLoss?: number;
  campsite?: string;
  distance?: string;
  proTip?: string;
}

export interface TrekFAQ {
  question: string;
  answer: string;
}

export interface TrekReview {
  name: string;
  trekDate: string;
  rating: number;
  text: string;
  avatar?: string;
}

export interface TrekBatch {
  date: string;
  seats: number;
  totalSeats: number;
  price: number;
  status: "open" | "filling" | "full";
}

export interface Trek {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  altitude: number;
  duration: string;
  difficulty:
    | "Easy"
    | "Easy–Moderate"
    | "Moderate"
    | "Moderate–Difficult"
    | "Difficult"
    | "Very Difficult"
    | "Extreme";
  base: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  image: string;
  gallery: string[];
  video?: string;
  overview: string;
  story: string[];
  highlights: string[];
  itinerary: TrekDay[];
  inclusions: string[];
  exclusions: string[];
  gearList: { category: string; items: string[] }[];
  permits: { name: string; description: string; required: boolean }[];
  faqs: TrekFAQ[];
  reviews: TrekReview[];
  batches: TrekBatch[];
  weatherStation?: string;
  coordinates?: { lat: number; lng: number };
  bestSeason: string;
  floraFauna?: string;
}

const createBatches = (basePrice: number): TrekBatch[] => [
  {
    date: "2025-01-15",
    seats: 4,
    totalSeats: 15,
    price: basePrice,
    status: "filling",
  },
  {
    date: "2025-01-22",
    seats: 12,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-02-05",
    seats: 15,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-02-12",
    seats: 8,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-03-01",
    seats: 15,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-03-15",
    seats: 10,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-04-05",
    seats: 14,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-04-20",
    seats: 6,
    totalSeats: 15,
    price: basePrice,
    status: "filling",
  },
  {
    date: "2025-05-10",
    seats: 15,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-05-25",
    seats: 11,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-06-15",
    seats: 15,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-09-01",
    seats: 13,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-09-15",
    seats: 7,
    totalSeats: 15,
    price: basePrice,
    status: "filling",
  },
  {
    date: "2025-10-01",
    seats: 15,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-10-20",
    seats: 9,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-11-10",
    seats: 15,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
  {
    date: "2025-11-25",
    seats: 5,
    totalSeats: 15,
    price: basePrice,
    status: "filling",
  },
  {
    date: "2025-12-10",
    seats: 15,
    totalSeats: 15,
    price: basePrice,
    status: "open",
  },
];

const commonGearList = [
  {
    category: "Mandatory",
    items: [
      "Trekking shoes (high ankle, waterproof)",
      "Backpack (50-60L with rain cover)",
      "Warm layers (fleece + down jacket)",
      "Thermal innerwear (top & bottom)",
      "Woolen cap + sun cap",
      "Waterproof gloves + woolen gloves",
      "Sunglasses (UV400)",
      "Headlamp with extra batteries",
      "Trekking poles (pair)",
      "Water bottles (2x1L)",
      "Personal first-aid kit",
      "Sunscreen SPF 50+",
      "Lip balm",
      "Toiletries + quick-dry towel",
    ],
  },
  {
    category: "Recommended",
    items: [
      "Gaiters",
      "Camp shoes (crocs/slippers)",
      "Power bank (10,000mAh+)",
      "Dry bags for electronics",
      "Trekking snacks (energy bars, nuts)",
      "Notebook + pen",
      "Camera with extra batteries",
    ],
  },
  {
    category: "Available for Rent",
    items: [
      "Sleeping bag (-10°C rated)",
      "Trekking poles",
      "Gaiters",
      "Down jacket",
      "Rucksack",
    ],
  },
];

const commonInclusions = [
  "All meals from Day 1 dinner to last day breakfast",
  "Accommodation in tents / guesthouses",
  "Trekking permits and forest entry fees",
  "Experienced trek leader + support staff",
  "First-aid kit and oxygen cylinder",
  "Transport from base to roadhead (where applicable)",
  "All camping equipment (tents, sleeping bags, mats)",
  "Safety equipment (ropes, harnesses where needed)",
];

const commonExclusions = [
  "Personal expenses and tips",
  "Travel insurance",
  "Transport to base village (unless specified)",
  "Personal gear rental (unless included)",
  "Meals during transit",
  "Emergency evacuation costs",
  "Anything not mentioned in inclusions",
];

const commonPermits = [
  {
    name: "Forest Entry Permit",
    description: "Required for all treks in Uttarakhand forest divisions",
    required: true,
  },
  {
    name: "Inner Line Permit",
    description: "Required for treks near border areas (Borasu Pass)",
    required: true,
  },
  {
    name: "National Park Entry",
    description: "Required for Valley of Flowers and Nanda Devi region",
    required: true,
  },
  {
    name: "Aadhaar Card",
    description: "Mandatory ID proof for all trekkers",
    required: true,
  },
  {
    name: "Medical Certificate",
    description: "Required for treks above 15,000 ft",
    required: true,
  },
];

const commonReviews: TrekReview[] = [
  {
    name: "Arjun Mehta",
    trekDate: "Dec 2024",
    rating: 5,
    text: "The snow-covered summit of Kedarkantha at sunrise is something I will carry with me forever. Trek Pole made every moment seamless.",
  },
  {
    name: "Priya Sharma",
    trekDate: "Oct 2024",
    rating: 5,
    text: "Professional guides, excellent food, and a camaraderie that formed within hours. This is how Himalayan trekking should be done.",
  },
  {
    name: "Rahul Verma",
    trekDate: "Sep 2024",
    rating: 4,
    text: "Challenging but incredibly rewarding. The team was supportive and safety was never compromised.",
  },
  {
    name: "Sneha Patel",
    trekDate: "Aug 2024",
    rating: 5,
    text: "I have done four treks with Trek Pole now. Each one better than the last. The attention to detail is unmatched.",
  },
  {
    name: "Karan Joshi",
    trekDate: "Jul 2024",
    rating: 5,
    text: "The guides know these mountains like the back of their hand. Felt completely safe even on the most technical sections.",
  },
];

export const TREKS: Trek[] = [
  {
    id: "kedarkantha",
    slug: "kedarkantha",
    name: "Kedarkantha",
    tagline: "The Winter Summit That Defines Himalayan Trekking",
    altitude: 12500,
    duration: "5D/4N",
    difficulty: "Easy–Moderate",
    base: "Sankri",
    price: 5999,
    originalPrice: 7499,
    rating: 4.9,
    reviewCount: 2847,
    badge: "Winter Favorite",
    image: "/assets/images/treks/kedarkantha.jpg",
    gallery: [
      "/assets/images/treks/kedarkantha-1.jpg",
      "/assets/images/treks/kedarkantha-2.jpg",
      "/assets/images/treks/kedarkantha-3.jpg",
    ],
    video: "/assets/videos/kedarkantha.mp4",
    overview:
      "Kedarkantha is the crown jewel of winter trekking in India. At 12,500 feet, this summit offers a 360-degree panorama of the Greater Himalayas that has captivated trekkers for decades. The trail winds through Govind National Park, past frozen Juda Ka Talab, and up a ridge that delivers one of the most photogenic summit views in the Indian Himalayas.",
    story: [
      "The first time I saw Kedarkantha, it was from the window of a battered jeep winding up to Sankri. The mountain rose above the pine forest like a promise — snow-capped, silent, waiting. That was seven years ago, and I have returned every winter since.",
      "The trail begins in the village of Sankri, where wooden houses smoke against the cold and the air carries the scent of pine and woodfire. Within an hour, you leave the last settlement behind and enter a world of silence broken only by the crunch of snow underfoot and the occasional call of a Himalayan magpie.",
      "Juda Ka Talab, the frozen lake at 9,100 feet, is where the trek reveals its true character. In December, the lake is a sheet of black ice surrounded by snow-laden oaks. Camp here on the second night, and if the sky is clear, you will see more stars than you believed existed.",
      "The summit day begins in darkness. Headlamps cut through the pre-dawn cold as you climb the ridge. The gradient is steady, unrelenting but never technical. And then, suddenly, you are there — 12,500 feet, the entire Bandarpunch massif spread before you, Swargarohini catching the first light, and the valleys below still locked in shadow.",
      "Kedarkantha is not the highest summit you will climb. But it may be the one that stays with you longest. There is something about standing on that ridge, wind in your face, the world falling away on every side, that changes how you see mountains — and yourself.",
    ],
    highlights: [
      "360° summit panorama of 13 Himalayan peaks including Swargarohini and Bandarpunch",
      "Frozen Juda Ka Talab — a high-altitude lake encased in winter ice",
      "Dense pine and oak forests of Govind National Park",
      "Perfect beginner summit — no technical climbing required",
      "Stunning campsite locations with mountain views",
      "Rich birdlife including Himalayan monal and magpie",
      "Snow-covered meadows ideal for photography",
      "Cultural immersion in Jaunsari villages along the trail",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Sankri",
        description:
          "Drive 200 km through Mussoorie and Purola to reach the trailhead village of Sankri. Evening briefing and gear check.",
        distance: "200 km drive",
        campsite: "Sankri Guesthouse",
        proTip:
          "Keep your camera ready after Purola — the drive offers stunning valley views.",
      },
      {
        day: 2,
        title: "Sankri to Juda Ka Talab",
        description:
          "Trek through dense pine forest, crossing streams and meadows. Reach the frozen lake by afternoon.",
        altitudeGain: 2800,
        altitudeLoss: 0,
        distance: "4 km",
        campsite: "Juda Ka Talab",
        proTip:
          "The oak forest near the lake is magical in afternoon light — perfect for photography.",
      },
      {
        day: 3,
        title: "Juda Ka Talab to Kedarkantha Base",
        description:
          "Gradual ascent through snow-covered meadows. Views of the summit ridge begin to open up.",
        altitudeGain: 1500,
        altitudeLoss: 0,
        distance: "4 km",
        campsite: "Kedarkantha Base",
        proTip:
          "This is your acclimatization day — hydrate well and sleep early for summit push.",
      },
      {
        day: 4,
        title: "Summit Day & Descent to Hargaon",
        description:
          "Pre-dawn start for the summit. 360° views from the top. Descend to Hargaon campsite.",
        altitudeGain: 2000,
        altitudeLoss: 3500,
        distance: "6 km",
        campsite: "Hargaon",
        proTip:
          "Start by 3 AM to catch sunrise from the summit — the golden hour here is unforgettable.",
      },
      {
        day: 5,
        title: "Hargaon to Sankri & Drive to Dehradun",
        description:
          "Easy descent through pine forest back to Sankri. Drive back to Dehradun by evening.",
        altitudeGain: 0,
        altitudeLoss: 2800,
        distance: "4 km trek + 200 km drive",
        campsite: "N/A",
        proTip:
          "The trail from Hargaon to Sankri is beautiful in morning light — take your time.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "Is Kedarkantha safe for first-time trekkers?",
        answer:
          "Absolutely. Kedarkantha is graded Easy–Moderate and is one of the safest summit treks for beginners. The trail is well-defined, and our guides provide thorough briefings. No technical climbing is required.",
      },
      {
        question: "What is the best time to do Kedarkantha?",
        answer:
          "December to March offers the classic winter experience with snow. April–June brings rhododendron blooms. September–November has clear skies and stable weather.",
      },
      {
        question: "How cold does it get on the summit?",
        answer:
          "Temperatures at the summit can drop to -10°C to -15°C in peak winter. Proper layering and our provided sleeping bags (-10°C rated) keep you comfortable.",
      },
      {
        question: "What is the mobile network coverage like?",
        answer:
          "BSNL works intermittently in Sankri. There is no network on the trail. We carry satellite communicators for emergencies.",
      },
      {
        question: "Can I rent trekking gear?",
        answer:
          "Yes, we offer sleeping bags, trekking poles, down jackets, and rucksacks for rent at nominal charges. Book in advance during peak season.",
      },
      {
        question: "What is the group size?",
        answer:
          "Our batches are capped at 15 trekkers with a guide-to-trekker ratio of 1:8. This ensures personal attention and safety.",
      },
      {
        question: "Is there an age limit?",
        answer:
          "We accept trekkers aged 12 to 60. Those above 50 require a medical certificate. Children under 16 must be accompanied by a parent.",
      },
      {
        question: "What kind of food is served?",
        answer:
          "Nutritious vegetarian meals — rice, dal, chapati, vegetables, soup, and porridge. We also serve eggs and paneer for protein. Jain food available on request.",
      },
      {
        question: "How do I reach Sankri?",
        answer:
          "We arrange shared transport from Dehradun railway station at 6:30 AM on Day 1. Private taxis can be arranged at additional cost.",
      },
      {
        question: "What if the weather turns bad?",
        answer:
          "Our guides are trained to make real-time decisions. If conditions are unsafe, we adjust the itinerary or turn back. Safety always comes first.",
      },
      {
        question: "Are toilets available on the trail?",
        answer:
          "We set up dry toilet tents at each campsite. Carry your own toilet paper and hand sanitizer.",
      },
      {
        question: "What is the cancellation policy?",
        answer:
          "Full refund if cancelled 30+ days before. 50% refund for 15-30 days. No refund within 15 days, but you can reschedule once.",
      },
      {
        question: "Do you provide oxygen cylinders?",
        answer:
          "Yes, we carry portable oxygen and a comprehensive first-aid kit on every trek. Our guides are trained in altitude sickness management.",
      },
      {
        question: "Can I charge my devices?",
        answer:
          "Limited charging is available at Sankri guesthouse. Carry a power bank for the trail. We recommend airplane mode to preserve battery.",
      },
      {
        question: "What makes Trek Pole different from other operators?",
        answer:
          "We are a local Uttarkashi team with deep mountain knowledge. Our guides are certified, our equipment is top-tier, and our batch sizes are deliberately small. We do not outsource — every trek is led by our own team.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(5999),
    weatherStation: "Sankri",
    coordinates: { lat: 31.0321, lng: 78.1856 },
    bestSeason: "December – March",
    floraFauna:
      "Govind National Park is home to Himalayan black bears, musk deer, monal pheasants, and over 150 bird species. The trail passes through oak, pine, and rhododendron forests.",
  },
  {
    id: "har-ki-dun",
    slug: "har-ki-dun",
    name: "Har Ki Dun",
    tagline: "The Valley of Gods in the Shadow of Swargarohini",
    altitude: 11675,
    duration: "7D/6N",
    difficulty: "Moderate",
    base: "Sankri",
    price: 8999,
    originalPrice: 10999,
    rating: 4.8,
    reviewCount: 1523,
    badge: "Valley of Gods",
    image: "/assets/images/treks/har-ki-dun.jpg",
    gallery: [
      "/assets/images/treks/har-ki-dun-1.jpg",
      "/assets/images/treks/har-ki-dun-2.jpg",
      "/assets/images/treks/har-ki-dun-3.jpg",
    ],
    video: "/assets/videos/har-ki-dun.mp4",
    overview:
      "Har Ki Dun is a cradle-shaped valley in the Garhwal Himalayas, believed to be the path taken by the Pandavas on their ascent to heaven. At 11,675 feet, it sits beneath the towering Swargarohini peak and offers one of the most rewarding valley treks in Uttarakhand.",
    story: [
      "The legend says Yudhishthira walked this valley on his final journey, followed by a dog who was Dharma itself. Whether you believe the mythology or not, there is an undeniable sanctity to Har Ki Dun — a stillness that feels older than the mountains.",
      "The trail follows the Tons River from its confluence at Netwar, climbing gradually through ancient villages where time seems to have paused. Osla, with its 3,000-year-old temple to Duryodhana, is a living museum of Jaunsari culture.",
      "Beyond Osla, the valley opens into a vast amphitheater of meadows framed by glaciers. Swargarohini dominates the skyline — a twin-peaked massif that catches the morning light in shades of rose and gold.",
      "The meadows of Har Ki Dun are carpeted with wildflowers in late spring: blue poppies, primulas, and orchids that seem to grow from the very rock. Himalayan monals flash their iridescent plumage among the rhododendrons.",
      "This is not a trek you rush. It is a trek you absorb — sitting by the river at dusk, watching the peaks turn amber, understanding why the Pandavas chose this path for their final walk.",
    ],
    highlights: [
      "Ancient villages of Osla and Gangad with 3,000-year-old temples",
      "Panoramic views of Swargarohini, Bandarpunch, and Black Peak",
      "Cradle-shaped valley with alpine meadows and wildflowers",
      "Rich Jaunsari culture and traditional wooden architecture",
      "Tons River — one of the largest tributaries of the Yamuna",
      "Diverse flora including blue poppies and Brahma kamal",
      "Birdwatching paradise with over 120 species recorded",
      "Perfect introduction to multi-day Himalayan valley trekking",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Sankri",
        description:
          "Scenic drive through Mussoorie and Purola. Reach Sankri by evening.",
        distance: "200 km drive",
        campsite: "Sankri Guesthouse",
        proTip:
          "The drive from Purola to Sankri offers stunning views of the Tons valley.",
      },
      {
        day: 2,
        title: "Sankri to Taluka",
        description:
          "Short drive to Taluka followed by a gradual trek along the Tons River to Pauni Garaat.",
        altitudeGain: 1200,
        altitudeLoss: 0,
        distance: "10 km",
        campsite: "Pauni Garaat",
        proTip:
          "The riverside trail is flat and beautiful — a gentle introduction to the trek.",
      },
      {
        day: 3,
        title: "Pauni Garaat to Osla",
        description:
          "Trek through mixed forest to the ancient village of Osla. Visit the Duryodhana temple.",
        altitudeGain: 1500,
        altitudeLoss: 0,
        distance: "8 km",
        campsite: "Osla",
        proTip:
          "Spend time in Osla village — the wooden houses and temple are architectural treasures.",
      },
      {
        day: 4,
        title: "Osla to Har Ki Dun",
        description:
          "Gradual ascent through birch and pine forest to the valley. First views of Swargarohini.",
        altitudeGain: 1800,
        altitudeLoss: 0,
        distance: "12 km",
        campsite: "Har Ki Dun",
        proTip:
          "The final approach to the valley is breathtaking — keep your camera ready.",
      },
      {
        day: 5,
        title: "Har Ki Dun Exploration Day",
        description:
          "Day hike to Maninda Tal or Jaundhar Glacier. Explore the meadows and surrounding peaks.",
        altitudeGain: 1500,
        altitudeLoss: 1500,
        distance: "8 km",
        campsite: "Har Ki Dun",
        proTip:
          "Maninda Tal is a hidden gem — a glacial lake most trekkers miss.",
      },
      {
        day: 6,
        title: "Har Ki Dun to Pauni Garaat",
        description:
          "Descend through the same trail, enjoying different perspectives of the valley.",
        altitudeGain: 0,
        altitudeLoss: 3300,
        distance: "12 km",
        campsite: "Pauni Garaat",
        proTip:
          "The descent offers views you missed on the way up — look back often.",
      },
      {
        day: 7,
        title: "Pauni Garaat to Taluka & Drive to Dehradun",
        description:
          "Short trek to Taluka followed by the drive back to Dehradun.",
        altitudeGain: 0,
        altitudeLoss: 1200,
        distance: "10 km trek + 200 km drive",
        campsite: "N/A",
        proTip: "Start early to avoid afternoon traffic on the mountain roads.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "How difficult is Har Ki Dun?",
        answer:
          "Har Ki Dun is graded Moderate. The daily distances are manageable (8-12 km) but the altitude gain is gradual over multiple days. Good cardiovascular fitness is recommended.",
      },
      {
        question: "What is the best season for Har Ki Dun?",
        answer:
          "March–June for wildflowers and pleasant weather. September–November for clear mountain views. Winter (Dec–Feb) is possible but challenging with snow.",
      },
      {
        question: "Can beginners do this trek?",
        answer:
          "Yes, if you have done at least one shorter trek before and maintain regular fitness. The trail is well-defined and our guides provide excellent support.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "Guesthouses in Sankri and Osla. Tents at Pauni Garaat and Har Ki Dun. All campsites have stunning views.",
      },
      {
        question: "Is there network connectivity?",
        answer:
          "BSNL works in Sankri and Taluka. No network from Pauni Garaat onwards. We carry satellite communicators.",
      },
      {
        question: "What wildlife might I see?",
        answer:
          "Himalayan monal, musk deer, langurs, and if lucky, Himalayan black bear. The valley is rich in birdlife.",
      },
      {
        question: "Are there any cultural sensitivities?",
        answer:
          "Osla village has a unique temple to Duryodhana. Please respect local customs — ask before photographing people or religious sites.",
      },
      {
        question: "What is the food like on the trek?",
        answer:
          "Wholesome vegetarian meals with local ingredients. We serve rice, dal, chapati, vegetables, and soup. Eggs available on request.",
      },
      {
        question: "How do I prepare physically?",
        answer:
          "Start jogging or brisk walking 4 weeks before the trek. Include stair climbing and core exercises. Aim for 5 km in 35 minutes.",
      },
      {
        question: "What is the temperature range?",
        answer:
          "Daytime: 10°C to 18°C. Nighttime: -2°C to 5°C. Carry adequate warm layers.",
      },
      {
        question: "Can I do this trek solo?",
        answer:
          "We do not permit solo trekking for safety reasons. Join one of our fixed departure batches or arrange a private group.",
      },
      {
        question: "What is the maximum altitude?",
        answer:
          "The valley floor is at 11,675 ft. The day hike to Jaundhar Glacier reaches approximately 13,500 ft.",
      },
      {
        question: "Are there any river crossings?",
        answer:
          "There are wooden bridges over the Tons River and its tributaries. No risky wading crossings on this route.",
      },
      {
        question: "What makes Har Ki Dun special?",
        answer:
          "It combines natural beauty with deep mythology. The valley feels untouched, the villages are ancient, and the views of Swargarohini are unmatched.",
      },
      {
        question: "Do you provide transport from Dehradun?",
        answer:
          "Yes, shared transport is included from Dehradun railway station at 6:30 AM on Day 1.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(8999),
    weatherStation: "Sankri",
    coordinates: { lat: 31.1523, lng: 78.3847 },
    bestSeason: "March – June, September – November",
    floraFauna:
      "The trail passes through oak, pine, birch, and rhododendron forests. Wildlife includes Himalayan monal, musk deer, langurs, and over 120 bird species.",
  },
  {
    id: "valley-of-flowers",
    slug: "valley-of-flowers",
    name: "Valley of Flowers",
    tagline: "A UNESCO World Heritage Walk Through Himalayan Eden",
    altitude: 11778,
    duration: "6D/5N",
    difficulty: "Moderate",
    base: "Govindghat",
    price: 11999,
    originalPrice: 13999,
    rating: 4.9,
    reviewCount: 3210,
    badge: "UNESCO Heritage",
    image: "/assets/images/treks/valley-of-flowers.jpg",
    gallery: [
      "/assets/images/treks/vof-1.jpg",
      "/assets/images/treks/vof-2.jpg",
      "/assets/images/treks/vof-3.jpg",
    ],
    video: "/assets/videos/valley-of-flowers.mp4",
    overview:
      "The Valley of Flowers is a UNESCO World Heritage Site that lives up to every superlative ever written about it. At 11,778 feet in the Nanda Devi Biosphere Reserve, this high-altitude valley explodes with over 600 species of wildflowers between July and September — a spectacle that has no parallel in the Indian Himalayas.",
    story: [
      'Frank Smythe discovered this valley in 1931 after the Kamet expedition, and his description still rings true: "In all my mountain wanderings, I have not seen a more beautiful valley." The flowers do not merely grow here — they carpet the valley in waves of color that shift with the altitude and the season.',
      "The approach through Ghangaria is a pilgrimage in itself. You follow the Pushpawati River upstream, past waterfalls that seem to fall from the sky itself, until the valley opens before you like a curtain rising on nature's most extravagant stage.",
      "Blue poppies stand shoulder-high in July. Brahma kamal — the legendary flower sought by mountaineers — clings to the rocky slopes. Cobra lilies, Himalayan edelweiss, and asters create a palette that no photograph can truly capture.",
      "The valley is not just flowers. Hemkund Sahib, the Sikh shrine at 15,200 feet, sits in a glacial bowl above the valley. The combination of natural wonder and spiritual significance makes this trek unique in the Himalayas.",
      "To walk through the Valley of Flowers is to understand why the Himalayas have been called the abode of the gods. This is not a trek — it is a communion with one of the most extraordinary ecosystems on Earth.",
    ],
    highlights: [
      "UNESCO World Heritage Site with 600+ flower species",
      "Blue poppies, Brahma kamal, and Himalayan edelweiss in bloom",
      "Hemkund Sahib — sacred Sikh shrine at 15,200 ft",
      "Nanda Devi Biosphere Reserve — pristine alpine ecosystem",
      "Pushpawati River gorge with cascading waterfalls",
      "Rare wildlife including Himalayan musk deer and snow leopard",
      "Bhyundar village — gateway to the valley with traditional culture",
      "Legendary status as one of the world's most beautiful valleys",
    ],
    itinerary: [
      {
        day: 1,
        title: "Rishikesh to Joshimath",
        description:
          "Drive through Devprayag, Rudraprayag, and Karnaprayag to Joshimath. Evening at leisure.",
        distance: "250 km drive",
        campsite: "Joshimath Hotel",
        proTip:
          "The confluences of the Alaknanda with Bhagirathi and Mandakini are spectacular.",
      },
      {
        day: 2,
        title: "Joshimath to Ghangaria",
        description:
          "Drive to Pulna, then trek to Ghangaria via Bhyundar village and waterfalls.",
        altitudeGain: 3500,
        altitudeLoss: 0,
        distance: "14 km",
        campsite: "Ghangaria",
        proTip:
          "The trail from Pulna is well-paved but steep. Trekking poles help on the descent.",
      },
      {
        day: 3,
        title: "Ghangaria to Valley of Flowers",
        description:
          "Enter the UNESCO valley. Walk through meadows of wildflowers with the Pushpawati River beside you.",
        altitudeGain: 1200,
        altitudeLoss: 1200,
        distance: "8 km",
        campsite: "Ghangaria",
        proTip:
          "Start by 7 AM to avoid afternoon clouds. The flowers are at their best in morning light.",
      },
      {
        day: 4,
        title: "Ghangaria to Hemkund Sahib",
        description:
          "Steep climb to the sacred glacial lake and Gurudwara at 15,200 ft. Return to Ghangaria.",
        altitudeGain: 3400,
        altitudeLoss: 3400,
        distance: "12 km",
        campsite: "Ghangaria",
        proTip:
          "This is a challenging day — pace yourself and carry energy snacks. The langar at Hemkund is divine.",
      },
      {
        day: 5,
        title: "Ghangaria to Pulna & Drive to Joshimath",
        description:
          "Descend to Pulna and drive back to Joshimath. Rest and recovery evening.",
        altitudeGain: 0,
        altitudeLoss: 3500,
        distance: "14 km trek + 20 km drive",
        campsite: "Joshimath Hotel",
        proTip:
          "The descent is hard on knees — use trekking poles and take breaks.",
      },
      {
        day: 6,
        title: "Joshimath to Rishikesh",
        description:
          "Drive back through the same sacred confluences. Reach Rishikesh by evening.",
        distance: "250 km drive",
        campsite: "N/A",
        proTip: "Sit on the left side of the vehicle for the best river views.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: [
      ...commonPermits,
      {
        name: "Valley of Flowers Entry Permit",
        description: "Daily entry ticket for the national park",
        required: true,
      },
    ],
    faqs: [
      {
        question: "When is the best time to see flowers?",
        answer:
          "Mid-July to mid-September is peak bloom. August usually offers the most diverse display. The valley is closed from October to May.",
      },
      {
        question: "How difficult is the trek?",
        answer:
          "Moderate. The Ghangaria trek is 14 km with significant elevation gain. Hemkund day is strenuous. Good fitness is essential.",
      },
      {
        question: "What flowers will I see?",
        answer:
          "Blue poppies, Brahma kamal, cobra lilies, Himalayan edelweiss, asters, primulas, and over 600 other species. Each week brings different blooms.",
      },
      {
        question: "Is Hemkund Sahib mandatory?",
        answer:
          "No, but highly recommended. It is one of the most spiritually significant sites in the Himalayas and the views are spectacular.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "Hotels in Joshimath. Guesthouses and camps in Ghangaria. Basic but comfortable with hot water and meals.",
      },
      {
        question: "Can I photograph the flowers?",
        answer:
          "Yes, but please stay on marked trails. Picking flowers is strictly prohibited and carries heavy penalties.",
      },
      {
        question: "Are there medical facilities?",
        answer:
          "Basic medical aid is available in Ghangaria. We carry comprehensive first-aid kits and oxygen. Serious cases are evacuated to Joshimath.",
      },
      {
        question: "What is the weather like?",
        answer:
          "Daytime: 12°C to 20°C. Nighttime: 5°C to 10°C. Afternoon rain is common — carry a poncho.",
      },
      {
        question: "How do I reach the starting point?",
        answer:
          "We arrange transport from Rishikesh/Haridwar. The drive to Joshimath takes 8-9 hours through stunning mountain roads.",
      },
      {
        question: "Is this trek suitable for children?",
        answer:
          "Children above 10 with good fitness can manage. The Hemkund day may be too strenuous for younger children.",
      },
      {
        question: "What should I pack specifically?",
        answer:
          "Rain gear is essential. Good trekking shoes with grip. Camera with extra batteries. Binoculars for birdwatching.",
      },
      {
        question: "Are there any restrictions in the valley?",
        answer:
          "No camping inside the valley. Stay on marked trails. No plastic — carry all waste back. Drones are prohibited.",
      },
      {
        question: "What is the altitude of Hemkund Sahib?",
        answer:
          "Hemkund Sahib sits at 15,200 feet (4,632 meters) beside a glacial lake. It is one of the highest gurudwaras in the world.",
      },
      {
        question: "Can I do this trek solo?",
        answer:
          "The trail is well-marked but we recommend joining a group for safety. Weather can change rapidly and altitude sickness is a risk.",
      },
      {
        question: "What makes this trek UNESCO-worthy?",
        answer:
          "The valley's unique ecosystem, endemic flora, and stunning natural beauty earned it World Heritage status in 2005. It is one of only two such sites in the Indian Himalayas.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(11999),
    weatherStation: "Joshimath",
    coordinates: { lat: 30.7289, lng: 79.6056 },
    bestSeason: "July – September",
    floraFauna:
      "Over 600 flowering plants including rare blue poppies and Brahma kamal. Wildlife includes Himalayan musk deer, snow leopard, brown bear, and 120+ bird species.",
  },
  {
    id: "rupin-pass",
    slug: "rupin-pass",
    name: "Rupin Pass",
    tagline: "India's Most Dramatic Himalayan Crossover",
    altitude: 15250,
    duration: "8D/7N",
    difficulty: "Difficult",
    base: "Dhaula",
    price: 13999,
    originalPrice: 16999,
    rating: 4.9,
    reviewCount: 987,
    badge: "Crossover Trek",
    image: "/assets/images/treks/rupin-pass.jpg",
    gallery: [
      "/assets/images/treks/rupin-pass-1.jpg",
      "/assets/images/treks/rupin-pass-2.jpg",
      "/assets/images/treks/rupin-pass-3.jpg",
    ],
    video: "/assets/videos/rupin-pass.mp4",
    overview:
      "Rupin Pass is the most dramatic crossover trek in India. Starting in Uttarakhand and ending in Himachal Pradesh, this 8-day journey takes you through hanging villages, glacial valleys, and a 15,250-foot pass crossing that is as technically demanding as it is visually spectacular.",
    story: [
      "The Rupin River begins as a trickle in the meadows above Dhaula and grows into a thundering cascade that defines the entire trek. You do not merely cross the river — you live with it, camp beside it, and finally climb above it to stand on the pass that separates two Himalayan states.",
      "The hanging villages of Sewa and Jhaka are architectural marvels — wooden houses perched on cliffsides, connected by paths that have been trodden for centuries. The people here speak a dialect that predates modern Hindi, and their hospitality is as old as the mountains.",
      "The Rupin waterfall is the trek's centerpiece — a 1,500-foot cascade that drops from the cliffs above the upper waterfall camp. Standing at its base, drenched in spray, you understand the raw power that shaped these valleys.",
      "The pass day is long and demanding. You climb from the snowfields below, cross the Rupin's glacial source, and descend into the barren beauty of Sangla Valley in Himachal. The transition from green Uttarakhand to brown Himachal is a geography lesson written in stone.",
      "Rupin Pass is not for the casual trekker. It demands fitness, determination, and respect for the mountains. But those who complete it carry a badge of honor that few Himalayan treks can match.",
    ],
    highlights: [
      "Dramatic crossover from Uttarakhand to Himachal Pradesh",
      "1,500-foot Rupin waterfall — one of the highest on any Indian trek",
      "Hanging villages of Sewa and Jhaka with unique architecture",
      "Glacial snowfields and challenging 15,250 ft pass crossing",
      "Dramatic landscape transition between two Himalayan states",
      "Remote wilderness with minimal human presence",
      "Technical sections requiring ropes and harnesses",
      "Sangla Valley descent with views of Kinner Kailash",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Dhaula",
        description:
          "Long drive through Mussoorie, Purola, and Mori to the trailhead village of Dhaula.",
        distance: "220 km drive",
        campsite: "Dhaula Camp",
        proTip:
          "The drive from Mori to Dhaula follows the Rupin River — stunning gorge views.",
      },
      {
        day: 2,
        title: "Dhaula to Sewa",
        description:
          "Gentle trek along the Rupin River to the hanging village of Sewa. Visit the ancient temple.",
        altitudeGain: 1500,
        altitudeLoss: 0,
        distance: "10 km",
        campsite: "Sewa",
        proTip:
          "The temple in Sewa houses a sacred idol brought from Nepal centuries ago.",
      },
      {
        day: 3,
        title: "Sewa to Jhaka",
        description:
          "Trek through forest and meadows to Jhaka, the last village on the trail. Dramatic cliffside setting.",
        altitudeGain: 2000,
        altitudeLoss: 0,
        distance: "8 km",
        campsite: "Jhaka",
        proTip:
          'Jhaka is called the "hanging village" — houses built into the cliffside.',
      },
      {
        day: 4,
        title: "Jhaka to Saruwas Thatch",
        description:
          "Leave the last village behind. Enter the high-altitude meadows with views of the Rupin valley.",
        altitudeGain: 2200,
        altitudeLoss: 0,
        distance: "7 km",
        campsite: "Saruwas Thatch",
        proTip: "The meadows here are carpeted with wildflowers in June.",
      },
      {
        day: 5,
        title: "Saruwas Thatch to Dhanderas Thatch",
        description:
          "Trek past the lower and upper Rupin waterfalls. Camp beside the glacial stream.",
        altitudeGain: 1800,
        altitudeLoss: 0,
        distance: "6 km",
        campsite: "Dhanderas Thatch",
        proTip:
          "The upper waterfall camp is spectacular — the cascade is just meters from your tent.",
      },
      {
        day: 6,
        title: "Dhanderas Thatch to Rata Pheri",
        description:
          "Acclimatization day. Short trek to Rata Pheri with views of the pass.",
        altitudeGain: 1500,
        altitudeLoss: 0,
        distance: "4 km",
        campsite: "Rata Pheri",
        proTip:
          "Use this day to rest and prepare for the pass crossing. Hydrate extensively.",
      },
      {
        day: 7,
        title: "Rata Pheri to Rupin Pass to Sangla",
        description:
          "The big day. Cross the 15,250 ft pass and descend into Sangla Valley in Himachal.",
        altitudeGain: 2500,
        altitudeLoss: 4500,
        distance: "10 km",
        campsite: "Sangla",
        proTip:
          "Start by 4 AM. The pass crossing takes 6-8 hours. Follow your guide's instructions exactly.",
      },
      {
        day: 8,
        title: "Sangla to Shimla",
        description:
          "Drive from Sangla through Rampur to Shimla. Trek concludes.",
        distance: "220 km drive",
        campsite: "N/A",
        proTip:
          "The drive through Kinnaur offers views of the Sutlej River and apple orchards.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: [
      ...commonPermits,
      {
        name: "Inner Line Permit",
        description: "Required for the Himachal Pradesh side of the trek",
        required: true,
      },
    ],
    faqs: [
      {
        question: "How difficult is Rupin Pass?",
        answer:
          "Rupin Pass is graded Difficult. The pass day involves 8+ hours of trekking at high altitude with technical sections requiring ropes. Prior high-altitude trekking experience is strongly recommended.",
      },
      {
        question: "What is the best time for Rupin Pass?",
        answer:
          "Mid-May to June and September to early October. July–August is monsoon season and the trail can be dangerous.",
      },
      {
        question: "Do I need technical climbing experience?",
        answer:
          "No, but you should be comfortable with snow walking and using crampons. Our guides will brief you on rope techniques.",
      },
      {
        question: "What is the altitude gain per day?",
        answer:
          "Most days involve 1,500–2,500 ft of gain. The pass day has the steepest ascent. Acclimatization days are built into the itinerary.",
      },
      {
        question: "Is this trek suitable for beginners?",
        answer:
          "No. Rupin Pass requires prior experience of at least one Moderate-grade trek above 12,000 ft. Fitness and mental toughness are essential.",
      },
      {
        question: "What is the weather like on the pass?",
        answer:
          "Temperatures can drop to -10°C with wind chill. Snow is possible even in June. We provide technical gear for the pass crossing.",
      },
      {
        question: "How do I reach Dhaula?",
        answer:
          "We arrange shared transport from Dehradun at 6 AM on Day 1. The drive takes 8-9 hours through mountain roads.",
      },
      {
        question: "What is the exit point?",
        answer:
          "The trek ends in Sangla, Himachal Pradesh. We arrange transport from Sangla to Shimla (220 km, 7-8 hours).",
      },
      {
        question: "Are there any risky sections?",
        answer:
          "The pass crossing involves steep snow slopes and a narrow ridge. Our guides fix ropes on all technical sections. Safety is paramount.",
      },
      {
        question: "What makes Rupin Pass unique?",
        answer:
          "It is the only major crossover trek in India that takes you from one state to another through such dramatic terrain. The landscape diversity is unmatched.",
      },
      {
        question: "Can I rent technical gear?",
        answer:
          "Yes, we provide crampons, harnesses, and helmets for the pass crossing. Personal gear like down jackets and sleeping bags can also be rented.",
      },
      {
        question: "What is the group size?",
        answer:
          "Maximum 12 trekkers for this trek. Smaller groups ensure safety and personalized attention on technical sections.",
      },
      {
        question: "Is there any mobile network?",
        answer:
          "No network from Dhaula onwards. We carry satellite communicators for emergencies.",
      },
      {
        question: "What is the food like?",
        answer:
          "High-calorie meals designed for sustained energy. We serve rice, pasta, noodles, eggs, and energy-rich snacks. Special dietary needs can be accommodated.",
      },
      {
        question: "Why should I choose Trek Pole for Rupin Pass?",
        answer:
          "Our guides have led over 50 Rupin Pass crossings. We know every rock, every snow patch, and every weather pattern. Your safety is in experienced hands.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(13999),
    weatherStation: "Dhaula",
    coordinates: { lat: 31.1847, lng: 78.3856 },
    bestSeason: "May – June, September – October",
    floraFauna:
      "The trail passes through oak, pine, and rhododendron forests before entering alpine meadows. Wildlife includes Himalayan black bears, musk deer, and monal pheasants.",
  },
  {
    id: "buran-ghati",
    slug: "buran-ghati",
    name: "Buran Ghati",
    tagline: "The Hidden Pass of the Dhauladhar Range",
    altitude: 15000,
    duration: "7D/6N",
    difficulty: "Difficult",
    base: "Janglik",
    price: 12499,
    originalPrice: 14999,
    rating: 4.8,
    reviewCount: 756,
    badge: "Hidden Gem",
    image: "/assets/images/treks/buran-ghati.jpg",
    gallery: [
      "/assets/images/treks/buran-ghati-1.jpg",
      "/assets/images/treks/buran-ghati-2.jpg",
      "/assets/images/treks/buran-ghati-3.jpg",
    ],
    video: "/assets/videos/buran-ghati.mp4",
    overview:
      "Buran Ghati is one of the Himalayas' best-kept secrets. This 15,000-foot pass in the Dhauladhar range offers a perfect blend of alpine meadows, glacial crossings, and a thrilling rappel descent that makes it one of the most adventurous crossover treks in Himachal Pradesh.",
    story: [
      "The trail to Buran Ghati begins in Janglik, a village so remote that the road ends several kilometers before you arrive. From here, you climb through ancient deodar forests that have stood for centuries, their trunks wider than a man's outstretched arms.",
      "Dayara Thatch is the first revelation — a meadow so vast and green that it feels like a piece of Tibet has been dropped into Himachal. Shepherds bring their flocks here in summer, and the sound of bells accompanies you across the grass.",
      "The pass day is the trek's crescendo. You climb through snowfields to the 15,000-foot col, then rappel down a near-vertical snow wall into the Barua side. The rappel is 100 meters of pure adrenaline — the most exciting descent on any Indian trek.",
      "The Barua side is a different world — apple orchards, stone villages, and the gentle hospitality of Kinnaur. The contrast between the wild pass and the cultivated valley is one of the trek's great pleasures.",
      "Buran Ghati is not as famous as Rupin or Hampta, and that is precisely its charm. You will meet few other trekkers, and the sense of discovery is palpable.",
    ],
    highlights: [
      "Thrilling 100-meter snow rappel on the pass day",
      "Crossover from Shimla district to Kinnaur district",
      "Vast alpine meadows of Dayara Thatch",
      "Ancient deodar forests on the approach",
      "Remote villages with traditional Himachali culture",
      "Glacial snowfields and challenging high-altitude pass",
      "Apple orchards and stone villages of Barua side",
      "Low trekker traffic — true wilderness experience",
    ],
    itinerary: [
      {
        day: 1,
        title: "Shimla to Janglik",
        description:
          "Drive through Rohru and Chirgaon to the remote village of Janglik. Last roadhead.",
        distance: "160 km drive",
        campsite: "Janglik Homestay",
        proTip:
          "The drive from Rohru is beautiful — the Pabbar River valley is lush and green.",
      },
      {
        day: 2,
        title: "Janglik to Dayara Thatch",
        description:
          "Climb through dense deodar forest to the vast meadows of Dayara Thatch.",
        altitudeGain: 3500,
        altitudeLoss: 0,
        distance: "8 km",
        campsite: "Dayara Thatch",
        proTip:
          "The meadow opens suddenly after the forest — one of the most dramatic reveals on any trek.",
      },
      {
        day: 3,
        title: "Dayara Thatch to Litham",
        description:
          "Trek past waterfalls and streams to the campsite at Litham, beneath the Dhauladhar peaks.",
        altitudeGain: 2000,
        altitudeLoss: 0,
        distance: "6 km",
        campsite: "Litham",
        proTip:
          "The waterfall near Litham is perfect for a mid-trek splash — if you can brave the cold.",
      },
      {
        day: 4,
        title: "Litham to Chandranahan Lake",
        description:
          "Day hike to the glacial lake at 13,900 ft. Return to Litham for the night.",
        altitudeGain: 1900,
        altitudeLoss: 1900,
        distance: "6 km",
        campsite: "Litham",
        proTip:
          "The lake is sacred to locals. Do not disturb the cairns and prayer flags around it.",
      },
      {
        day: 5,
        title: "Litham to Dhunda",
        description:
          "Short trek to the pass base camp at Dhunda. Briefing on the rappel and pass crossing.",
        altitudeGain: 1500,
        altitudeLoss: 0,
        distance: "4 km",
        campsite: "Dhunda",
        proTip:
          "Your guide will demonstrate rappelling techniques today. Pay close attention.",
      },
      {
        day: 6,
        title: "Dhunda to Buran Pass to Barua",
        description:
          "Cross the 15,000 ft pass and rappel down the snow wall into Barua village.",
        altitudeGain: 2000,
        altitudeLoss: 5000,
        distance: "8 km",
        campsite: "Barua",
        proTip:
          "The rappel is the highlight — trust your equipment and enjoy the adrenaline rush.",
      },
      {
        day: 7,
        title: "Barua to Shimla",
        description:
          "Drive from Barua through Rampur to Shimla. Trek concludes.",
        distance: "180 km drive",
        campsite: "N/A",
        proTip:
          "The drive through Kinnaur offers apple orchards and views of the Sutlej River.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "How difficult is Buran Ghati?",
        answer:
          "Buran Ghati is graded Difficult. The pass crossing and rappel require technical skills, but our guides provide thorough training. Prior trekking experience above 12,000 ft is recommended.",
      },
      {
        question: "What is the rappel like?",
        answer:
          "The rappel is approximately 100 meters down a snow wall. It is thrilling but completely safe with our equipment and guides. No prior rappelling experience needed.",
      },
      {
        question: "What is the best season?",
        answer:
          "May–June for snow on the pass. September–October for clear views and stable weather. Avoid monsoon season (July–August).",
      },
      {
        question: "Do I need technical gear?",
        answer:
          "We provide harnesses, helmets, crampons, and ropes. You need good trekking shoes and warm clothing. Gear rental is available.",
      },
      {
        question: "Is this trek suitable for beginners?",
        answer:
          "Not recommended for absolute beginners. You should have completed at least one Moderate trek and be comfortable with heights.",
      },
      {
        question: "What is the maximum altitude?",
        answer:
          "The Buran Pass is at 15,000 feet (4,572 meters). The Chandranahan Lake day hike reaches 13,900 feet.",
      },
      {
        question: "How do I reach Janglik?",
        answer:
          "We arrange transport from Shimla at 6 AM on Day 1. The drive takes 6-7 hours through mountain roads.",
      },
      {
        question: "What is the exit point?",
        answer:
          "The trek ends in Barua village, Kinnaur. We arrange transport from Barua to Shimla.",
      },
      {
        question: "What is the weather on the pass?",
        answer:
          "Daytime: 5°C to 15°C. Nighttime: -5°C to 5°C. The pass can be windy — carry windproof layers.",
      },
      {
        question: "Are there any risky sections?",
        answer:
          "The rappel is the only technical section. It is fully guided and secured. The trail itself is well-defined.",
      },
      {
        question: "What makes Buran Ghati special?",
        answer:
          "The combination of a high pass, a thrilling rappel, and the remote beauty of the Dhauladhar range. Few trekkers know about this route.",
      },
      {
        question: "What is the group size?",
        answer:
          "Maximum 12 trekkers. Smaller groups ensure safety during the rappel and personalized attention.",
      },
      {
        question: "Is there mobile network?",
        answer:
          "No network from Janglik onwards. We carry satellite communicators for emergencies.",
      },
      {
        question: "What is the food like?",
        answer:
          "High-calorie vegetarian meals. We serve rice, dal, chapati, pasta, and eggs. Special diets accommodated on request.",
      },
      {
        question: "Why choose Trek Pole for Buran Ghati?",
        answer:
          "Our guides have led this trek dozens of times. We know the rappel section intimately and prioritize safety above all.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(12499),
    weatherStation: "Janglik",
    coordinates: { lat: 31.3847, lng: 78.1256 },
    bestSeason: "May – June, September – October",
    floraFauna:
      "Deodar and pine forests give way to alpine meadows. Wildlife includes Himalayan black bear, goral, and monal pheasant.",
  },
  {
    id: "bali-pass",
    slug: "bali-pass",
    name: "Bali Pass",
    tagline: "The High-Altitude Gateway to Yamunotri",
    altitude: 16207,
    duration: "8D/7N",
    difficulty: "Very Difficult",
    base: "Sankri",
    price: 18999,
    originalPrice: 22999,
    rating: 4.9,
    reviewCount: 634,
    badge: "High Altitude",
    image: "/assets/images/treks/bali-pass.jpg",
    gallery: [
      "/assets/images/treks/bali-pass-1.jpg",
      "/assets/images/treks/bali-pass-2.jpg",
      "/assets/images/treks/bali-pass-3.jpg",
    ],
    video: "/assets/videos/bali-pass.mp4",
    overview:
      "Bali Pass at 16,207 feet is one of the most challenging and rewarding crossover treks in the Indian Himalayas. Connecting the Tons Valley with the Yamuna Valley, this trek takes you through the legendary Har Ki Dun valley before climbing to a high col with views that encompass the entire Garhwal range.",
    story: [
      "The Bali Pass route is the ancient trail that connected the Tons and Yamuna valleys long before roads existed. Shepherds, traders, and pilgrims have crossed this col for centuries, and walking it today is to follow in their footsteps.",
      "The approach through Har Ki Dun is a journey in itself — the same valley of gods that draws trekkers from across India. But Bali Pass goes further, climbing past the Devkyara meadows to a world of rock and ice that few ever see.",
      "The pass day is grueling. You climb from the meadows below, cross a boulder field that seems endless, and finally reach the 16,207-foot col where the wind cuts through every layer. The view from the top encompasses Swargarohini, Bandarpunch, and the distant peaks of Himachal.",
      "The descent to Yamunotri is a revelation. The Yamuna River emerges from a glacial snout at 10,800 feet, and the temple that marks its source is one of the most sacred in Hinduism. To arrive here on foot, after eight days in the wilderness, is a spiritual experience regardless of your beliefs.",
      "Bali Pass is for the serious trekker. It demands the best of your fitness, your preparation, and your will. But the reward is a Himalayan journey that very few ever experience.",
    ],
    highlights: [
      "16,207 ft pass — one of the highest non-technical passes in India",
      "Crossover from Tons Valley to Yamuna Valley",
      "Includes the legendary Har Ki Dun valley en route",
      "Devkyara meadows — vast high-altitude grasslands",
      "Yamunotri temple — source of the Yamuna River",
      "Panoramic views of Swargarohini and Bandarpunch",
      "Ancient shepherd trails with historical significance",
      "True wilderness with minimal human presence",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Sankri",
        description:
          "Drive through Mussoorie and Purola to Sankri. Evening briefing and preparation.",
        distance: "200 km drive",
        campsite: "Sankri Guesthouse",
        proTip:
          "Use this evening to organize your gear and meet your fellow trekkers.",
      },
      {
        day: 2,
        title: "Sankri to Seema via Taluka",
        description:
          "Drive to Taluka, then trek along the Tons River to Seema.",
        altitudeGain: 1200,
        altitudeLoss: 0,
        distance: "12 km",
        campsite: "Seema",
        proTip:
          "The riverside trail is beautiful but long. Pace yourself for the days ahead.",
      },
      {
        day: 3,
        title: "Seema to Har Ki Dun",
        description:
          "Trek through forest and meadows to the valley of gods. Camp beneath Swargarohini.",
        altitudeGain: 1800,
        altitudeLoss: 0,
        distance: "12 km",
        campsite: "Har Ki Dun",
        proTip:
          "This is your acclimatization camp. Rest well and hydrate for the pass ahead.",
      },
      {
        day: 4,
        title: "Har Ki Dun to Devkyara",
        description:
          "Leave the main valley and climb to the high meadows of Devkyara.",
        altitudeGain: 2000,
        altitudeLoss: 0,
        distance: "8 km",
        campsite: "Devkyara",
        proTip:
          "Devkyara is vast and empty — a true high-altitude wilderness experience.",
      },
      {
        day: 5,
        title: "Devkyara to Base Camp",
        description:
          "Short trek to the pass base camp. Final preparation and early rest.",
        altitudeGain: 1500,
        altitudeLoss: 0,
        distance: "5 km",
        campsite: "Bali Pass Base",
        proTip:
          "Your guide will check all equipment tonight. The pass day starts very early.",
      },
      {
        day: 6,
        title: "Base Camp to Bali Pass to Yamunotri",
        description:
          "Cross the 16,207 ft pass and descend to the sacred source of the Yamuna.",
        altitudeGain: 2500,
        altitudeLoss: 5400,
        distance: "10 km",
        campsite: "Yamunotri",
        proTip:
          "Start by 3 AM. The pass crossing is long and demanding. Follow your guide closely.",
      },
      {
        day: 7,
        title: "Yamunotri to Janki Chatti & Drive to Barkot",
        description:
          "Visit the Yamunotri temple, then trek down to Janki Chatti. Drive to Barkot.",
        altitudeGain: 0,
        altitudeLoss: 2000,
        distance: "6 km trek + 50 km drive",
        campsite: "Barkot Hotel",
        proTip:
          "The temple opens at 6 AM. The morning aarti is a beautiful experience.",
      },
      {
        day: 8,
        title: "Barkot to Dehradun",
        description:
          "Drive back through Mussoorie to Dehradun. Trek concludes.",
        distance: "150 km drive",
        campsite: "N/A",
        proTip:
          "The drive through the Yamuna valley offers different scenery from the approach.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: [
      ...commonPermits,
      {
        name: "Yamunotri Temple Entry",
        description: "Required for temple visit",
        required: true,
      },
    ],
    faqs: [
      {
        question: "How difficult is Bali Pass?",
        answer:
          "Bali Pass is graded Very Difficult. The pass day involves 8+ hours at extreme altitude with boulder fields and snow. Prior experience of Difficult-grade treks is mandatory.",
      },
      {
        question: "What is the best season?",
        answer:
          "May–June and September–October. The pass is snow-bound in winter and monsoon makes the trail dangerous.",
      },
      {
        question: "Do I need technical climbing skills?",
        answer:
          "No technical climbing, but you must be comfortable with high altitude, snow walking, and long days. Crampons may be required.",
      },
      {
        question: "What is the oxygen level at the pass?",
        answer:
          "At 16,207 ft, oxygen is approximately 50% of sea level. Our guides monitor everyone for altitude sickness symptoms.",
      },
      {
        question: "Is this trek suitable for beginners?",
        answer:
          "Absolutely not. This trek requires extensive prior experience and exceptional fitness. We screen all applicants.",
      },
      {
        question: "What is the temperature on the pass?",
        answer:
          "Daytime: -5°C to 5°C. Wind chill can make it feel much colder. Nighttime temperatures drop below -10°C.",
      },
      {
        question: "How do I prepare physically?",
        answer:
          "Start training 3 months in advance. Include long hikes with a loaded backpack, stair climbing, and cardiovascular training. You should be able to jog 10 km comfortably.",
      },
      {
        question: "What is the evacuation plan?",
        answer:
          "We carry satellite communicators and have evacuation protocols for every section. The nearest roadhead is Janki Chatti on the Yamunotri side.",
      },
      {
        question: "Can I visit Yamunotri temple?",
        answer:
          "Yes, the trek ends at Yamunotri. We include time for temple darshan. Please dress modestly.",
      },
      {
        question: "What makes Bali Pass unique?",
        answer:
          "It is one of the few treks that combines a high pass crossing with a visit to one of Hinduism's most sacred sites. The journey from wilderness to spirituality is profound.",
      },
      {
        question: "What is the group size?",
        answer:
          "Maximum 10 trekkers. Small groups are essential for safety at this altitude.",
      },
      {
        question: "Is there any network?",
        answer: "No network from Sankri onwards. Satellite communicators only.",
      },
      {
        question: "What is the food like at high altitude?",
        answer:
          "High-calorie, easy-to-digest meals. We serve soup, rice, dal, and pasta. Appetite decreases at altitude — we ensure nutrition regardless.",
      },
      {
        question: "What gear is mandatory?",
        answer:
          "High-quality down jacket (-15°C rated), sleeping bag (-15°C), crampons, and gaiters. We rent most gear if needed.",
      },
      {
        question: "Why choose Trek Pole for Bali Pass?",
        answer:
          "We have led this trek over 30 times with a 100% safety record. Our guides are certified in high-altitude rescue and wilderness first aid.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(18999),
    weatherStation: "Sankri",
    coordinates: { lat: 31.1523, lng: 78.3847 },
    bestSeason: "May – June, September – October",
    floraFauna:
      "The trail passes through Govind National Park, home to Himalayan black bears, musk deer, and monal pheasants. Alpine meadows above 14,000 ft have unique high-altitude flora.",
  },
  {
    id: "borasu-pass",
    slug: "borasu-pass",
    name: "Borasu Pass",
    tagline: "The Extreme Crossover at the Edge of the Map",
    altitude: 17100,
    duration: "8D/7N",
    difficulty: "Extreme",
    base: "Sankri",
    price: 25999,
    originalPrice: 29999,
    rating: 5.0,
    reviewCount: 312,
    badge: "Extreme",
    image: "/assets/images/treks/borasu-pass.jpg",
    gallery: [
      "/assets/images/treks/borasu-pass-1.jpg",
      "/assets/images/treks/borasu-pass-2.jpg",
      "/assets/images/treks/borasu-pass-3.jpg",
    ],
    video: "/assets/videos/borasu-pass.mp4",
    overview:
      "Borasu Pass at 17,100 feet is the ultimate test for the serious Himalayan trekker. This extreme crossover connects Uttarakhand with Himachal Pradesh through terrain that is as remote as it is magnificent. Glaciers, moraines, and a high col that demands everything you have — Borasu is not a trek, it is an expedition.",
    story: [
      'The name Borasu means "gateway to the gods" in the local dialect, and standing on the 17,100-foot col, you understand why. The pass sits on the border of Uttarakhand and Himachal, and the view from the top encompasses peaks that most people will only ever see in photographs.',
      "The approach through Har Ki Dun is familiar to many trekkers, but Borasu turns left where others turn back. You climb past the Devkyara meadows, past the tree line, past the last signs of human habitation, into a world of rock and ice that feels like another planet.",
      "The glacier crossing is the trek's heart. You walk on ice that has been moving for millennia, surrounded by peaks that have never been climbed. The silence is absolute — no birds, no streams, only the wind and the crunch of crampons on snow.",
      "The pass itself is a narrow col between two unnamed peaks. The descent into Himachal is steep, technical, and exhilarating. You rappel down snow walls, navigate boulder fields, and finally reach the green valleys of Kinnaur with a sense of accomplishment that few treks can match.",
      "Borasu Pass is for the elite. It requires mountaineering skills, exceptional fitness, and the mental toughness to push through when your body wants to quit. But for those who make it, the reward is the ultimate Himalayan badge of honor.",
    ],
    highlights: [
      "17,100 ft — one of the highest non-technical passes in India",
      "Crossover from Uttarakhand to Himachal Pradesh",
      "Glacier crossing on ancient ice fields",
      "Technical rappel and snow wall descent",
      "Remote wilderness with zero human presence",
      "Views of unclimbed peaks in the Rupin range",
      "True expedition experience with mountaineering elements",
      "Extreme altitude testing ground for serious trekkers",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Sankri",
        description:
          "Drive to Sankri through Mussoorie and Purola. Gear check and expedition briefing.",
        distance: "200 km drive",
        campsite: "Sankri Guesthouse",
        proTip: "This is your last chance to rent or buy any missing gear.",
      },
      {
        day: 2,
        title: "Sankri to Seema",
        description:
          "Trek along the Tons River to Seema. Gentle introduction to the trail.",
        altitudeGain: 1200,
        altitudeLoss: 0,
        distance: "12 km",
        campsite: "Seema",
        proTip: "Pace yourself — the real challenge begins tomorrow.",
      },
      {
        day: 3,
        title: "Seema to Har Ki Dun",
        description:
          "Trek to the valley of gods. Acclimatization day with short hikes.",
        altitudeGain: 1800,
        altitudeLoss: 0,
        distance: "12 km",
        campsite: "Har Ki Dun",
        proTip:
          "Sleep early and hydrate. The altitude gain from here is significant.",
      },
      {
        day: 4,
        title: "Har Ki Dun to Devkyara",
        description:
          "Climb to the high meadows of Devkyara. First views of the pass.",
        altitudeGain: 2000,
        altitudeLoss: 0,
        distance: "8 km",
        campsite: "Devkyara",
        proTip:
          "The wind picks up here — secure your tent and use windproof layers.",
      },
      {
        day: 5,
        title: "Devkyara to Borasu Base",
        description:
          "Trek across moraine and loose rock to the glacier base camp.",
        altitudeGain: 2500,
        altitudeLoss: 0,
        distance: "6 km",
        campsite: "Borasu Base",
        proTip:
          "Crampon training session this evening. Pay close attention to technique.",
      },
      {
        day: 6,
        title: "Borasu Base to Pass to Bonga Camp",
        description:
          "Cross the glacier, climb to the 17,100 ft pass, and descend to Bonga.",
        altitudeGain: 3000,
        altitudeLoss: 4000,
        distance: "10 km",
        campsite: "Bonga",
        proTip:
          "Start at 2 AM. This is the longest and most demanding day of the trek.",
      },
      {
        day: 7,
        title: "Bonga to Chitkul",
        description:
          "Descend through the Baspa Valley to Chitkul, the last village on the Indo-Tibetan border.",
        altitudeGain: 0,
        altitudeLoss: 3000,
        distance: "12 km",
        campsite: "Chitkul Guesthouse",
        proTip:
          "The Baspa Valley is stunning — take time to appreciate the descent.",
      },
      {
        day: 8,
        title: "Chitkul to Shimla",
        description: "Drive from Chitkul through Sangla and Rampur to Shimla.",
        distance: "240 km drive",
        campsite: "N/A",
        proTip:
          "The drive through Kinnaur offers some of the most dramatic road views in India.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: [
      {
        category: "Mandatory",
        items: [
          "Mountaineering boots (B3 rated)",
          "Technical backpack (65L+)",
          "Down jacket (-20°C rated)",
          "Sleeping bag (-20°C rated)",
          "Crampons (anti-balling)",
          "Ice axe",
          "Harness + helmet",
          "Gaiters",
          "Trekking poles",
          "Headlamp (500+ lumens)",
          "Glacier glasses (Cat 4)",
          "First-aid + altitude meds",
          "Satellite communicator (provided)",
        ],
      },
      {
        category: "Recommended",
        items: [
          "GPS device",
          "Solar charger",
          "Pee bottle",
          "Hand warmers",
          "Energy gels",
          "Repair tape",
        ],
      },
      {
        category: "Available for Rent",
        items: [
          "Mountaineering boots",
          "Crampons",
          "Ice axe",
          "Harness + helmet",
          "Down jacket",
          "Sleeping bag",
        ],
      },
    ],
    permits: [
      ...commonPermits,
      {
        name: "Inner Line Permit",
        description: "Mandatory for border area near Chitkul",
        required: true,
      },
      {
        name: "Mountaineering Permit",
        description: "Required for treks above 17,000 ft",
        required: true,
      },
    ],
    faqs: [
      {
        question: "How difficult is Borasu Pass?",
        answer:
          "Borasu Pass is graded Extreme. It requires mountaineering skills, technical equipment, and exceptional physical and mental fitness. This is an expedition, not a trek.",
      },
      {
        question: "What experience do I need?",
        answer:
          "You must have completed at least two Difficult-grade treks above 15,000 ft. Basic mountaineering course certification is preferred. We interview all applicants.",
      },
      {
        question: "What is the best season?",
        answer:
          "Mid-May to June and September to early October. The pass is impassable in winter and monsoon.",
      },
      {
        question: "What technical skills are required?",
        answer:
          "You must be comfortable with crampon use, ice axe arrest, rope travel, and rappelling. Our guides provide refresher training, but prior knowledge is essential.",
      },
      {
        question: "What is the oxygen level at the pass?",
        answer:
          "At 17,100 ft, oxygen is approximately 45% of sea level. Altitude sickness is a serious risk. We carry oxygen and have evacuation protocols.",
      },
      {
        question: "Is this trek suitable for beginners?",
        answer:
          "Absolutely not. This is one of the most challenging treks in India. We reject applications from trekkers without adequate experience.",
      },
      {
        question: "What is the temperature range?",
        answer:
          "Daytime: -10°C to 0°C. Nighttime: -20°C to -10°C. Wind chill can make it feel significantly colder.",
      },
      {
        question: "How do I prepare physically?",
        answer:
          "Start training 4-6 months in advance. Include loaded backpack hikes, high-intensity cardio, strength training, and altitude exposure if possible.",
      },
      {
        question: "What is the evacuation plan?",
        answer:
          "We carry satellite communicators and have helicopter evacuation insurance. The nearest roadhead is Chitkul (Himachal side) or Sankri (Uttarakhand side).",
      },
      {
        question: "What makes Borasu Pass special?",
        answer:
          "It is the ultimate test of Himalayan trekking. The combination of extreme altitude, technical terrain, and remote wilderness makes it a true expedition.",
      },
      {
        question: "What is the group size?",
        answer:
          "Maximum 8 trekkers. Small groups are mandatory for safety and logistics at this altitude.",
      },
      {
        question: "Is there any mobile network?",
        answer: "No network from Sankri onwards. Satellite communicators only.",
      },
      {
        question: "What is the food like?",
        answer:
          "High-calorie expedition meals. We carry dehydrated food, energy bars, and supplements. Nutrition is critical at this altitude.",
      },
      {
        question: "What gear is provided?",
        answer:
          "We provide ropes, harnesses, helmets, and satellite communicators. You must bring or rent mountaineering boots, crampons, and ice axe.",
      },
      {
        question: "Why choose Trek Pole for Borasu Pass?",
        answer:
          "We are one of the few operators with the expertise and equipment to lead this trek safely. Our guides are certified mountaineers with multiple Borasu crossings.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(25999),
    weatherStation: "Sankri",
    coordinates: { lat: 31.1523, lng: 78.3847 },
    bestSeason: "May – June, September – October",
    floraFauna:
      "Above the tree line, the terrain is alpine desert with minimal vegetation. Wildlife is rare at this altitude, but snow leopards and Himalayan tahrs have been spotted in the region.",
  },
  {
    id: "ruinsara-tal",
    slug: "ruinsara-tal",
    name: "Ruinsara Tal",
    tagline: "The Hidden Lake Beneath Swargarohini",
    altitude: 12205,
    duration: "6D/5N",
    difficulty: "Moderate",
    base: "Sankri",
    price: 11999,
    originalPrice: 13999,
    rating: 4.8,
    reviewCount: 892,
    badge: "Hidden Lake",
    image: "/assets/images/treks/ruinsara-tal.jpg",
    gallery: [
      "/assets/images/treks/ruinsara-tal-1.jpg",
      "/assets/images/treks/ruinsara-tal-2.jpg",
      "/assets/images/treks/ruinsara-tal-3.jpg",
    ],
    video: "/assets/videos/ruinsara-tal.mp4",
    overview:
      "Ruinsara Tal is a glacial lake at 12,205 feet, nestled in a cirque beneath the mighty Swargarohini peak. Less frequented than its famous neighbor Har Ki Dun, this trek offers pristine wilderness, ancient trails, and a lake whose waters mirror the surrounding peaks with crystalline clarity.",
    story: [
      "The shepherds of the Tons Valley have known about Ruinsara for centuries. They bring their flocks here in summer, when the meadows around the lake burst into wildflowers and the air is thick with the sound of bees. But for trekkers, Ruinsara remains one of the Garhwal Himalayas' best-kept secrets.",
      "The trail branches off from the Har Ki Dun route at Seema, climbing steadily through birch and rhododendron forest. The higher you go, the more the landscape opens — until suddenly, you are above the tree line, walking through meadows that seem to stretch to the horizon.",
      "The lake itself is smaller than you might expect, but its setting is incomparable. Swargarohini rises directly behind it, its twin peaks reflected in the still water. On a windless morning, the reflection is so perfect that you cannot tell where the mountain ends and its mirror image begins.",
      "The meadows around Ruinsara are carpeted with Brahma kamal in late monsoon — the legendary flower that grows only above 12,000 feet. To see these white blooms against the backdrop of Swargarohini is to understand why the Himalayas have inspired devotion for millennia.",
      "Ruinsara is not a trek you do for the challenge. It is a trek you do for the silence, the solitude, and the sense of having discovered something that the world has not yet found.",
    ],
    highlights: [
      "Pristine glacial lake at 12,205 ft with mirror-like reflections",
      "Views of Swargarohini, Bandarpunch, and Black Peak",
      "Brahma kamal meadows in late monsoon",
      "Less crowded alternative to Har Ki Dun",
      "Ancient shepherd trails with traditional culture",
      "Birch and rhododendron forests on approach",
      "Perfect for photography and nature immersion",
      "Rich birdlife including Himalayan monal",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Sankri",
        description:
          "Drive through Mussoorie and Purola to Sankri. Evening briefing.",
        distance: "200 km drive",
        campsite: "Sankri Guesthouse",
        proTip: "The drive from Purola offers stunning Tons valley views.",
      },
      {
        day: 2,
        title: "Sankri to Seema",
        description:
          "Trek along the Tons River to Seema. Gentle start through forest and meadows.",
        altitudeGain: 1200,
        altitudeLoss: 0,
        distance: "12 km",
        campsite: "Seema",
        proTip:
          "The trail is flat and beautiful — a perfect warm-up for the days ahead.",
      },
      {
        day: 3,
        title: "Seema to Ruinsara Tal",
        description:
          "Climb through birch forest and meadows to the lake. First views of Swargarohini.",
        altitudeGain: 3000,
        altitudeLoss: 0,
        distance: "10 km",
        campsite: "Ruinsara Tal",
        proTip:
          "The final approach to the lake is magical — the peaks appear suddenly above the meadow.",
      },
      {
        day: 4,
        title: "Ruinsara Exploration Day",
        description:
          "Day hike to the meadows or the base of Swargarohini. Explore the lake surroundings.",
        altitudeGain: 1500,
        altitudeLoss: 1500,
        distance: "6 km",
        campsite: "Ruinsara Tal",
        proTip: "Wake early for sunrise — the lake is perfectly still at dawn.",
      },
      {
        day: 5,
        title: "Ruinsara to Seema",
        description:
          "Descend through the same trail, enjoying different perspectives.",
        altitudeGain: 0,
        altitudeLoss: 3000,
        distance: "10 km",
        campsite: "Seema",
        proTip: "The descent offers views you missed on the way up.",
      },
      {
        day: 6,
        title: "Seema to Sankri & Drive to Dehradun",
        description: "Trek back to Sankri and drive to Dehradun.",
        altitudeGain: 0,
        altitudeLoss: 1200,
        distance: "12 km trek + 200 km drive",
        campsite: "N/A",
        proTip: "Start early to avoid afternoon traffic on the mountain roads.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "How difficult is Ruinsara Tal?",
        answer:
          "Ruinsara Tal is graded Moderate. The daily distances are manageable but the altitude gain on Day 3 is significant. Good fitness is recommended.",
      },
      {
        question: "What is the best season?",
        answer:
          "May–June for pleasant weather. September–October for clear views. July–August has flowers but also rain.",
      },
      {
        question: "Can beginners do this trek?",
        answer:
          "Yes, if you have good fitness and have done at least one shorter trek. The trail is well-defined and our guides provide excellent support.",
      },
      {
        question: "What is the lake like?",
        answer:
          "Ruinsara Tal is a small glacial lake with crystal-clear water. It is surrounded by meadows and offers stunning reflections of Swargarohini.",
      },
      {
        question: "Is this trek crowded?",
        answer:
          "No — Ruinsara receives far fewer trekkers than Har Ki Dun. You will likely have the lake to yourself.",
      },
      {
        question: "What wildlife can I see?",
        answer:
          "Himalayan monal, musk deer, langurs, and various high-altitude birds. The meadows are rich in wildflowers.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "Guesthouse in Sankri. Tents at Seema and Ruinsara. All campsites have stunning views.",
      },
      {
        question: "Is there mobile network?",
        answer:
          "BSNL works in Sankri. No network from Seema onwards. We carry satellite communicators.",
      },
      {
        question: "What should I pack specifically?",
        answer:
          "Camera with extra batteries. Binoculars for birdwatching. Rain gear for monsoon season.",
      },
      {
        question: "What is the temperature range?",
        answer:
          "Daytime: 10°C to 18°C. Nighttime: -2°C to 5°C. Carry adequate warm layers.",
      },
      {
        question: "Can I combine this with Har Ki Dun?",
        answer:
          "Yes, we offer a combined 10-day itinerary that covers both valleys. Contact us for details.",
      },
      {
        question: "What is the food like?",
        answer:
          "Wholesome vegetarian meals with local ingredients. Eggs available on request.",
      },
      {
        question: "How do I reach Sankri?",
        answer:
          "We arrange shared transport from Dehradun at 6:30 AM on Day 1.",
      },
      {
        question: "What makes Ruinsara special?",
        answer:
          "Its pristine beauty and lack of crowds. This is one of the few places in the Himalayas where you can experience true solitude.",
      },
      {
        question: "Do you provide transport?",
        answer:
          "Yes, shared transport from Dehradun is included. Private taxis available at extra cost.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(11999),
    weatherStation: "Sankri",
    coordinates: { lat: 31.1523, lng: 78.3847 },
    bestSeason: "May – June, September – October",
    floraFauna:
      "Birch and rhododendron forests give way to alpine meadows. The lake area is rich in Brahma kamal and other high-altitude flowers. Wildlife includes Himalayan monal and musk deer.",
  },
  {
    id: "dayara-bugyal",
    slug: "dayara-bugyal",
    name: "Dayara Bugyal",
    tagline: "The Most Beautiful Meadow in the Indian Himalayas",
    altitude: 12064,
    duration: "4D/3N",
    difficulty: "Easy",
    base: "Raithal",
    price: 5999,
    originalPrice: 7499,
    rating: 4.8,
    reviewCount: 1876,
    badge: "Meadow Paradise",
    image: "/assets/images/treks/dayara-bugyal.jpg",
    gallery: [
      "/assets/images/treks/dayara-bugyal-1.jpg",
      "/assets/images/treks/dayara-bugyal-2.jpg",
      "/assets/images/treks/dayara-bugyal-3.jpg",
    ],
    video: "/assets/videos/dayara-bugyal.mp4",
    overview:
      "Dayara Bugyal is widely considered the most beautiful alpine meadow in the Indian Himalayas. At 12,064 feet, this vast grassy plateau offers 360-degree views of the Gangotri and Srikanth ranges, and in winter, it transforms into one of Uttarakhand's finest snow trekking destinations.",
    story: [
      'The word "bugyal" means "high-altitude meadow" in Garhwali, and Dayara is the finest example of this landscape type. The meadow stretches for kilometers in every direction, a rolling carpet of green in summer and pristine white in winter.',
      "The approach from Raithal is gentle — a steady climb through oak and rhododendron forest that opens suddenly onto the meadow's edge. The first view of Dayara is one of those moments that makes trekking worthwhile: an endless green plateau framed by snow-capped peaks, with shepherds' huts dotting the landscape.",
      "The summit of Dayara, at 12,064 feet, offers views that rival any high-altitude trek in India. The Gangotri range rises to the north, Srikanth and Draupadi Ka Danda to the east, and the Bandarpunch massif dominates the western horizon.",
      "In winter, Dayara becomes a snow trekker's paradise. The meadow is blanketed in powder snow, and the gentle slopes are perfect for beginners learning to walk on snow. The contrast of white snow against blue sky and dark oak forest is breathtaking.",
      "Dayara Bugyal is proof that you do not need extreme altitude or technical difficulty to experience the Himalayas at their most beautiful. This meadow is a gift — accessible, stunning, and unforgettable.",
    ],
    highlights: [
      "Vast alpine meadow stretching over 28 sq km",
      "360° views of Gangotri, Srikanth, and Bandarpunch ranges",
      "Perfect beginner snow trek in winter (Dec–Feb)",
      "Gentle slopes ideal for first-time high-altitude trekkers",
      "Rich wildflower displays in spring and summer",
      "Traditional shepherd huts and grazing flocks",
      "Short duration — perfect for weekend trekkers",
      "Excellent photography opportunities at all times of year",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Raithal",
        description:
          "Drive through Uttarkashi to the village of Raithal. Evening briefing.",
        distance: "180 km drive",
        campsite: "Raithal Homestay",
        proTip:
          "The drive along the Bhagirathi River is beautiful — keep your camera ready.",
      },
      {
        day: 2,
        title: "Raithal to Gui",
        description:
          "Gentle trek through oak and rhododendron forest to the campsite at Gui.",
        altitudeGain: 2500,
        altitudeLoss: 0,
        distance: "5 km",
        campsite: "Gui",
        proTip:
          "The forest trail is beautiful in spring when rhododendrons are in bloom.",
      },
      {
        day: 3,
        title: "Gui to Dayara Bugyal Summit & Back",
        description:
          "Trek to the meadow and climb to the summit for panoramic views. Return to Gui.",
        altitudeGain: 1500,
        altitudeLoss: 1500,
        distance: "8 km",
        campsite: "Gui",
        proTip:
          "The summit offers the best views in the morning. Start early for clear skies.",
      },
      {
        day: 4,
        title: "Gui to Raithal & Drive to Dehradun",
        description: "Descend to Raithal and drive back to Dehradun.",
        altitudeGain: 0,
        altitudeLoss: 2500,
        distance: "5 km trek + 180 km drive",
        campsite: "N/A",
        proTip:
          "The descent is easy — take time to enjoy the forest one last time.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "Is Dayara Bugyal suitable for beginners?",
        answer:
          "Absolutely. Dayara Bugyal is graded Easy and is one of the best beginner treks in India. The trail is gentle, the altitude is moderate, and the views are spectacular.",
      },
      {
        question: "What is the best time to visit?",
        answer:
          "March–June for green meadows and wildflowers. December–February for snow trekking. September–November for clear mountain views.",
      },
      {
        question: "How cold does it get in winter?",
        answer:
          "Temperatures can drop to -5°C at night in winter. Our sleeping bags and tents are rated for these conditions.",
      },
      {
        question: "What is the group size?",
        answer:
          "Maximum 20 trekkers for this easy trek. Larger groups are possible for corporate outings.",
      },
      {
        question: "Can children do this trek?",
        answer:
          "Yes, children above 8 years can comfortably complete this trek. It is a popular family trek.",
      },
      {
        question: "What is the mobile network like?",
        answer:
          "Airtel and Jio work in Raithal. Limited network at Gui. No network on the meadow.",
      },
      {
        question: "What kind of food is served?",
        answer:
          "Wholesome vegetarian meals. We serve rice, dal, chapati, vegetables, and soup. Eggs available on request.",
      },
      {
        question: "How do I reach Raithal?",
        answer:
          "We arrange shared transport from Dehradun at 6:30 AM on Day 1. The drive takes 6-7 hours.",
      },
      {
        question: "What should I pack?",
        answer:
          "Standard trekking gear. In winter, carry extra warm layers and waterproof gloves. Camera is a must.",
      },
      {
        question: "Is there snow in December?",
        answer:
          "Yes, December to February is the snow season. The meadow is usually covered in 2-4 feet of snow.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "Homestay in Raithal. Tents at Gui with sleeping bags and mats. All meals included.",
      },
      {
        question: "Can I do this trek solo?",
        answer:
          "We recommend joining a group for safety. The trail is well-marked but weather can change quickly.",
      },
      {
        question: "What makes Dayara Bugyal special?",
        answer:
          "The sheer scale and beauty of the meadow. It is accessible yet feels remote, and the views rival much harder treks.",
      },
      {
        question: "Are there any risks?",
        answer:
          "This is a very safe trek. The main risk is altitude sickness for those who ascend too quickly — but our itinerary is designed for gradual acclimatization.",
      },
      {
        question: "Why choose Trek Pole for Dayara Bugyal?",
        answer:
          "We are a local Uttarkashi team with deep knowledge of the region. Our guides know every corner of this meadow.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(5999),
    weatherStation: "Raithal",
    coordinates: { lat: 30.8567, lng: 78.5234 },
    bestSeason: "March – June, December – February",
    floraFauna:
      "The meadow is surrounded by oak and rhododendron forest. Wildlife includes Himalayan monal, langurs, and various deer species. The meadow itself is rich in alpine flowers.",
  },
  {
    id: "nag-tibba",
    slug: "nag-tibba",
    name: "Nag Tibba",
    tagline: "The Serpent's Peak — A Perfect Weekend Escape",
    altitude: 9915,
    duration: "2D/1N",
    difficulty: "Easy",
    base: "Pantwari",
    price: 2999,
    originalPrice: 3999,
    rating: 4.7,
    reviewCount: 2456,
    badge: "Weekend Trek",
    image: "/assets/images/treks/nag-tibba.jpg",
    gallery: [
      "/assets/images/treks/nag-tibba-1.jpg",
      "/assets/images/treks/nag-tibba-2.jpg",
      "/assets/images/treks/nag-tibba-3.jpg",
    ],
    video: "/assets/videos/nag-tibba.mp4",
    overview:
      'Nag Tibba, the "Serpent\'s Peak," is the perfect weekend trek from Delhi. At 9,915 feet, it offers stunning views of the Bandarpunch range, Swargarohini, and on clear days, the peaks of Nanda Devi — all within a 2-day itinerary that requires no prior trekking experience.',
    story: [
      "The name Nag Tibba comes from the local belief that the peak is the abode of Nag Devta, the serpent god. Villagers still offer prayers here before the monsoon, and the small temple at the summit is a reminder of the Himalayas' enduring spirituality.",
      "The trail from Pantwari climbs through terraced fields and oak forest, emerging onto a ridge that offers the first glimpse of the snow-capped peaks to the north. For many first-time trekkers, this is the moment they fall in love with the mountains.",
      "The summit itself is a grassy knoll with a 360-degree panorama. On a clear day, you can see from Bandarpunch in the west to Nanda Devi in the east — a view that usually requires much harder treks to access.",
      "Nag Tibba is particularly beautiful in winter, when the ridge is covered in snow and the oak trees wear white mantles. The short duration makes it ideal for those who want a taste of Himalayan snow trekking without committing to a longer itinerary.",
      "This is the trek that introduces thousands of people to the Himalayas every year. It is accessible, affordable, and astonishingly beautiful — proof that the greatest mountains in the world are within reach of anyone willing to walk.",
    ],
    highlights: [
      "Perfect weekend trek from Delhi — just 2 days",
      "Views of Bandarpunch, Swargarohini, and Nanda Devi",
      "No prior trekking experience required",
      "Beautiful oak and rhododendron forest trail",
      "Winter snow trekking option (Dec–Feb)",
      "Ancient Nag Devta temple at the summit",
      "Ideal for families, beginners, and corporate groups",
      "Excellent value — maximum views for minimum time",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Pantwari & Trek to Camp",
        description:
          "Drive to Pantwari village, then trek through forest to the campsite.",
        altitudeGain: 2500,
        altitudeLoss: 0,
        distance: "5 km",
        campsite: "Nag Tibba Base",
        proTip:
          "The forest trail is beautiful in afternoon light. Keep an eye out for langurs.",
      },
      {
        day: 2,
        title: "Summit Trek & Descent to Pantwari",
        description:
          "Early morning summit for sunrise views. Descend to Pantwari and drive to Dehradun.",
        altitudeGain: 1500,
        altitudeLoss: 4000,
        distance: "8 km trek + 90 km drive",
        campsite: "N/A",
        proTip:
          "Start by 4 AM for sunrise from the summit — the golden light on the peaks is unforgettable.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "Is Nag Tibba suitable for absolute beginners?",
        answer:
          "Yes, Nag Tibba is graded Easy and is specifically designed for first-time trekkers. No prior experience is needed.",
      },
      {
        question: "Can I do this trek in winter?",
        answer:
          "Yes, December to February is a popular snow trekking season. The trail is covered in snow and the views are spectacular.",
      },
      {
        question: "What is the best time to visit?",
        answer:
          "March–June for pleasant weather. September–November for clear views. December–February for snow.",
      },
      {
        question: "How do I reach Pantwari?",
        answer:
          "We arrange transport from Dehradun railway station. The drive takes 3-4 hours through Mussoorie.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "Tents at the base camp with sleeping bags and mats. Basic but comfortable with meals included.",
      },
      {
        question: "Is there mobile network?",
        answer:
          "Limited network at Pantwari. No network at the camp. We carry basic first-aid.",
      },
      {
        question: "What is the temperature range?",
        answer:
          "Daytime: 10°C to 20°C. Nighttime: 0°C to 10°C. In winter, nighttime temperatures can drop to -5°C.",
      },
      {
        question: "Can children do this trek?",
        answer:
          "Yes, children above 6 years can complete this trek. It is a popular family weekend activity.",
      },
      {
        question: "What should I pack?",
        answer:
          "Warm layers, trekking shoes, rain gear, water bottle, and camera. We provide tents and sleeping bags.",
      },
      {
        question: "What peaks can I see from the summit?",
        answer:
          "Bandarpunch, Swargarohini, Srikanth, and on very clear days, Nanda Devi.",
      },
      {
        question: "Is this trek safe?",
        answer:
          "Very safe. The trail is well-defined, the altitude is moderate, and our guides are experienced.",
      },
      {
        question: "What is the group size?",
        answer:
          "Maximum 20 trekkers. We also organize private groups for corporate outings and families.",
      },
      {
        question: "What is the food like?",
        answer:
          "Simple, wholesome vegetarian meals. Rice, dal, chapati, vegetables, and soup.",
      },
      {
        question: "Can I do this trek solo?",
        answer:
          "We recommend joining a group for safety. The trail is safe but having guides ensures a better experience.",
      },
      {
        question: "Why is Nag Tibba so popular?",
        answer:
          "It offers maximum Himalayan experience for minimum time and effort. Perfect for beginners and weekend trekkers from Delhi.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(2999),
    weatherStation: "Pantwari",
    coordinates: { lat: 30.6234, lng: 78.1234 },
    bestSeason: "March – June, September – February",
    floraFauna:
      "Oak and rhododendron forest with terraced fields on the lower slopes. Wildlife includes langurs, various bird species, and occasional leopard sightings.",
  },
  {
    id: "chopta-chandrashila",
    slug: "chopta-chandrashila",
    name: "Chopta Chandrashila",
    tagline: "The Mini Switzerland of India",
    altitude: 13123,
    duration: "3D/2N",
    difficulty: "Easy–Moderate",
    base: "Sari",
    price: 6999,
    originalPrice: 8499,
    rating: 4.8,
    reviewCount: 2134,
    badge: "Mini Switzerland",
    image: "/assets/images/treks/chopta-chandrashila.jpg",
    gallery: [
      "/assets/images/treks/chopta-chandrashila-1.jpg",
      "/assets/images/treks/chopta-chandrashila-2.jpg",
      "/assets/images/treks/chopta-chandrashila-3.jpg",
    ],
    video: "/assets/videos/chopta-chandrashila.mp4",
    overview:
      'Chopta Chandrashila is one of the most popular treks in Uttarakhand, and for good reason. The trail takes you through the "Mini Switzerland" meadows of Chopta to the Tungnath temple — the highest Shiva temple in the world — and finally to the Chandrashila summit at 13,123 feet, offering panoramic views of the entire Garhwal range.',
    story: [
      'Chopta is called the "Mini Switzerland of India" for a reason. The meadows here are so perfectly formed — rolling green hills, dense pine forest, and snow-capped peaks on every horizon — that the comparison feels apt rather than exaggerated.',
      "The trail to Tungnath is a pilgrimage as much as a trek. The temple, at 12,073 feet, is the highest Shiva shrine in the world, and the stone path that leads to it has been trodden by devotees for over a thousand years. The air here carries the scent of incense and deodar.",
      'Beyond Tungnath, the trail climbs to Chandrashila — the "Moon Rock." The summit is a bare ridge with views that encompass Nanda Devi, Trishul, Chaukhamba, and Kedar Dome. On a clear day, you can see over 40 peaks from this single point.',
      "The trek is particularly magical in winter, when the meadows are buried in snow and the temple path becomes a white corridor through the forest. The cold is intense, but the beauty is worth every shiver.",
      "Chopta Chandrashila is the perfect introduction to Himalayan trekking. It offers spirituality, natural beauty, and a genuine sense of achievement — all within a manageable 3-day itinerary.",
    ],
    highlights: [
      "Tungnath Temple — highest Shiva temple in the world at 12,073 ft",
      "Chandrashila summit with 360° views of 40+ Himalayan peaks",
      'Chopta meadows — the "Mini Switzerland of India"',
      "Dense deodar and rhododendron forests",
      "Perfect for beginners with moderate fitness",
      "Winter snow trekking option (Dec–Feb)",
      "Rich mythology and spiritual significance",
      "Excellent birdwatching in the Kedarnath Wildlife Sanctuary",
    ],
    itinerary: [
      {
        day: 1,
        title: "Rishikesh to Sari",
        description:
          "Drive through Rudraprayag and Ukhimath to Sari village. Evening briefing.",
        distance: "200 km drive",
        campsite: "Sari Homestay",
        proTip:
          "The drive along the Alaknanda and Mandakini rivers is spectacular.",
      },
      {
        day: 2,
        title: "Sari to Deoriatal to Chopta",
        description:
          "Morning hike to Deoriatal lake, then drive to Chopta. Trek to Tungnath temple.",
        altitudeGain: 3500,
        altitudeLoss: 1500,
        distance: "8 km trek + 30 km drive",
        campsite: "Chopta",
        proTip:
          "Deoriatal offers stunning reflections of Chaukhamba — do not miss this short hike.",
      },
      {
        day: 3,
        title: "Chopta to Chandrashila Summit & Drive to Rishikesh",
        description:
          "Early morning summit for sunrise views. Descend and drive back to Rishikesh.",
        altitudeGain: 1500,
        altitudeLoss: 3500,
        distance: "5 km trek + 200 km drive",
        campsite: "N/A",
        proTip:
          "The summit is best at sunrise — the first light on Nanda Devi is a spiritual experience.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "How difficult is Chopta Chandrashila?",
        answer:
          "Graded Easy–Moderate. The trail is well-defined but involves steady climbing. Good fitness is recommended but no prior experience needed.",
      },
      {
        question: "What is the best season?",
        answer:
          "March–June for pleasant weather and rhododendrons. September–November for clear views. December–February for snow.",
      },
      {
        question: "Can beginners do this trek?",
        answer:
          "Yes, this is one of the best beginner-to-intermediate treks in India. The trail is safe and the views are spectacular.",
      },
      {
        question: "What peaks can I see from Chandrashila?",
        answer:
          "Nanda Devi, Trishul, Chaukhamba, Kedar Dome, Bandarpunch, and over 40 other peaks on a clear day.",
      },
      {
        question: "What is Tungnath Temple?",
        answer:
          "The highest Shiva temple in the world at 12,073 feet. It is one of the Panch Kedar temples and over 1,000 years old.",
      },
      {
        question: "Is there snow in winter?",
        answer:
          "Yes, December to February is the snow season. The trail and temple are covered in snow, making this a beautiful winter trek.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "Homestay in Sari. Tents or guesthouse in Chopta. All meals included.",
      },
      {
        question: "How do I reach Sari?",
        answer:
          "We arrange transport from Rishikesh at 6 AM on Day 1. The drive takes 7-8 hours.",
      },
      {
        question: "What is Deoriatal?",
        answer:
          "A beautiful high-altitude lake near Sari with stunning reflections of Chaukhamba peak. It is included in our itinerary.",
      },
      {
        question: "Is this trek suitable for families?",
        answer:
          "Yes, children above 10 with good fitness can complete this trek. It is a popular family trek.",
      },
      {
        question: "What is the temperature range?",
        answer:
          "Daytime: 10°C to 18°C. Nighttime: 0°C to 5°C. In winter, nighttime temperatures drop to -5°C.",
      },
      {
        question: "Is there mobile network?",
        answer:
          "Limited network in Sari and Chopta. No network at Tungnath and Chandrashila.",
      },
      {
        question: "What should I pack?",
        answer:
          "Warm layers, good trekking shoes, rain gear, camera, and water bottle. We provide tents and sleeping bags.",
      },
      {
        question: "What makes this trek special?",
        answer:
          "The combination of natural beauty, spiritual significance, and accessibility. Few treks offer so much for so little effort.",
      },
      {
        question: "Why choose Trek Pole for this trek?",
        answer:
          "Our local guides know the Chopta region intimately. We ensure safety, comfort, and an unforgettable experience.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(6999),
    weatherStation: "Chopta",
    coordinates: { lat: 30.4892, lng: 79.1986 },
    bestSeason: "March – June, September – February",
    floraFauna:
      "The trail passes through Kedarnath Wildlife Sanctuary, home to Himalayan monal, musk deer, and various bird species. The meadows are rich in alpine flowers.",
  },
  {
    id: "phulara-ridge",
    slug: "phulara-ridge",
    name: "Phulara Ridge",
    tagline: "The Longest Ridge Walk in the Indian Himalayas",
    altitude: 12133,
    duration: "6D/5N",
    difficulty: "Moderate",
    base: "Sankri",
    price: 10999,
    originalPrice: 12999,
    rating: 4.8,
    reviewCount: 678,
    badge: "Ridge Walk",
    image: "/assets/images/treks/phulara-ridge.jpg",
    gallery: [
      "/assets/images/treks/phulara-ridge-1.jpg",
      "/assets/images/treks/phulara-ridge-2.jpg",
      "/assets/images/treks/phulara-ridge-3.jpg",
    ],
    video: "/assets/videos/phulara-ridge.mp4",
    overview:
      "Phulara Ridge offers the longest continuous ridge walk in the Indian Himalayas. At 12,133 feet, this 6-day trek takes you along a knife-edge ridge with views of the entire Tons Valley on one side and the Rupin Valley on the other — a perspective that no other trek in India can match.",
    story: [
      "A ridge walk is the purest form of trekking. You are not in a valley, looking up at peaks. You are on the spine of the mountain itself, with the world falling away on both sides. Phulara Ridge is the longest such walk in India — a continuous 15-kilometer traverse that takes two full days to complete.",
      "The trail from Sankri climbs through oak and pine forest to the meadows of Pushtara. From here, the ridge begins — a grassy spine that rises and falls like a wave, each crest revealing a new panorama of snow-capped peaks.",
      "The views from Phulara are staggering. To the east, the peaks of the Tons Valley — Swargarohini, Bandarpunch, Black Peak. To the west, the Rupin range and the distant mountains of Himachal. On a clear day, you can see from Nanda Devi to Kinnaur Kailash.",
      "The ridge itself is a botanical wonderland. Alpine flowers carpet the grass in July and August — blue poppies, potentillas, and edelweiss that seem to grow from the very rock. Himalayan monals flash their iridescent plumage among the dwarf rhododendrons.",
      "Phulara Ridge is for the trekker who wants something different. It is not a summit trek, not a valley trek — it is a ridge trek, and that makes it unique. The feeling of walking on the roof of the world, with valleys falling away on both sides, is something you will never forget.",
    ],
    highlights: [
      "Longest continuous ridge walk in India — 15 km traverse",
      "Views of both Tons and Rupin valleys simultaneously",
      "Panoramic vistas from Nanda Devi to Kinnaur Kailash",
      "Rich alpine flora including blue poppies and edelweiss",
      "Knife-edge ridge experience with dramatic drop-offs",
      "Low trekker traffic — pristine wilderness",
      "Perfect for experienced trekkers seeking something unique",
      "Excellent photography opportunities along the entire ridge",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Sankri",
        description:
          "Drive through Mussoorie and Purola to Sankri. Evening briefing.",
        distance: "200 km drive",
        campsite: "Sankri Guesthouse",
        proTip: "The drive offers stunning Tons valley views after Purola.",
      },
      {
        day: 2,
        title: "Sankri to Taluka to Seema",
        description:
          "Drive to Taluka, then trek along the Tons River to Seema.",
        altitudeGain: 1200,
        altitudeLoss: 0,
        distance: "12 km",
        campsite: "Seema",
        proTip: "The riverside trail is flat and beautiful — a gentle start.",
      },
      {
        day: 3,
        title: "Seema to Pushtara",
        description:
          "Climb through forest to the meadows of Pushtara. First views of the ridge.",
        altitudeGain: 2500,
        altitudeLoss: 0,
        distance: "8 km",
        campsite: "Pushtara",
        proTip:
          "The meadow opens suddenly after the forest — a dramatic reveal.",
      },
      {
        day: 4,
        title: "Pushtara to Phulara Ridge to Pushtara",
        description:
          "The ridge walk day. Traverse the 15 km ridge with panoramic views.",
        altitudeGain: 2000,
        altitudeLoss: 2000,
        distance: "15 km",
        campsite: "Pushtara",
        proTip:
          "Start early and carry enough water. There are no water sources on the ridge.",
      },
      {
        day: 5,
        title: "Pushtara to Seema",
        description: "Descend through the same trail back to Seema.",
        altitudeGain: 0,
        altitudeLoss: 2500,
        distance: "8 km",
        campsite: "Seema",
        proTip: "The descent offers views you missed on the way up.",
      },
      {
        day: 6,
        title: "Seema to Taluka & Drive to Dehradun",
        description: "Trek to Taluka and drive back to Dehradun.",
        altitudeGain: 0,
        altitudeLoss: 1200,
        distance: "12 km trek + 200 km drive",
        campsite: "N/A",
        proTip: "Start early to avoid afternoon traffic.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "How difficult is Phulara Ridge?",
        answer:
          "Phulara Ridge is graded Moderate. The ridge walk is long (15 km) but not technically difficult. Good fitness and stamina are essential.",
      },
      {
        question: "What is the best season?",
        answer:
          "May–June for wildflowers. September–October for clear views. Avoid monsoon (July–August) as the ridge can be slippery.",
      },
      {
        question: "Is the ridge dangerous?",
        answer:
          "The ridge is wide enough to walk safely, but there are steep drops on both sides. Our guides ensure safety at all times. Trekking poles are recommended.",
      },
      {
        question: "What is the altitude gain?",
        answer:
          "The ridge is at approximately 12,133 feet. The climb from Seema involves about 4,500 feet of elevation gain over two days.",
      },
      {
        question: "Can beginners do this trek?",
        answer:
          "This trek is best for those with some prior trekking experience. The long ridge day requires stamina and mental toughness.",
      },
      {
        question: "What peaks can I see?",
        answer:
          "Swargarohini, Bandarpunch, Black Peak, Rupin range, and on clear days, Nanda Devi and Kinnaur Kailash.",
      },
      {
        question: "Is there water on the ridge?",
        answer:
          "No. Carry at least 2 liters of water for the ridge day. We arrange water drops at the start and end points.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "Guesthouse in Sankri. Tents at Seema and Pushtara. All meals included.",
      },
      {
        question: "How do I reach Sankri?",
        answer:
          "We arrange shared transport from Dehradun at 6:30 AM on Day 1.",
      },
      {
        question: "What should I pack?",
        answer:
          "Standard trekking gear. Extra water capacity for the ridge day. Camera with zoom lens for peak photography.",
      },
      {
        question: "What is the temperature range?",
        answer:
          "Daytime: 10°C to 18°C. Nighttime: -2°C to 5°C. Carry adequate warm layers.",
      },
      {
        question: "Is there mobile network?",
        answer:
          "BSNL works in Sankri. No network from Taluka onwards. We carry satellite communicators.",
      },
      {
        question: "What makes Phulara Ridge unique?",
        answer:
          "It is the longest continuous ridge walk in India. The panoramic views and the feeling of walking on the roof of the world are unmatched.",
      },
      {
        question: "What is the group size?",
        answer:
          "Maximum 15 trekkers. Smaller groups ensure a wilderness experience.",
      },
      {
        question: "Why choose Trek Pole for Phulara Ridge?",
        answer:
          "Our guides have extensive experience on this ridge. We know the best viewpoints, the safest paths, and the optimal timing for clear weather.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(10999),
    weatherStation: "Sankri",
    coordinates: { lat: 31.1523, lng: 78.3847 },
    bestSeason: "May – June, September – October",
    floraFauna:
      "The ridge is covered in alpine grass and wildflowers. The surrounding valleys have oak, pine, and rhododendron forests. Wildlife includes Himalayan monal and various high-altitude birds.",
  },
  {
    id: "chandernahan-lake",
    slug: "chandernahan-lake",
    name: "Chandernahan Lake",
    tagline: "The Source of the Pabbar River",
    altitude: 13800,
    duration: "8D/7N",
    difficulty: "Moderate–Difficult",
    base: "Janglik",
    price: 8999,
    originalPrice: 10999,
    rating: 4.7,
    reviewCount: 534,
    badge: "Source Trek",
    image: "/assets/images/treks/chandernahan-lake.jpg",
    gallery: [
      "/assets/images/treks/chandernahan-lake-1.jpg",
      "/assets/images/treks/chandernahan-lake-2.jpg",
      "/assets/images/treks/chandernahan-lake-3.jpg",
    ],
    video: "/assets/videos/chandernahan-lake.mp4",
    overview:
      "Chandernahan Lake at 13,800 feet is the source of the Pabbar River, one of the most important tributaries of the Yamuna. This 8-day trek takes you through the remote Pabbar Valley, past ancient villages and dense forests, to a cluster of glacial lakes that remain frozen for most of the year.",
    story: [
      "The Pabbar River begins not as a stream but as a series of seven glacial lakes, collectively known as Chandernahan. Local legend says these lakes were created by the moon god Chandra, and their waters are considered sacred by the people of the valley.",
      "The trail follows the river upstream from Janglik, climbing through deodar forests that have stood for centuries. The villages along the way — Dodra, Kwar, and Tharang — are among the most remote in Himachal, accessible only by foot for much of the year.",
      "The lakes themselves sit in a glacial cirque beneath peaks that have no names on any map. The water is so clear that you can see the lake bed 20 feet below, and the surrounding rocks are polished smooth by millennia of ice.",
      "The final approach involves crossing snowfields even in June, and the lakes are usually frozen until July. To stand beside these pools of meltwater, with the source of a great river at your feet, is to understand the scale of the Himalayan hydrological system.",
      "Chandernahan is not a famous trek, and that is its greatest asset. The Pabbar Valley sees few visitors, and the lakes themselves are known only to shepherds and the most dedicated trekkers. This is Himalayan exploration at its purest.",
    ],
    highlights: [
      "Source of the Pabbar River — one of Yamuna's main tributaries",
      "Seven glacial lakes at 13,800 ft in a remote cirque",
      "Ancient villages of Dodra and Kwar with traditional culture",
      "Dense deodar forests on the approach",
      "Snowfield crossings even in summer",
      "Sacred lakes with local mythology",
      "True wilderness with minimal human presence",
      "Perfect for experienced trekkers seeking remote terrain",
    ],
    itinerary: [
      {
        day: 1,
        title: "Shimla to Janglik",
        description:
          "Drive through Rohru and Chirgaon to Janglik. Evening briefing.",
        distance: "160 km drive",
        campsite: "Janglik Homestay",
        proTip:
          "The drive from Rohru follows the Pabbar River — stunning valley views.",
      },
      {
        day: 2,
        title: "Janglik to Dodra",
        description:
          "Trek along the Pabbar River to the ancient village of Dodra.",
        altitudeGain: 1500,
        altitudeLoss: 0,
        distance: "10 km",
        campsite: "Dodra",
        proTip:
          "Dodra is one of the most remote villages in Himachal. Respect local customs.",
      },
      {
        day: 3,
        title: "Dodra to Kwar",
        description:
          "Continue upstream to Kwar village. The trail becomes more remote.",
        altitudeGain: 1800,
        altitudeLoss: 0,
        distance: "8 km",
        campsite: "Kwar",
        proTip:
          "The trail from Dodra to Kwar is beautiful but challenging. Pace yourself.",
      },
      {
        day: 4,
        title: "Kwar to Tharang",
        description: "Trek to Tharang, the last village before the lakes.",
        altitudeGain: 2000,
        altitudeLoss: 0,
        distance: "7 km",
        campsite: "Tharang",
        proTip:
          "Tharang is the last settlement. From here, you enter true wilderness.",
      },
      {
        day: 5,
        title: "Tharang to Chandernahan Lakes",
        description:
          "Climb through snowfields to the glacial lakes. The source of the Pabbar.",
        altitudeGain: 3000,
        altitudeLoss: 0,
        distance: "8 km",
        campsite: "Chandernahan",
        proTip:
          "The snowfield crossing requires caution. Follow your guide's footsteps exactly.",
      },
      {
        day: 6,
        title: "Chandernahan Exploration Day",
        description:
          "Explore all seven lakes and the surrounding peaks. Return to camp.",
        altitudeGain: 1000,
        altitudeLoss: 1000,
        distance: "6 km",
        campsite: "Chandernahan",
        proTip:
          "Each lake has a different character. Take time to explore them all.",
      },
      {
        day: 7,
        title: "Chandernahan to Tharang",
        description: "Descend through the snowfields back to Tharang.",
        altitudeGain: 0,
        altitudeLoss: 3000,
        distance: "8 km",
        campsite: "Tharang",
        proTip: "The descent is faster but hard on knees. Use trekking poles.",
      },
      {
        day: 8,
        title: "Tharang to Janglik & Drive to Shimla",
        description: "Trek back to Janglik and drive to Shimla.",
        altitudeGain: 0,
        altitudeLoss: 5300,
        distance: "25 km trek + 160 km drive",
        campsite: "N/A",
        proTip: "Start very early for the long trek and drive back to Shimla.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "How difficult is Chandernahan Lake?",
        answer:
          "Chandernahan Lake is graded Moderate–Difficult. The snowfield crossings and high altitude require good fitness and prior trekking experience.",
      },
      {
        question: "What is the best season?",
        answer:
          "July–September when the snow has melted and the lakes are accessible. June can still have snow on the approach.",
      },
      {
        question: "What are the seven lakes like?",
        answer:
          "The lakes vary in size from small pools to larger glacial lakes. They are crystal clear and usually surrounded by snow even in summer.",
      },
      {
        question: "Is this trek suitable for beginners?",
        answer:
          "No. This trek requires prior experience of at least one Moderate trek above 12,000 ft. The remote terrain and snow crossings demand experience.",
      },
      {
        question: "What is the altitude?",
        answer:
          "The lakes are at 13,800 feet (4,206 meters). The surrounding peaks are above 16,000 feet.",
      },
      {
        question: "How do I reach Janglik?",
        answer:
          "We arrange transport from Shimla at 6 AM on Day 1. The drive takes 6-7 hours.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "Homestays in Janglik, Dodra, Kwar, and Tharang. Tents at Chandernahan. Basic but comfortable.",
      },
      {
        question: "Is there mobile network?",
        answer:
          "No network from Janglik onwards. This is one of the most remote treks we offer.",
      },
      {
        question: "What is the temperature range?",
        answer:
          "Daytime: 5°C to 15°C. Nighttime: -5°C to 5°C. At the lakes, temperatures can drop below freezing even in summer.",
      },
      {
        question: "What should I pack?",
        answer:
          "Warm layers, good trekking shoes, rain gear, camera, and extra batteries. The cold drains batteries quickly.",
      },
      {
        question: "What makes this trek special?",
        answer:
          "The remoteness and the sacred significance of the lakes. Very few trekkers have been here, and the sense of discovery is profound.",
      },
      {
        question: "Are there any risks?",
        answer:
          "Snowfield crossings and high altitude are the main risks. Our guides are trained in glacier travel and altitude sickness management.",
      },
      {
        question: "What is the group size?",
        answer:
          "Maximum 10 trekkers. Small groups are essential for safety in remote terrain.",
      },
      {
        question: "What is the food like?",
        answer:
          "Simple, high-calorie meals. We carry supplies from Janglik as there are no shops beyond Dodra.",
      },
      {
        question: "Why choose Trek Pole for Chandernahan?",
        answer:
          "We are one of the few operators with experience in the Pabbar Valley. Our guides know the terrain, the weather patterns, and the local culture.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(8999),
    weatherStation: "Janglik",
    coordinates: { lat: 31.3847, lng: 78.1256 },
    bestSeason: "July – September",
    floraFauna:
      "Deodar and pine forests give way to alpine meadows and snowfields. Wildlife is rare at this altitude but includes Himalayan black bear and various high-altitude birds.",
  },
  {
    id: "chaainsheel-bugyal",
    slug: "chaainsheel-bugyal",
    name: "Chaainsheel Bugyal",
    tagline: "The Hidden Meadow of the Garhwal Himalayas",
    altitude: 11800,
    duration: "7D/6N",
    difficulty: "Moderate",
    base: "Sankri",
    price: 11999,
    originalPrice: 13999,
    rating: 4.7,
    reviewCount: 445,
    badge: "Hidden Meadow",
    image: "/assets/images/treks/chaainsheel-bugyal.jpg",
    gallery: [
      "/assets/images/treks/chaainsheel-bugyal-1.jpg",
      "/assets/images/treks/chaainsheel-bugyal-2.jpg",
      "/assets/images/treks/chaainsheel-bugyal-3.jpg",
    ],
    video: "/assets/images/treks/chaainsheel-bugyal.mp4",
    overview:
      "Chaainsheel Bugyal is one of the most beautiful and least-known meadows in the Garhwal Himalayas. At 11,800 feet, this vast grassy plateau offers panoramic views of the Tons Valley and the peaks of Himachal Pradesh, all without the crowds that flock to more famous destinations.",
    story: [
      'The word "chaainsheel" means "peaceful" in the local dialect, and the meadow lives up to its name. There are no roads, no villages, no signs of human habitation — only grass, wildflowers, and the distant sound of sheep bells.',
      "The trail from Sankri climbs through dense pine and oak forest, emerging suddenly onto the meadow's edge. The first view is staggering: a vast green plateau stretching to the horizon, framed by snow-capped peaks on three sides.",
      "The meadow is a shepherd's paradise in summer, when flocks of sheep and goats graze on the rich grass. The shepherds' huts are simple stone structures with grass roofs, and their hospitality is as warm as the mountain sun.",
      "At night, the meadow becomes an observatory. With no light pollution for miles, the Milky Way stretches from horizon to horizon, and shooting stars are so common that you stop counting after the first hour.",
      "Chaainsheel Bugyal is for the trekker who has seen the famous meadows and wants something more. It is not on any tourist map, and the trail is known only to locals and a handful of dedicated trekkers. This is the Himalayas as they were meant to be experienced.",
    ],
    highlights: [
      "Hidden meadow with minimal trekker traffic",
      "Panoramic views of Tons Valley and Himachal peaks",
      "Traditional shepherd culture and stone huts",
      "Pristine alpine environment with rich wildflowers",
      "Excellent stargazing with zero light pollution",
      "Dense pine and oak forest approach",
      "Perfect for experienced trekkers seeking solitude",
      "Rich birdlife including Himalayan monal",
    ],
    itinerary: [
      {
        day: 1,
        title: "Dehradun to Sankri",
        description:
          "Drive through Mussoorie and Purola to Sankri. Evening briefing.",
        distance: "200 km drive",
        campsite: "Sankri Guesthouse",
        proTip: "The drive offers stunning Tons valley views after Purola.",
      },
      {
        day: 2,
        title: "Sankri to Taluka",
        description: "Short drive to Taluka, then trek along the Tons River.",
        altitudeGain: 800,
        altitudeLoss: 0,
        distance: "10 km",
        campsite: "Taluka Riverside",
        proTip: "The riverside trail is flat and beautiful.",
      },
      {
        day: 3,
        title: "Taluka to Seema",
        description: "Continue along the river to Seema village.",
        altitudeGain: 1000,
        altitudeLoss: 0,
        distance: "8 km",
        campsite: "Seema",
        proTip: "Seema is a small village with traditional wooden houses.",
      },
      {
        day: 4,
        title: "Seema to Chaainsheel Bugyal",
        description:
          "Climb through forest to the meadow. First views of the plateau.",
        altitudeGain: 3000,
        altitudeLoss: 0,
        distance: "10 km",
        campsite: "Chaainsheel Bugyal",
        proTip:
          "The meadow opens suddenly after the forest — a dramatic reveal.",
      },
      {
        day: 5,
        title: "Chaainsheel Exploration Day",
        description:
          "Explore the meadow, visit shepherd huts, and enjoy the views.",
        altitudeGain: 1500,
        altitudeLoss: 1500,
        distance: "8 km",
        campsite: "Chaainsheel Bugyal",
        proTip:
          "Wake early for sunrise — the meadow glows golden in morning light.",
      },
      {
        day: 6,
        title: "Chaainsheel to Seema",
        description: "Descend through the forest back to Seema.",
        altitudeGain: 0,
        altitudeLoss: 3000,
        distance: "10 km",
        campsite: "Seema",
        proTip: "The descent offers views you missed on the way up.",
      },
      {
        day: 7,
        title: "Seema to Taluka & Drive to Dehradun",
        description: "Trek to Taluka and drive back to Dehradun.",
        altitudeGain: 0,
        altitudeLoss: 1800,
        distance: "18 km trek + 200 km drive",
        campsite: "N/A",
        proTip: "Start early for the long trek and drive back.",
      },
    ],
    inclusions: commonInclusions,
    exclusions: commonExclusions,
    gearList: commonGearList,
    permits: commonPermits,
    faqs: [
      {
        question: "How difficult is Chaainsheel Bugyal?",
        answer:
          "Chaainsheel Bugyal is graded Moderate. The daily distances are manageable but the climb to the meadow is significant. Good fitness is recommended.",
      },
      {
        question: "What is the best season?",
        answer:
          "May–June for green meadows and wildflowers. September–October for clear views. The meadow is snow-covered in winter.",
      },
      {
        question: "Is this trek crowded?",
        answer:
          "No — Chaainsheel receives very few trekkers. You will likely have the meadow to yourself.",
      },
      {
        question: "Can beginners do this trek?",
        answer:
          "Yes, if you have good fitness and have done at least one shorter trek. The trail is well-defined but remote.",
      },
      {
        question: "What is the altitude?",
        answer:
          "The meadow is at 11,800 feet (3,597 meters). The surrounding peaks are above 16,000 feet.",
      },
      {
        question: "How do I reach Sankri?",
        answer:
          "We arrange shared transport from Dehradun at 6:30 AM on Day 1.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "Guesthouse in Sankri. Tents at Taluka, Seema, and Chaainsheel. All meals included.",
      },
      {
        question: "Is there mobile network?",
        answer:
          "BSNL works in Sankri. No network from Taluka onwards. We carry satellite communicators.",
      },
      {
        question: "What is the temperature range?",
        answer:
          "Daytime: 10°C to 18°C. Nighttime: -2°C to 5°C. Carry adequate warm layers.",
      },
      {
        question: "What should I pack?",
        answer:
          "Standard trekking gear. Camera for meadow photography. Binoculars for birdwatching.",
      },
      {
        question: "What makes Chaainsheel special?",
        answer:
          "Its remoteness and beauty. This is one of the few places in the Himalayas where you can experience true solitude.",
      },
      {
        question: "Are there any risks?",
        answer:
          "The main risk is altitude sickness. Our itinerary is designed for gradual acclimatization. The trail is safe but remote.",
      },
      {
        question: "What is the group size?",
        answer:
          "Maximum 15 trekkers. Smaller groups ensure a wilderness experience.",
      },
      {
        question: "What is the food like?",
        answer:
          "Wholesome vegetarian meals with local ingredients. Eggs available on request.",
      },
      {
        question: "Why choose Trek Pole for Chaainsheel?",
        answer:
          "Our local guides discovered this meadow years ago. We know the best campsites, the safest routes, and the optimal timing for clear weather.",
      },
    ],
    reviews: commonReviews,
    batches: createBatches(11999),
    weatherStation: "Sankri",
    coordinates: { lat: 31.1523, lng: 78.3847 },
    bestSeason: "May – June, September – October",
    floraFauna:
      "The meadow is surrounded by oak and pine forest. Wildlife includes Himalayan monal, musk deer, and various high-altitude birds. The meadow itself is rich in alpine flowers.",
  },
];

export const getTrekBySlug = (slug: string): Trek | undefined =>
  TREKS.find((t) => t.slug === slug);
export const getAllTreks = (): Trek[] => TREKS;
export const getTrekSlugs = (): string[] => TREKS.map((t) => t.slug);
