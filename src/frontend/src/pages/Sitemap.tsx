import { SEOMeta } from "@/components/SEOMeta";
import { Link } from "react-router-dom";

const SITEMAP_GROUPS = [
  {
    title: "Main",
    links: [
      { label: "Home", path: "/" },
      { label: "About Us", path: "/about" },
      { label: "Our Team", path: "/team" },
      { label: "Contact", path: "/contact" },
      { label: "Gallery", path: "/gallery" },
    ],
  },
  {
    title: "Treks",
    links: [
      { label: "All Treks", path: "/treks" },
      { label: "Kedarkantha", path: "/treks/kedarkantha" },
      { label: "Har Ki Dun", path: "/treks/har-ki-dun" },
      { label: "Valley of Flowers", path: "/treks/valley-of-flowers" },
      { label: "Rupin Pass", path: "/treks/rupin-pass" },
      { label: "Buran Ghati", path: "/treks/buran-ghati" },
      { label: "Bali Pass", path: "/treks/bali-pass" },
      { label: "Borasu Pass", path: "/treks/borasu-pass" },
    ],
  },
  {
    title: "Tours",
    links: [
      { label: "All Tours", path: "/tours" },
      { label: "Chardham Yatra", path: "/tours/chardham" },
      { label: "Kailash Mansarovar", path: "/tours/kailash" },
      { label: "Amarnath Yatra", path: "/tours/amarnath" },
      { label: "Hemkund Sahib", path: "/tours/hemkund" },
    ],
  },
  {
    title: "Blog & Resources",
    links: [
      { label: "Blog", path: "/blog" },
      { label: "Trek Finder", path: "/trek-finder" },
      { label: "Compare Treks", path: "/compare" },
      { label: "Packages", path: "/packages" },
      { label: "Corporate", path: "/corporate" },
    ],
  },
  {
    title: "Auth & Legal",
    links: [
      { label: "Login", path: "/auth/login" },
      { label: "Dashboard", path: "/dashboard" },
      { label: "Cancellation Policy", path: "/cancellation-policy" },
      { label: "Terms of Service", path: "/terms" },
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Press", path: "/press" },
      { label: "Sitemap", path: "/sitemap" },
    ],
  },
];

export default function Sitemap() {
  return (
    <>
      <SEOMeta
        title="Sitemap"
        description="Complete sitemap of Trek Pole website. Navigate all pages, treks, tours, and resources."
      />
      <div className="min-h-screen">
        <div className="bg-[#1A2A4A] px-6 lg:px-12 py-16">
          <div className="max-w-6xl mx-auto">
            <p className="font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3">
              Navigation
            </p>
            <h1 className="font-display text-6xl lg:text-8xl text-white leading-none">
              SITEMAP
            </h1>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {SITEMAP_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-sm text-[#E8541A] uppercase tracking-wider mb-4 pb-2 border-b border-[#E0E6F0]">
                  {group.title}
                </h3>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-sm text-[#3A4A6A] hover:text-[#E8541A] transition-colors"
                        data-ocid={`sitemap.link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
