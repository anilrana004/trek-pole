import { SEOMeta } from "@/components/SEOMeta";
import { Link } from "react-router-dom";

export default function Verify() {
  return (
    <>
      <SEOMeta
        title="Verify Account"
        description="Verify your Trek Pole account."
      />
      <div className="min-h-screen flex items-center justify-center px-8">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="font-display text-3xl tracking-wider mb-8 block text-center"
          >
            <span className="text-foreground">TREK</span>
            <span className="text-primary">POLE</span>
          </Link>
          <h2 className="font-display text-2xl text-foreground mb-6 text-center">
            VERIFY ACCOUNT
          </h2>
          <p className="text-muted-foreground text-center mb-6">
            Enter the 6-digit OTP sent to your phone
          </p>
          <div className="flex gap-2 justify-center mb-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <input
                key={`otp-digit-${i + 1}`}
                type="text"
                maxLength={1}
                className="w-12 h-14 text-center bg-card border border-input text-foreground font-mono text-2xl focus:outline-none focus:border-primary"
              />
            ))}
          </div>
          <button
            type="button"
            className="w-full py-4 bg-primary text-primary-foreground font-display tracking-wider"
          >
            VERIFY
          </button>
          <p className="text-center text-muted-foreground mt-6">
            <Link to="/auth/login" className="text-primary">
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
