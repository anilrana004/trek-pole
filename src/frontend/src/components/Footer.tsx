import { Link } from "react-router-dom";
import { useDevice } from "./DeviceProvider";

export function Footer() {
  const { isMobile } = useDevice();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Treks",
      links: [
        { label: "Kedarkantha", to: "/treks/kedarkantha" },
        { label: "Har Ki Dun", to: "/treks/har-ki-dun" },
        { label: "Valley of Flowers", to: "/treks/valley-of-flowers" },
        { label: "Rupin Pass", to: "/treks/rupin-pass" },
        { label: "All Treks", to: "/treks" },
      ],
    },
    {
      title: "Tours",
      links: [
        { label: "Chardham Yatra", to: "/tours/chardham" },
        { label: "Kailash Mansarovar", to: "/tours/kailash" },
        { label: "Amarnath Yatra", to: "/tours/amarnath" },
        { label: "Hemkund Sahib", to: "/tours/hemkund" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", to: "/about" },
        { label: "Our Team", to: "/team" },
        { label: "Blog", to: "/blog" },
        { label: "Contact", to: "/contact" },
        { label: "Press", to: "/press" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Cancellation Policy", to: "/cancellation-policy" },
        { label: "Terms of Service", to: "/terms" },
        { label: "Privacy Policy", to: "/privacy" },
        { label: "Sitemap", to: "/sitemap" },
      ],
    },
  ];

  return (
    <footer
      className={`bg-card border-t-4 border-primary ${isMobile ? "pb-20" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Giant Typography */}
        <div className="py-12 overflow-hidden">
          <div className="flex justify-between items-center">
            <span className="font-display text-[120px] lg:text-[200px] leading-none text-foreground tracking-tight">
              TREK
            </span>
            <span className="font-display text-[120px] lg:text-[200px] leading-none text-primary tracking-tight">
              POLE
            </span>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-border">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-display text-lg text-foreground mb-4 tracking-wide">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Trek Pole. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/trekpole"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com/trekpole"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://youtube.com/trekpole"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
