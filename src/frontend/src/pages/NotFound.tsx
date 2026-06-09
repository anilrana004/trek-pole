import { SEOMeta } from "@/components/SEOMeta";
import { Home, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <>
      <SEOMeta
        title="404 — Page Not Found"
        description="The page you are looking for does not exist. Explore treks or return home."
      />
      <div className="min-h-[calc(100vh-80px)] bg-[#1A2A4A] flex items-center justify-center px-6">
        <div className="text-center max-w-2xl">
          <p className="font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-4">
            Error 404
          </p>
          <h1 className="font-display text-[120px] lg:text-[200px] text-[#E8541A] leading-none mb-2">
            404
          </h1>
          <h2 className="font-display text-4xl lg:text-6xl text-white mb-4">
            TREK NOT FOUND
          </h2>
          <p className="font-serif italic text-lg text-white/70 mb-10">
            Looks like you wandered off the trail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#E8541A] text-white font-display tracking-wider hover:bg-[#C94210] transition-colors"
              data-ocid="notfound.home_button"
            >
              <Home className="w-4 h-4" />
              BACK HOME
            </Link>
            <Link
              to="/treks"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white text-white font-display tracking-wider hover:bg-white/10 transition-colors"
              data-ocid="notfound.view_treks_button"
            >
              <MapPin className="w-4 h-4" />
              VIEW ALL TREKS
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
