import { SEOMeta } from "@/components/SEOMeta";
import { getTourBySlug } from "@/data/tours";
import { getTrekBySlug } from "@/data/treks";
import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

export default function Book() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const batchDate = searchParams.get("batch");

  const trek = slug ? getTrekBySlug(slug) : undefined;
  const tour = slug ? getTourBySlug(slug) : undefined;
  const item = trek || tour;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    batch: batchDate || "",
    travelers: 1,
  });

  const ADDONS = [
    { id: "porter", name: "Porter Hire", price: 800, unit: "/day" },
    { id: "tent", name: "Private Tent", price: 500, unit: "/night" },
    { id: "meal", name: "Meal Upgrade", price: 200, unit: "/day" },
    { id: "photo", name: "Photography", price: 3999, unit: "" },
    { id: "prestay", name: "Pre-trek Stay", price: 699, unit: "/person" },
    { id: "poststay", name: "Post-trek Stay", price: 699, unit: "/person" },
    { id: "merch", name: "Merch Kit", price: 499, unit: "/person" },
    { id: "insurance", name: "Insurance Upgrade", price: 299, unit: "/person" },
    { id: "pickup", name: "Airport Pickup", price: 399, unit: "/person" },
    { id: "certificate", name: "Physical Certificate", price: 199, unit: "" },
    { id: "guidebook", name: "Guidebook", price: 149, unit: "" },
    { id: "gear", name: "Gear Rental", price: 350, unit: "/day" },
  ];

  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>(
    {},
  );

  if (!item) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-20">
        <h1 className="font-display text-4xl text-foreground">Not Found</h1>
      </div>
    );
  }

  const batches = trek ? trek.batches : tour ? tour.batches : [];

  const addonTotal = Object.entries(selectedAddons)
    .filter(([, v]) => v)
    .reduce((sum, [id]) => {
      const addon = ADDONS.find((a) => a.id === id);
      return sum + (addon ? addon.price : 0);
    }, 0);

  const baseTotal = item.price * formData.travelers;
  const grandTotal = baseTotal + addonTotal;

  return (
    <>
      <SEOMeta
        title={`Book ${item.name}`}
        description={`Book your ${item.name} adventure with Trek Pole.`}
      />
      <div className="max-w-4xl mx-auto px-8 py-20">
        <div className="w-full h-1 bg-muted mb-8">
          <div
            className="h-full bg-primary transition-all"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <h1 className="font-display text-4xl text-foreground mb-2">
          BOOK {item.name.toUpperCase()}
        </h1>
        <p className="font-mono text-primary text-xl mb-8">
          ₹{item.price.toLocaleString()}
        </p>

        {step === 1 && (
          <div>
            <h2 className="font-display text-2xl text-foreground mb-4">
              SELECT BATCH
            </h2>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {batches.map((batch) => (
                <button
                  type="button"
                  key={batch.date}
                  onClick={() =>
                    setFormData({ ...formData, batch: batch.date })
                  }
                  className={`p-4 border text-left transition-colors ${
                    formData.batch === batch.date
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary"
                  }`}
                >
                  <p className="font-mono text-foreground">{batch.date}</p>
                  <p className="text-sm text-muted-foreground">
                    {batch.seats} seats
                  </p>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!formData.batch}
              className="w-full py-4 bg-primary text-primary-foreground font-display tracking-wider disabled:opacity-50"
            >
              CONTINUE →
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-display text-2xl text-foreground mb-4">
              TRAVELER DETAILS
            </h2>
            <div className="space-y-4 mb-8">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full h-14 px-4 bg-card border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
              <div className="flex items-center gap-4">
                <span className="text-foreground">Number of travelers:</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        travelers: Math.max(1, formData.travelers - 1),
                      })
                    }
                    className="w-10 h-10 border border-border text-foreground hover:border-primary"
                  >
                    −
                  </button>
                  <span className="font-mono text-lg w-8 text-center">
                    {formData.travelers}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        travelers: formData.travelers + 1,
                      })
                    }
                    className="w-10 h-10 border border-border text-foreground hover:border-primary"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-4 border border-foreground text-foreground font-display tracking-wider"
              >
                ← BACK
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={!formData.name || !formData.email || !formData.phone}
                className="flex-1 py-4 bg-primary text-primary-foreground font-display tracking-wider disabled:opacity-50"
              >
                CONTINUE →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-display text-2xl text-foreground mb-4">
              ADD-ONS
            </h2>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {ADDONS.map((addon) => {
                const selected = !!selectedAddons[addon.id];
                return (
                  <button
                    type="button"
                    key={addon.id}
                    onClick={() =>
                      setSelectedAddons((prev) => ({
                        ...prev,
                        [addon.id]: !prev[addon.id],
                      }))
                    }
                    className={`p-4 border text-left transition-colors ${
                      selected
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary"
                    }`}
                    data-ocid={`book.addon.${addon.id}`}
                  >
                    <p className="font-display text-sm text-foreground">
                      {addon.name}
                    </p>
                    <p className="font-mono text-primary">
                      ₹{addon.price.toLocaleString()}
                      <span className="text-xs text-muted-foreground">
                        {addon.unit}
                      </span>
                    </p>
                  </button>
                );
              })}
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 py-4 border border-foreground text-foreground font-display tracking-wider"
              >
                ← BACK
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="flex-1 py-4 bg-primary text-primary-foreground font-display tracking-wider"
              >
                CONTINUE →
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="font-display text-2xl text-foreground mb-4">
              REVIEW & PAY
            </h2>
            <div className="bg-card border border-border p-6 mb-8">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">{item.name}</span>
                <span className="font-mono text-foreground">
                  ₹{item.price.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Batch</span>
                <span className="font-mono text-foreground">
                  {formData.batch}
                </span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Travelers</span>
                <span className="font-mono text-foreground">
                  {formData.travelers}
                </span>
              </div>
              {addonTotal > 0 && (
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Add-ons</span>
                  <span className="font-mono text-foreground">
                    ₹{addonTotal.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="border-t border-border mt-4 pt-4 flex justify-between">
                <span className="font-display text-xl text-foreground">
                  TOTAL
                </span>
                <span className="font-mono text-2xl text-primary">
                  ₹{grandTotal.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 py-4 border border-foreground text-foreground font-display tracking-wider"
              >
                ← BACK
              </button>
              <a
                href="https://pages.razorpay.com/pl_I2OvaMYpDpJ1JB/view"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 bg-primary text-primary-foreground font-display tracking-wider text-center"
              >
                PAY VIA RAZORPAY →
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
