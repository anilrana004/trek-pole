import { SEOMeta } from "@/components/SEOMeta";
import {
  AlertTriangle,
  Calendar,
  Phone,
  RefreshCw,
  Shield,
} from "lucide-react";

const POLICY_SECTIONS = [
  {
    icon: Calendar,
    title: "30+ Days Before Trek",
    refund: "100% Refund",
    detail:
      "Minus a nominal processing fee of ₹500 per person. The full trek fee is returned to your original payment method within 7-10 business days.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Calendar,
    title: "15–29 Days Before Trek",
    refund: "75% Refund",
    detail:
      "We retain 25% of the trek fee to cover pre-booked permits, transport, and campsite reservations. The remaining 75% is refunded within 7-10 business days.",
    color: "text-[#D4A843]",
    bg: "bg-amber-50",
  },
  {
    icon: Calendar,
    title: "7–14 Days Before Trek",
    refund: "50% Refund",
    detail:
      "At this stage, most logistics are committed. We retain 50% of the trek fee. The remaining 50% is refunded within 7-10 business days.",
    color: "text-[#E8541A]",
    bg: "bg-orange-50",
  },
  {
    icon: AlertTriangle,
    title: "Less Than 7 Days Before Trek",
    refund: "No Refund",
    detail:
      "Within 7 days of departure, all arrangements are finalized and non-refundable. However, you may reschedule to a later batch within the same season (subject to availability and a ₹1,000 rescheduling fee).",
    color: "text-red-600",
    bg: "bg-red-50",
  },
];

export default function CancellationPolicy() {
  return (
    <>
      <SEOMeta
        title="Cancellation Policy"
        description="Trek Pole cancellation and refund policy. Transparent terms for all Himalayan trekking bookings."
      />
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-[#1A2A4A] px-6 lg:px-12 py-16">
          <div className="max-w-4xl mx-auto">
            <p className="font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3">
              Booking Terms
            </p>
            <h1 className="font-display text-6xl lg:text-8xl text-white leading-none">
              CANCELLATION POLICY
            </h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 lg:px-12 py-12">
          {/* Refund Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {POLICY_SECTIONS.map((section) => (
              <div
                key={section.title}
                className="bg-white border border-[#E0E6F0] p-6 hover:border-[#E8541A] transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <section.icon className={`w-6 h-6 ${section.color}`} />
                  <span
                    className={`px-3 py-1 text-xs font-mono uppercase tracking-wider ${section.bg} ${section.color}`}
                  >
                    {section.refund}
                  </span>
                </div>
                <h3 className="font-display text-xl text-[#0F1D38] mb-2">
                  {section.title}
                </h3>
                <p className="text-sm text-[#3A4A6A] leading-relaxed">
                  {section.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Additional Policies */}
          <div className="space-y-8">
            <div className="border-l-4 border-[#E8541A] pl-6">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-5 h-5 text-[#E8541A]" />
                <h3 className="font-display text-xl text-[#0F1D38]">
                  Force Majeure Policy
                </h3>
              </div>
              <p className="text-[#3A4A6A] leading-relaxed">
                In the event of natural disasters, landslides, government
                restrictions, pandemics, or other force majeure events that make
                the trek impossible or unsafe, Trek Pole will offer a full
                credit voucher valid for 18 months from the original trek date.
                No cash refunds are issued for force majeure cancellations, as
                our costs are largely committed in advance. We will work with
                you to reschedule to the earliest available batch.
              </p>
            </div>

            <div className="border-l-4 border-[#E8541A] pl-6">
              <div className="flex items-center gap-3 mb-3">
                <RefreshCw className="w-5 h-5 text-[#E8541A]" />
                <h3 className="font-display text-xl text-[#0F1D38]">
                  Trek Postponement
                </h3>
              </div>
              <p className="text-[#3A4A6A] leading-relaxed">
                You may postpone your trek to a later batch within the same
                calendar year, subject to availability. Postponement requests
                made more than 15 days before the trek incur no fee. Requests
                made 7-14 days before incur a ₹1,000 rescheduling fee.
                Postponement within 7 days is treated as a cancellation with no
                refund.
              </p>
            </div>

            <div className="border-l-4 border-[#E8541A] pl-6">
              <div className="flex items-center gap-3 mb-3">
                <AlertTriangle className="w-5 h-5 text-[#E8541A]" />
                <h3 className="font-display text-xl text-[#0F1D38]">
                  Trek Pole Cancellation
                </h3>
              </div>
              <p className="text-[#3A4A6A] leading-relaxed">
                If Trek Pole cancels a trek due to insufficient batch size
                (minimum 4 trekkers), unsafe weather conditions, or guide
                unavailability, you will receive a 100% refund including the
                processing fee, or the option to transfer to another batch at no
                extra cost. We will notify you at least 48 hours in advance
                whenever possible.
              </p>
            </div>

            <div className="border-l-4 border-[#E8541A] pl-6">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-5 h-5 text-[#E8541A]" />
                <h3 className="font-display text-xl text-[#0F1D38]">
                  Travel Insurance Recommendation
                </h3>
              </div>
              <p className="text-[#3A4A6A] leading-relaxed">
                We strongly recommend purchasing comprehensive travel insurance
                that covers trek cancellation, medical evacuation, and trip
                interruption. Trek Pole does not provide travel insurance, and
                our liability is limited to the trek fee paid. Several Indian
                insurers offer adventure sports coverage suitable for Himalayan
                trekking.
              </p>
            </div>

            <div className="bg-[#1A2A4A] p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <Phone className="w-5 h-5 text-[#E8541A]" />
                <h3 className="font-display text-lg">
                  Questions About Cancellations?
                </h3>
              </div>
              <p className="text-white/70 text-sm mb-3">
                Our team is available to discuss your specific situation and
                find the best solution.
              </p>
              <a
                href="tel:+919548243653"
                className="font-mono text-[#E8541A] hover:underline"
              >
                +91-95482-43653
              </a>
              <span className="text-white/40 mx-3">|</span>
              <a
                href="mailto:hello@trekpole.in"
                className="font-mono text-[#E8541A] hover:underline"
              >
                hello@trekpole.in
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
