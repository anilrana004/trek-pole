import { SEOMeta } from "@/components/SEOMeta";
import { Download, FileText, Image, Mail, Newspaper } from "lucide-react";

const PRESS_RELEASES = [
  {
    date: "Dec 15, 2024",
    title: "Trek Pole Crosses 10,000 Trekker Milestone",
    excerpt:
      "Uttarkashi-based trekking company celebrates nine years of guiding adventurers through the Himalayas.",
  },
  {
    date: "Oct 03, 2024",
    title: "New Route Added: Chaainsheel Bugyal Trek",
    excerpt:
      "Trek Pole opens its 14th trek route, a hidden meadow trek in the Garhwal Himalayas.",
  },
  {
    date: "Jun 20, 2024",
    title: "Trek Pole Introduces Sustainable Trekking Initiative",
    excerpt:
      "New zero-waste camping policy and plastic-free trail pledge for all 2025 batches.",
  },
];

export default function Press() {
  return (
    <>
      <SEOMeta
        title="Press & Media"
        description="Trek Pole press releases, media kit, and brand assets for journalists and partners."
      />
      <div className="min-h-screen">
        <div className="bg-[#1A2A4A] px-6 lg:px-12 py-16">
          <div className="max-w-4xl mx-auto">
            <p className="font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3">
              Media Kit
            </p>
            <h1 className="font-display text-7xl lg:text-[120px] text-white leading-none">
              PRESS
            </h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 lg:px-12 py-12">
          {/* Press Releases */}
          <div className="mb-16">
            <h2 className="font-display text-2xl text-[#0F1D38] mb-6 flex items-center gap-3">
              <Newspaper className="w-6 h-6 text-[#E8541A]" />
              Press Releases
            </h2>
            <div className="space-y-6">
              {PRESS_RELEASES.map((pr) => (
                <div
                  key={pr.title}
                  className="bg-white border border-[#E0E6F0] p-6 hover:border-[#E8541A] transition-colors"
                >
                  <p className="font-mono text-xs text-[#6A7A9A] uppercase tracking-wider mb-2">
                    {pr.date}
                  </p>
                  <h3 className="font-display text-xl text-[#0F1D38] mb-2">
                    {pr.title}
                  </h3>
                  <p className="text-sm text-[#3A4A6A]">{pr.excerpt}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Media Assets */}
          <div className="mb-16">
            <h2 className="font-display text-2xl text-[#0F1D38] mb-6 flex items-center gap-3">
              <Image className="w-6 h-6 text-[#E8541A]" />
              Media Assets
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { label: "Logo Pack (PNG, SVG)", icon: Download },
                { label: "Brand Guidelines (PDF)", icon: FileText },
                { label: "Photo Library (ZIP)", icon: Image },
              ].map((asset, i) => (
                <button
                  type="button"
                  key={asset.label}
                  className="bg-white border border-[#E0E6F0] p-6 text-left hover:border-[#E8541A] transition-colors group"
                  data-ocid={`press.download_asset_button.${i + 1}`}
                >
                  <asset.icon className="w-6 h-6 text-[#E8541A] mb-3 group-hover:scale-110 transition-transform" />
                  <p className="font-display text-sm text-[#0F1D38]">
                    {asset.label}
                  </p>
                  <p className="text-xs text-[#6A7A9A] mt-1">
                    Click to download
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Press Contact */}
          <div className="bg-[#1A2A4A] p-8 text-white">
            <h2 className="font-display text-xl mb-4 flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#E8541A]" />
              Press Contact
            </h2>
            <p className="text-white/70 mb-4">
              For press inquiries, interview requests, and media partnerships,
              please contact our communications team.
            </p>
            <a
              href="mailto:media@trekpole.in"
              className="font-mono text-[#E8541A] hover:underline text-lg"
              data-ocid="press.email_link"
            >
              media@trekpole.in
            </a>
            <p className="text-white/50 text-sm mt-2">
              Response within 24 hours
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
