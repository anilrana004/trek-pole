import { SEOMeta } from "@/components/SEOMeta";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <>
      <SEOMeta title="Login" description="Sign in to your Trek Pole account." />
      <div className="min-h-screen flex">
        <div className="w-[55%] bg-muted relative hidden lg:block">
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
          <div className="absolute bottom-12 left-12">
            <h1 className="font-display text-6xl text-primary-foreground">
              WELCOME TO
            </h1>
            <h1 className="font-display text-6xl text-primary-foreground">
              THE HIMALAYAS
            </h1>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center px-8">
          <div className="w-full max-w-md">
            <Link
              to="/"
              className="font-display text-3xl tracking-wider mb-8 block"
            >
              <span className="text-foreground">TREK</span>
              <span className="text-primary">POLE</span>
            </Link>
            <h2 className="font-display text-2xl text-foreground mb-6">
              SIGN IN
            </h2>
            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
              <button
                type="button"
                className="w-full py-4 bg-primary text-primary-foreground font-display tracking-wider"
              >
                SIGN IN
              </button>
              <button
                type="button"
                className="w-full py-4 border border-border text-foreground font-display tracking-wider hover:border-primary transition-colors"
              >
                SIGN IN WITH GOOGLE
              </button>
            </div>
            <p className="text-center text-muted-foreground mt-6">
              Don't have an account?{" "}
              <Link to="/auth/verify" className="text-primary">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
