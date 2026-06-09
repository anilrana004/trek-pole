import { CustomCursor } from "@/components/CustomCursor";
import { DeviceProvider } from "@/components/DeviceProvider";
import { Footer } from "@/components/Footer";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy } from "react";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const queryClient = new QueryClient();

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Treks = lazy(() => import("@/pages/Treks"));
const TrekDetail = lazy(() => import("@/pages/TrekDetail"));
const Tours = lazy(() => import("@/pages/Tours"));
const TourDetail = lazy(() => import("@/pages/TourDetail"));
const Packages = lazy(() => import("@/pages/Packages"));
const Compare = lazy(() => import("@/pages/Compare"));
const TrekFinder = lazy(() => import("@/pages/TrekFinder"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const Corporate = lazy(() => import("@/pages/Corporate"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogDetail = lazy(() => import("@/pages/BlogDetail"));
const Team = lazy(() => import("@/pages/Team"));
const Book = lazy(() => import("@/pages/Book"));
const Login = lazy(() => import("@/pages/Login"));
const Verify = lazy(() => import("@/pages/Verify"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const Contact = lazy(() => import("@/pages/Contact"));
const CancellationPolicy = lazy(() => import("@/pages/CancellationPolicy"));
const Terms = lazy(() => import("@/pages/Terms"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Press = lazy(() => import("@/pages/Press"));
const Sitemap = lazy(() => import("@/pages/Sitemap"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <DeviceProvider>
          <CustomCursor />
          <BrowserRouter>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <AppLayout>
                      <Home />
                    </AppLayout>
                  }
                />
                <Route
                  path="/about"
                  element={
                    <AppLayout>
                      <About />
                    </AppLayout>
                  }
                />
                <Route
                  path="/treks"
                  element={
                    <AppLayout>
                      <Treks />
                    </AppLayout>
                  }
                />
                <Route
                  path="/treks/:slug"
                  element={
                    <AppLayout>
                      <TrekDetail />
                    </AppLayout>
                  }
                />
                <Route
                  path="/tours"
                  element={
                    <AppLayout>
                      <Tours />
                    </AppLayout>
                  }
                />
                <Route
                  path="/tours/:slug"
                  element={
                    <AppLayout>
                      <TourDetail />
                    </AppLayout>
                  }
                />
                <Route
                  path="/packages"
                  element={
                    <AppLayout>
                      <Packages />
                    </AppLayout>
                  }
                />
                <Route
                  path="/compare"
                  element={
                    <AppLayout>
                      <Compare />
                    </AppLayout>
                  }
                />
                <Route
                  path="/trek-finder"
                  element={
                    <AppLayout>
                      <TrekFinder />
                    </AppLayout>
                  }
                />
                <Route
                  path="/gallery"
                  element={
                    <AppLayout>
                      <Gallery />
                    </AppLayout>
                  }
                />
                <Route
                  path="/corporate"
                  element={
                    <AppLayout>
                      <Corporate />
                    </AppLayout>
                  }
                />
                <Route
                  path="/blog"
                  element={
                    <AppLayout>
                      <Blog />
                    </AppLayout>
                  }
                />
                <Route
                  path="/blog/:slug"
                  element={
                    <AppLayout>
                      <BlogDetail />
                    </AppLayout>
                  }
                />
                <Route
                  path="/team"
                  element={
                    <AppLayout>
                      <Team />
                    </AppLayout>
                  }
                />
                <Route
                  path="/book/:slug"
                  element={
                    <AppLayout>
                      <Book />
                    </AppLayout>
                  }
                />
                <Route path="/auth/login" element={<Login />} />
                <Route path="/auth/verify" element={<Verify />} />
                <Route
                  path="/dashboard"
                  element={
                    <AppLayout>
                      <Dashboard />
                    </AppLayout>
                  }
                />
                <Route
                  path="/dashboard/:tab"
                  element={
                    <AppLayout>
                      <Dashboard />
                    </AppLayout>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <AppLayout>
                      <Contact />
                    </AppLayout>
                  }
                />
                <Route
                  path="/cancellation-policy"
                  element={
                    <AppLayout>
                      <CancellationPolicy />
                    </AppLayout>
                  }
                />
                <Route
                  path="/terms"
                  element={
                    <AppLayout>
                      <Terms />
                    </AppLayout>
                  }
                />
                <Route
                  path="/privacy"
                  element={
                    <AppLayout>
                      <Privacy />
                    </AppLayout>
                  }
                />
                <Route
                  path="/press"
                  element={
                    <AppLayout>
                      <Press />
                    </AppLayout>
                  }
                />
                <Route
                  path="/sitemap"
                  element={
                    <AppLayout>
                      <Sitemap />
                    </AppLayout>
                  }
                />
                <Route
                  path="*"
                  element={
                    <AppLayout>
                      <NotFound />
                    </AppLayout>
                  }
                />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </DeviceProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}
