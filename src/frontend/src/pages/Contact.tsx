import { SEOMeta } from "@/components/SEOMeta";
import { AlertCircle, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

const TREK_OPTIONS = [
  "Kedarkantha",
  "Har Ki Dun",
  "Valley of Flowers",
  "Rupin Pass",
  "Buran Ghati",
  "Bali Pass",
  "Borasu Pass",
  "Ruinsara Tal",
  "Dayara Bugyal",
  "Nag Tibba",
  "Chopta Chandrashila",
  "Phulara Ridge",
  "Chandernahan Lake",
  "Chaainsheel Bugyal",
  "Chardham Yatra",
  "Kailash Mansarovar",
  "Amarnath Yatra",
  "Hemkund Sahib",
  "General Inquiry",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    trekInterest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <SEOMeta
        title="Contact Us"
        description="Get in touch with Trek Pole. Emergency helpline, office address, and inquiry form for Himalayan trekking adventures."
      />
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-[#1A2A4A] px-6 lg:px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <p className="font-mono text-xs text-[#E8541A] uppercase tracking-[0.3em] mb-3">
              We are here to help
            </p>
            <h1 className="font-display text-6xl lg:text-8xl text-white leading-none">
              GET IN TOUCH
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left — Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="bg-[#E8541A]/10 border border-[#E8541A] p-8 text-center">
                  <CheckIcon className="w-12 h-12 text-[#E8541A] mx-auto mb-4" />
                  <h3 className="font-display text-2xl text-[#0F1D38] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-[#3A4A6A]">
                    We will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full h-14 px-4 border border-[#E0E6F0] text-[#0F1D38] placeholder:text-[#6A7A9A] focus:outline-none focus:border-[#E8541A]"
                        placeholder="Your full name"
                        data-ocid="contact.name_input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full h-14 px-4 border border-[#E0E6F0] text-[#0F1D38] placeholder:text-[#6A7A9A] focus:outline-none focus:border-[#E8541A]"
                        placeholder="you@example.com"
                        data-ocid="contact.email_input"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2"
                      >
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="w-full h-14 px-4 border border-[#E0E6F0] text-[#0F1D38] placeholder:text-[#6A7A9A] focus:outline-none focus:border-[#E8541A]"
                        placeholder="+91-9876543210"
                        data-ocid="contact.phone_input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-trek"
                        className="block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2"
                      >
                        Trek Interest
                      </label>
                      <select
                        id="contact-trek"
                        value={form.trekInterest}
                        onChange={(e) =>
                          setForm({ ...form, trekInterest: e.target.value })
                        }
                        className="w-full h-14 px-4 border border-[#E0E6F0] text-[#0F1D38] focus:outline-none focus:border-[#E8541A] bg-white"
                        data-ocid="contact.trek_select"
                      >
                        <option value="">Select a trek or tour</option>
                        {TREK_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono text-[#6A7A9A] uppercase tracking-wider mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-[#E0E6F0] text-[#0F1D38] placeholder:text-[#6A7A9A] focus:outline-none focus:border-[#E8541A] resize-none"
                      placeholder="Tell us about your trekking plans, questions, or requirements..."
                      data-ocid="contact.message_textarea"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full h-14 bg-[#E8541A] text-white font-display tracking-wider hover:bg-[#C94210] transition-colors flex items-center justify-center gap-2"
                    data-ocid="contact.send_button"
                  >
                    <Send className="w-4 h-4" />
                    SEND MESSAGE
                  </button>
                </form>
              )}

              {/* Emergency Box */}
              <div className="mt-8 border-l-[6px] border-[#E8541A] bg-[#FEF4F0] p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#E8541A] flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-[#0F1D38] mb-1">
                      Emergency Helpline
                    </h4>
                    <p className="text-sm text-[#3A4A6A] mb-2">
                      24/7 support for trekkers on the trail
                    </p>
                    <a
                      href="tel:+919548243653"
                      className="font-mono text-xl text-[#E8541A] hover:underline"
                      data-ocid="contact.emergency_phone_link"
                    >
                      +91-95482-43653
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E0E6F0] p-6">
                <h3 className="font-display text-lg text-[#0F1D38] mb-4">
                  Office
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#E8541A] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-[#0F1D38]">
                        Trek Pole Adventures
                      </p>
                      <p className="text-sm text-[#3A4A6A]">
                        Near Bus Stand, Uttarkashi
                      </p>
                      <p className="text-sm text-[#3A4A6A]">
                        Uttarakhand, India — 249193
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#E8541A] flex-shrink-0" />
                    <p className="text-sm text-[#3A4A6A]">
                      Mon–Sat: 9:00 AM – 7:00 PM
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#E8541A] flex-shrink-0" />
                    <a
                      href="tel:+919548243653"
                      className="text-sm text-[#0F1D38] hover:text-[#E8541A]"
                    >
                      +91-95482-43653
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#E8541A] flex-shrink-0" />
                    <a
                      href="mailto:hello@trekpole.in"
                      className="text-sm text-[#0F1D38] hover:text-[#E8541A]"
                    >
                      hello@trekpole.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="h-64 bg-[#1A2A4A] flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-[#E8541A] mx-auto mb-2" />
                  <p className="font-display text-xl text-white tracking-wider">
                    UTTARKASHI
                  </p>
                  <p className="font-mono text-xs text-white/50 mt-1">
                    30.7267°N, 78.4356°E
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      role="img"
      aria-label="Check"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
