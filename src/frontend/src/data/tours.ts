export interface Tour {
  id: string;
  name: string;
  tagline: string;
  description: string;
  duration: string;
  price: number;
  image: string;
  highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
  inclusions: string[];
  exclusions: string[];
  faqs: { question: string; answer: string }[];
  reviews: { name: string; rating: number; text: string; trek: string }[];
  batches: { date: string; seats: number; price: number }[];
}

export const tours: Tour[] = [
  {
    id: "chardham",
    name: "Chardham Yatra",
    tagline: "The Sacred Circuit of the Himalayas",
    description:
      "The Chardham Yatra is the most revered pilgrimage in the Indian Himalayas, covering the four sacred shrines of Yamunotri, Gangotri, Kedarnath, and Badrinath. For centuries, devotees have undertaken this arduous journey seeking spiritual liberation and divine blessings. Each shrine holds profound significance in Hindu mythology—Yamunotri as the source of the Yamuna river, Gangotri as the origin of the Ganges, Kedarnath as one of the twelve Jyotirlingas, and Badrinath as the abode of Lord Vishnu. The route winds through some of the most spectacular mountain scenery in the world, from lush valleys to stark high-altitude deserts, crossing rivers and traversing ancient trails that have been walked by millions of pilgrims over millennia.",
    duration: "10D/9N",
    price: 24999,
    image: "/assets/images/tours/chardham.jpg",
    highlights: [
      "Visit all four sacred dhams in one journey",
      "Holy dip in the Ganges at Gangotri",
      "Trek to Kedarnath through the Mandakini valley",
      "Witness the Alaknanda river at Badrinath",
      "Experience traditional Himalayan temple architecture",
      "Participate in evening aarti ceremonies",
      "Visit ancient hot springs at Yamunotri",
      "Panoramic views of the Garhwal Himalayas",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Haridwar",
        description:
          "Arrive in Haridwar, the gateway to the gods. Attend the evening Ganga Aarti at Har Ki Pauri before an overnight stay.",
      },
      {
        day: 2,
        title: "Haridwar to Barkot",
        description:
          "Drive to Barkot via Mussoorie, passing through beautiful hill stations and the Yamuna valley.",
      },
      {
        day: 3,
        title: "Yamunotri Darshan",
        description:
          "Trek 6km to Yamunotri temple, take a holy dip in the thermal springs, and return to Barkot.",
      },
      {
        day: 4,
        title: "Barkot to Uttarkashi",
        description:
          "Scenic drive along the Yamuna river to Uttarkashi, the district headquarters and base for Gangotri.",
      },
      {
        day: 5,
        title: "Gangotri Darshan",
        description:
          "Drive to Gangotri, visit the temple dedicated to Goddess Ganga, and witness the origin of the holy river.",
      },
      {
        day: 6,
        title: "Uttarkashi to Guptkashi",
        description:
          "Long scenic drive through the Mandakini valley to Guptkashi, the base for Kedarnath.",
      },
      {
        day: 7,
        title: "Kedarnath Darshan",
        description:
          "Trek 16km to Kedarnath or take a helicopter. Visit the ancient temple and witness the majestic Kedar peak.",
      },
      {
        day: 8,
        title: "Kedarnath to Joshimath",
        description:
          "Return trek to Gaurikund, then drive to Joshimath via Chopta and Rudraprayag.",
      },
      {
        day: 9,
        title: "Badrinath Darshan",
        description:
          "Drive to Badrinath, visit the temple, take a dip in the Tapt Kund hot springs, and witness the evening aarti.",
      },
      {
        day: 10,
        title: "Return to Haridwar",
        description:
          "Drive back to Haridwar via Rishikesh. Trip concludes with blessings from the Himalayas.",
      },
    ],
    inclusions: [
      "All accommodation in hotels and guesthouses",
      "All meals (breakfast, lunch, dinner)",
      "Transportation in tempo traveler",
      "Experienced tour guide",
      "Temple entry fees",
      "Pony/palki arrangements for Yamunotri",
    ],
    exclusions: [
      "Helicopter charges for Kedarnath",
      "Personal expenses and tips",
      "Travel insurance",
      "Any additional activities",
    ],
    faqs: [
      {
        question: "What is the best time for Chardham Yatra?",
        answer:
          "The best time is May to June and September to October. The temples open in late April/early May and close around Diwali.",
      },
      {
        question: "Is the trek to Kedarnath difficult?",
        answer:
          "The 16km trek is moderate. We arrange ponies, palkis, or helicopter services for those who need assistance.",
      },
      {
        question: "What is the accommodation like?",
        answer:
          "We use clean, comfortable hotels and guesthouses with attached bathrooms at all stops.",
      },
      {
        question: "Are there any age restrictions?",
        answer:
          "There is no strict age limit, but we recommend that elderly pilgrims consult their doctor and consider helicopter options.",
      },
      {
        question: "What should I pack?",
        answer:
          "Warm clothing, rain gear, comfortable walking shoes, personal medicines, and a small backpack for day trips.",
      },
    ],
    reviews: [
      {
        name: "Ramesh Gupta",
        rating: 5,
        text: "A life-changing spiritual journey. The organization was flawless.",
        trek: "Chardham Yatra",
      },
      {
        name: "Sunita Devi",
        rating: 5,
        text: "Everything was taken care of. I could focus entirely on my prayers.",
        trek: "Chardham Yatra",
      },
    ],
    batches: [
      { date: "2025-05-15", seats: 12, price: 24999 },
      { date: "2025-06-01", seats: 10, price: 24999 },
      { date: "2025-09-10", seats: 14, price: 24999 },
    ],
  },
  {
    id: "kailash",
    name: "Kailash Mansarovar",
    tagline: "Journey to the Abode of Lord Shiva",
    description:
      "Mount Kailash, rising to 6,638 meters in the remote Trans-Himalayan region of Tibet, is considered the spiritual center of the universe in Hinduism, Buddhism, Jainism, and Bon. The circumambulation of this sacred peak, known as the Kailash Parikrama, is believed to wash away the sins of a lifetime. Nearby Lake Mansarovar, at 4,590 meters, is said to have been created by Lord Brahma and its waters possess healing properties. This journey is not merely a trek—it is a profound spiritual odyssey that takes you through some of the most dramatic and otherworldly landscapes on Earth, from the lush forests of Nepal to the stark, high-altitude deserts of the Tibetan plateau.",
    duration: "14D/13N",
    price: 185000,
    image: "/assets/images/tours/kailash.jpg",
    highlights: [
      "Circumambulate sacred Mount Kailash",
      "Holy dip in Lake Mansarovar",
      "Cross the high Dolma La Pass at 5,630m",
      "Visit ancient Tibetan monasteries",
      "Witness the Gauri Kund hot springs",
      "Experience Tibetan culture and hospitality",
      "Views of the sacred four faces of Kailash",
      "Camp under the clearest night skies",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kathmandu",
        description:
          "Arrive in Kathmandu, Nepal. Briefing and preparation for the journey ahead.",
      },
      {
        day: 2,
        title: "Kathmandu to Kyirong",
        description:
          "Drive to the Nepal-Tibet border, cross into Tibet, and reach Kyirong.",
      },
      {
        day: 3,
        title: "Acclimatization in Kyirong",
        description:
          "Rest and acclimatization day. Short walks and exploration of the town.",
      },
      {
        day: 4,
        title: "Kyirong to Saga",
        description:
          "Drive across the Tibetan plateau to Saga, a small town on the banks of the Brahmaputra.",
      },
      {
        day: 5,
        title: "Saga to Mansarovar",
        description:
          "Drive to the holy Lake Mansarovar. First darshan of Mount Kailash across the lake.",
      },
      {
        day: 6,
        title: "Mansarovar Parikrama",
        description:
          "Complete the circumambulation of Lake Mansarovar by vehicle. Holy dip in the lake.",
      },
      {
        day: 7,
        title: "Mansarovar to Darchen",
        description:
          "Drive to Darchen, the base camp for the Kailash Parikrama.",
      },
      {
        day: 8,
        title: "Parikrama Day 1: Darchen to Dirapuk",
        description:
          "Begin the 52km Kailash Parikrama. Trek to Dirapuk with views of Kailash's north face.",
      },
      {
        day: 9,
        title: "Parikrama Day 2: Dirapuk to Zuthulpuk",
        description:
          "Cross the high Dolma La Pass (5,630m). Descend to Zuthulpuk monastery.",
      },
      {
        day: 10,
        title: "Parikrama Day 3: Zuthulpuk to Darchen",
        description:
          "Complete the parikrama and return to Darchen. Celebration and rest.",
      },
      {
        day: 11,
        title: "Darchen to Saga",
        description:
          "Drive back to Saga, retracing the route across the Tibetan plateau.",
      },
      {
        day: 12,
        title: "Saga to Kyirong",
        description:
          "Drive back to Kyirong, crossing the high passes of the Tibetan plateau.",
      },
      {
        day: 13,
        title: "Kyirong to Kathmandu",
        description: "Cross back into Nepal and drive to Kathmandu.",
      },
      {
        day: 14,
        title: "Departure",
        description: "Free day in Kathmandu for sightseeing. Trip concludes.",
      },
    ],
    inclusions: [
      "All permits and visa fees for Tibet",
      "All accommodation in lodges and camps",
      "All meals throughout the journey",
      "4WD vehicle support in Tibet",
      "Experienced guides and support staff",
      "Yaks and porters for parikrama",
      "Oxygen cylinders and medical kit",
    ],
    exclusions: [
      "International flights to Kathmandu",
      "Nepal visa fees",
      "Travel insurance (mandatory)",
      "Personal expenses and tips",
      "Horse rental for parikrama",
    ],
    faqs: [
      {
        question: "Do I need a special permit?",
        answer:
          "Yes, we arrange all Tibet Travel Permits and Chinese visas. Indian pilgrims also need a permit from the Ministry of External Affairs.",
      },
      {
        question: "What is the altitude?",
        answer:
          "Lake Mansarovar is at 4,590m. The highest point is Dolma La Pass at 5,630m.",
      },
      {
        question: "Is this trek suitable for beginners?",
        answer:
          "This is a high-altitude journey. Good physical fitness and prior trekking experience above 4,000m are strongly recommended.",
      },
      {
        question: "What about altitude sickness?",
        answer:
          "We have a careful acclimatization schedule, oxygen cylinders, and experienced guides. We monitor all participants closely.",
      },
      {
        question: "What is the best time?",
        answer:
          "May to September is the best window. The weather is most stable in June and July.",
      },
    ],
    reviews: [
      {
        name: "Vikram Singh",
        rating: 5,
        text: "The most profound experience of my life. Kailash is beyond words.",
        trek: "Kailash Mansarovar",
      },
      {
        name: "Anita Sharma",
        rating: 5,
        text: "Trek Pole handled everything perfectly in a challenging environment.",
        trek: "Kailash Mansarovar",
      },
    ],
    batches: [
      { date: "2025-06-15", seats: 8, price: 185000 },
      { date: "2025-07-01", seats: 10, price: 185000 },
      { date: "2025-08-10", seats: 6, price: 185000 },
    ],
  },
  {
    id: "amarnath",
    name: "Amarnath Yatra",
    tagline: "The Ice Lingam of Lord Shiva",
    description:
      "The Amarnath Yatra is one of the most significant pilgrimages in Hinduism, taking devotees to the holy Amarnath Cave at 3,888 meters in the Kashmir Himalayas. Inside the cave, a natural ice stalagmite forms the shape of a Shiva Lingam, which waxes and wanes with the phases of the moon. According to legend, it was here that Lord Shiva revealed the secrets of immortality to Goddess Parvati. The journey to the cave is as much a test of faith as it is of physical endurance, with two traditional routes—one from Pahalgam through the Lidder valley, and a shorter but steeper route from Baltal. The landscape along the way is breathtaking, with snow-capped peaks, alpine meadows, and glacial streams creating a divine atmosphere befitting this sacred destination.",
    duration: "5D/4N",
    price: 12999,
    image: "/assets/images/tours/amarnath.jpg",
    highlights: [
      "Darshan of the holy ice Shiva Lingam",
      "Trek through the beautiful Lidder valley",
      "Camp at scenic Sheshnag Lake",
      "Cross the Mahagunas Pass",
      "Experience Kashmiri hospitality",
      "Witness the natural ice formation",
      "Optional helicopter ride from Baltal",
      "Visit Pahalgam and Sonamarg",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Srinagar",
        description:
          "Arrive in Srinagar. Transfer to houseboat or hotel. Evening Shikara ride on Dal Lake.",
      },
      {
        day: 2,
        title: "Srinagar to Pahalgam",
        description:
          "Drive to Pahalgam, the base camp for the Amarnath Yatra. Rest and preparation.",
      },
      {
        day: 3,
        title: "Pahalgam to Panchtarni",
        description:
          "Trek from Pahalgam to Panchtarni via Chandanwari and Sheshnag Lake.",
      },
      {
        day: 4,
        title: "Amarnath Darshan and Return",
        description:
          "Early morning trek to the holy cave for darshan. Return to Pahalgam/Srinagar.",
      },
      {
        day: 5,
        title: "Departure from Srinagar",
        description:
          "Free time in Srinagar for local sightseeing. Trip concludes.",
      },
    ],
    inclusions: [
      "All accommodation in Srinagar and Pahalgam",
      "All meals during the trek",
      "Trekking permits and registrations",
      "Experienced guides and support staff",
      "Ponies and porters for luggage",
      "Medical support and oxygen",
    ],
    exclusions: [
      "Helicopter tickets (optional)",
      "Personal expenses and tips",
      "Travel insurance",
      "Any additional activities",
    ],
    faqs: [
      {
        question: "When does the Amarnath Yatra take place?",
        answer:
          "The yatra typically runs from late June to August, coinciding with the Shravan month in the Hindu calendar.",
      },
      {
        question: "Which route is better—Pahalgam or Baltal?",
        answer:
          "Pahalgam is longer (36km one way) but more scenic and gradual. Baltal is shorter (14km) but very steep.",
      },
      {
        question: "Is it safe to travel to Kashmir?",
        answer:
          "Yes, the yatra route is heavily secured by security forces. We monitor the situation closely and follow all advisories.",
      },
      {
        question: "Can I take a helicopter?",
        answer:
          "Yes, helicopter services operate from Baltal and Pahalgam to Panchtarni. We can arrange tickets.",
      },
      {
        question: "What should I carry?",
        answer:
          "Warm clothes, rain gear, good trekking shoes, personal medicines, and a small daypack.",
      },
    ],
    reviews: [
      {
        name: "Rajesh Kumar",
        rating: 5,
        text: "Baba Barfani darshan was a dream come true. Thank you Trek Pole.",
        trek: "Amarnath Yatra",
      },
      {
        name: "Priya Patel",
        rating: 4,
        text: "Well organized despite the challenging terrain.",
        trek: "Amarnath Yatra",
      },
    ],
    batches: [
      { date: "2025-07-10", seats: 20, price: 12999 },
      { date: "2025-07-25", seats: 18, price: 12999 },
      { date: "2025-08-05", seats: 22, price: 12999 },
    ],
  },
  {
    id: "hemkund",
    name: "Hemkund Sahib & Valley of Flowers",
    tagline: "Sikh Pilgrimage Meets Floral Paradise",
    description:
      "Hemkund Sahib, situated at an altitude of 4,632 meters in the Chamoli district of Uttarakhand, is the highest Gurudwara in the world and one of the most sacred sites in Sikhism. It is here that Guru Gobind Singh is believed to have meditated in his previous incarnation. The trek to Hemkund Sahib passes through the Valley of Flowers National Park, a UNESCO World Heritage Site renowned for its extraordinary diversity of alpine flora. During the monsoon months of July and August, the valley transforms into a carpet of vibrant colors with over 600 species of wildflowers in bloom. The combination of spiritual significance and natural beauty makes this journey unique—a chance to experience both divine tranquility and the awe-inspiring creativity of nature in one unforgettable trek.",
    duration: "6D/5N",
    price: 11999,
    image: "/assets/images/tours/hemkund.jpg",
    highlights: [
      "Visit the highest Gurudwara in the world",
      "Trek through the UNESCO Valley of Flowers",
      "Witness rare Himalayan flora in full bloom",
      "See the glacial lake at Hemkund",
      "Experience Sikh hospitality at the Gurudwara",
      "Views of the Hathi Parvat and Saptrishi peaks",
      "Visit the holy Lokpal Lake",
      "Explore the village of Ghangaria",
    ],
    itinerary: [
      {
        day: 1,
        title: "Rishikesh to Joshimath",
        description:
          "Drive from Rishikesh to Joshimath, the gateway to the Badrinath and Valley of Flowers region.",
      },
      {
        day: 2,
        title: "Joshimath to Govindghat to Ghangaria",
        description:
          "Drive to Govindghat, then trek 13km to Ghangaria, the base village for both destinations.",
      },
      {
        day: 3,
        title: "Valley of Flowers",
        description:
          "Trek to the Valley of Flowers. Spend the day exploring the meadows and photographing rare flowers.",
      },
      {
        day: 4,
        title: "Hemkund Sahib",
        description:
          "Steep 6km trek to Hemkund Sahib. Visit the Gurudwara and the glacial lake. Return to Ghangaria.",
      },
      {
        day: 5,
        title: "Ghangaria to Govindghat to Joshimath",
        description:
          "Trek down to Govindghat and drive to Joshimath. Evening at leisure.",
      },
      {
        day: 6,
        title: "Joshimath to Rishikesh",
        description:
          "Drive back to Rishikesh. Trip concludes with memories of flowers and faith.",
      },
    ],
    inclusions: [
      "All accommodation in guesthouses and camps",
      "All meals during the trek",
      "Experienced guides and support staff",
      "Porters for luggage",
      "Valley of Flowers entry permits",
      "Medical kit and oxygen",
    ],
    exclusions: [
      "Pony charges (optional)",
      "Personal expenses and tips",
      "Travel insurance",
      "Any additional activities",
    ],
    faqs: [
      {
        question: "When is the best time to see flowers?",
        answer:
          "July to mid-August is peak bloom. The valley is closed from October to May due to snow.",
      },
      {
        question: "How difficult is the trek?",
        answer:
          "The trek is moderate. The final 6km to Hemkund is steep but manageable with adequate fitness.",
      },
      {
        question: "Can I visit Hemkund without Valley of Flowers?",
        answer:
          "Yes, but we recommend combining both as they share the same base and complement each other beautifully.",
      },
      {
        question: "Is there mobile connectivity?",
        answer:
          "Limited connectivity at Ghangaria. No network at Hemkund or in the valley.",
      },
      {
        question: "What flowers can I see?",
        answer:
          "Brahma Kamal, Blue Poppy, Cobra Lily, and hundreds of other alpine species.",
      },
    ],
    reviews: [
      {
        name: "Harpreet Singh",
        rating: 5,
        text: "Waheguru! The darshan at Hemkund was divine. Valley of Flowers was breathtaking.",
        trek: "Hemkund Sahib",
      },
      {
        name: "Meera Joshi",
        rating: 5,
        text: "A perfect blend of spirituality and nature. Trek Pole made it seamless.",
        trek: "Hemkund Sahib",
      },
    ],
    batches: [
      { date: "2025-07-15", seats: 15, price: 11999 },
      { date: "2025-08-01", seats: 12, price: 11999 },
      { date: "2025-08-15", seats: 14, price: 11999 },
    ],
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.id === slug);
}
