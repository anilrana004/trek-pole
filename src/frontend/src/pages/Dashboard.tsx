import { useDevice } from "@/components/DeviceProvider";
import { SEOMeta } from "@/components/SEOMeta";
import {
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronRight,
  Clock,
  Copy,
  Download,
  FileText,
  Gift,
  Heart,
  Mail,
  MapPin,
  Phone,
  Settings,
  Shield,
  Star,
  Trash2,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const TABS = [
  { id: "overview", label: "Overview", icon: Calendar },
  { id: "bookings", label: "My Bookings", icon: FileText },
  { id: "upcoming", label: "Upcoming Trek", icon: MapPin },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "referrals", label: "Referrals", icon: Gift },
  { id: "settings", label: "Settings", icon: Settings },
];

const MOCK_BOOKINGS = [
  {
    id: 1,
    trek: "Kedarkantha",
    date: "Jan 15, 2025",
    status: "confirmed",
    price: 5999,
    travelers: 2,
  },
  {
    id: 2,
    trek: "Har Ki Dun",
    date: "Mar 10, 2025",
    status: "pending",
    price: 8999,
    travelers: 1,
  },
  {
    id: 3,
    trek: "Valley of Flowers",
    date: "Aug 05, 2024",
    status: "completed",
    price: 11999,
    travelers: 2,
  },
];

const PACKING_CHECKLIST = [
  { item: "Trekking shoes (waterproof)", checked: true },
  { item: "Backpack 50-60L with rain cover", checked: true },
  { item: "Warm layers (fleece + down jacket)", checked: false },
  { item: "Thermal innerwear", checked: false },
  { item: "Woolen cap + sun cap", checked: true },
  { item: "Waterproof gloves", checked: false },
  { item: "Sunglasses (UV400)", checked: true },
  { item: "Headlamp with batteries", checked: false },
  { item: "Trekking poles", checked: false },
  { item: "Water bottles (2x1L)", checked: true },
];

const BATCH_MEMBERS = [
  { name: "Rahul Sharma", avatar: "RS" },
  { name: "Priya Patel", avatar: "PP" },
  { name: "Amit Kumar", avatar: "AK" },
  { name: "Sneha Gupta", avatar: "SG" },
  { name: "Vikram Singh", avatar: "VS" },
  { name: "Meera Joshi", avatar: "MJ" },
  { name: "Arjun Mehta", avatar: "AM" },
  { name: "Divya Rawat", avatar: "DR" },
];

const WISHLIST_TREKS = [
  {
    slug: "rupin-pass",
    name: "Rupin Pass",
    price: 13999,
    altitude: 15250,
    duration: "8D/7N",
  },
  {
    slug: "valley-of-flowers",
    name: "Valley of Flowers",
    price: 11999,
    altitude: 11778,
    duration: "6D/5N",
  },
  {
    slug: "bali-pass",
    name: "Bali Pass",
    price: 18999,
    altitude: 16207,
    duration: "8D/7N",
  },
];

const ACTIVITIES = [
  {
    text: "Booked Kedarkantha trek — Jan 15 batch",
    time: "2 days ago",
    icon: BookOpen,
  },
  {
    text: "Downloaded trek certificate for Valley of Flowers",
    time: "1 week ago",
    icon: Download,
  },
  { text: "Added Rupin Pass to wishlist", time: "2 weeks ago", icon: Heart },
  { text: "Completed Har Ki Dun trek", time: "1 month ago", icon: CheckCircle },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    confirmed: "bg-orange-500 text-white",
    pending: "bg-yellow-500 text-white",
    completed: "bg-emerald-600 text-white",
  };
  return (
    <span
      className={`px-3 py-1 text-xs font-mono uppercase tracking-wider ${styles[status] || "bg-muted text-muted-foreground"}`}
    >
      {status}
    </span>
  );
}

export default function Dashboard() {
  const { tab } = useParams<{ tab?: string }>();
  const navigate = useNavigate();
  const { isMobile } = useDevice();
  const activeTab = tab || "overview";
  const [checklist, setChecklist] = useState(PACKING_CHECKLIST);
  const [copied, setCopied] = useState(false);
  const [settingsForm, setSettingsForm] = useState({
    email: "trekker@example.com",
    phone: "+91-9876543210",
    notifications: true,
    newsletter: true,
    smsAlerts: false,
  });

  const toggleCheck = (idx: number) => {
    setChecklist((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, checked: !c.checked } : c)),
    );
  };

  const copyCode = () => {
    navigator.clipboard.writeText("TPOLE123");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Upcoming Treks",
                  value: "2",
                  icon: Calendar,
                  color: "text-orange-500",
                },
                {
                  label: "Past Treks",
                  value: "1",
                  icon: MapPin,
                  color: "text-slate-900",
                },
                {
                  label: "Certificates",
                  value: "1",
                  icon: FileText,
                  color: "text-yellow-500",
                },
                {
                  label: "Wishlist",
                  value: "3",
                  icon: Heart,
                  color: "text-orange-500",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white border border-slate-200 p-5"
                >
                  <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
                  <p className="font-display text-3xl text-slate-900">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white border border-slate-200 p-6">
                <h3 className="font-display text-lg text-slate-900 mb-4">
                  Recent Activity
                </h3>
                <div className="space-y-4">
                  {ACTIVITIES.map((a) => (
                    <div
                      key={a.text}
                      className="flex items-start gap-3 pb-4 border-b border-slate-200 last:border-0 last:pb-0"
                    >
                      <div className="w-8 h-8 bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <a.icon className="w-4 h-4 text-slate-900" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-900">{a.text}</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {a.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-slate-900 p-6 text-white">
                <p className="font-mono text-xs text-yellow-500 uppercase tracking-wider mb-2">
                  Next Trek
                </p>
                <h3 className="font-display text-2xl mb-1">Kedarkantha</h3>
                <p className="text-sm text-white/70 mb-4">
                  Jan 15, 2025 · Sankri
                </p>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="font-mono text-sm">12 days to go</span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/dashboard/upcoming")}
                  className="w-full py-3 bg-orange-500 text-white font-display text-sm tracking-wider hover:bg-orange-600 transition-colors"
                  data-ocid="dashboard.view_upcoming_button"
                >
                  VIEW DETAILS →
                </button>
              </div>
            </div>
          </div>
        );

      case "bookings":
        return (
          <div className="bg-white border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <h3 className="font-display text-lg text-slate-900">
                My Bookings
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="text-left px-6 py-3 text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Trek
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Travelers
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-mono text-slate-400 uppercase tracking-wider" />
                  </tr>
                </thead>
                <tbody>
                  {MOCK_BOOKINGS.map((b) => (
                    <tr
                      key={b.id}
                      className="border-b border-slate-200 hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-6 py-4 font-display text-slate-900">
                        {b.trek}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {b.date}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {b.travelers}
                      </td>
                      <td className="px-6 py-4 font-mono text-slate-900">
                        ₹{b.price.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={b.status} />
                      </td>
                      <td className="px-6 py-4">
                        <button
                          type="button"
                          className="text-orange-500 text-sm hover:underline"
                          data-ocid="dashboard.view_booking_button"
                        >
                          View →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "upcoming":
        return (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-mono text-xs text-orange-500 uppercase tracking-wider mb-1">
                    Upcoming Trek
                  </p>
                  <h3 className="font-display text-3xl text-slate-900">
                    Kedarkantha
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Jan 15, 2025 · 5D/4N · Sankri
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-2xl text-yellow-500">₹5,999</p>
                  <p className="text-xs text-slate-400">per person</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/treks/kedarkantha")}
                  className="px-6 py-2 bg-slate-900 text-white text-sm font-display tracking-wider hover:bg-slate-800 transition-colors"
                  data-ocid="dashboard.view_trek_button"
                >
                  VIEW TREK PAGE
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/book/kedarkantha")}
                  className="px-6 py-2 bg-orange-500 text-white text-sm font-display tracking-wider hover:bg-orange-600 transition-colors"
                  data-ocid="dashboard.book_again_button"
                >
                  BOOK AGAIN →
                </button>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 p-6">
                <h3 className="font-display text-lg text-slate-900 mb-4">
                  Packing Checklist
                </h3>
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {checklist.map((item, i) => (
                    <label
                      key={item.item}
                      className="flex items-center gap-3 p-2 hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => toggleCheck(i)}
                        className="w-4 h-4 accent-orange-500"
                        data-ocid={`dashboard.checklist.checkbox.${i + 1}`}
                      />
                      <span
                        className={`text-sm ${item.checked ? "text-slate-400 line-through" : "text-slate-900"}`}
                      >
                        {item.item}
                      </span>
                    </label>
                  ))}
                </div>
                <p className="text-xs text-slate-400 mt-3">
                  {checklist.filter((c) => c.checked).length} of{" "}
                  {checklist.length} items packed
                </p>
              </div>
              <div className="bg-white border border-slate-200 p-6">
                <h3 className="font-display text-lg text-slate-900 mb-4">
                  Batch Group
                </h3>
                <p className="text-xs text-slate-400 mb-3 font-mono uppercase tracking-wider">
                  8 members · Jan 15 batch
                </p>
                <div className="grid grid-cols-4 gap-3">
                  {BATCH_MEMBERS.map((m) => (
                    <div key={m.name} className="text-center">
                      <div className="w-12 h-12 mx-auto bg-orange-500 text-white flex items-center justify-center font-mono text-sm mb-1">
                        {m.avatar}
                      </div>
                      <p className="text-xs text-slate-600 truncate">
                        {m.name.split(" ")[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "documents":
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Kedarkantha Completion Certificate",
                  date: "Jan 20, 2025",
                  trek: "Kedarkantha",
                },
                {
                  title: "Valley of Flowers Completion Certificate",
                  date: "Aug 10, 2024",
                  trek: "Valley of Flowers",
                },
              ].map((doc) => (
                <div
                  key={doc.title}
                  className="bg-white border border-slate-200 p-6"
                >
                  <div className="flex items-start justify-between mb-3">
                    <FileText className="w-8 h-8 text-orange-500" />
                    <span className="text-xs text-slate-400 font-mono">
                      {doc.date}
                    </span>
                  </div>
                  <h4 className="font-display text-lg text-slate-900 mb-1">
                    {doc.title}
                  </h4>
                  <p className="text-sm text-slate-600 mb-4">{doc.trek}</p>
                  <button
                    type="button"
                    className="flex items-center gap-2 text-sm text-orange-500 hover:underline"
                    data-ocid="dashboard.download_certificate_button"
                  >
                    <Download className="w-4 h-4" /> Download PDF
                  </button>
                </div>
              ))}
            </div>
            <div className="bg-white border border-slate-200 p-6">
              <h3 className="font-display text-lg text-slate-900 mb-4">
                Receipt Archive
              </h3>
              <div className="space-y-3">
                {MOCK_BOOKINGS.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between p-3 bg-slate-100"
                  >
                    <div>
                      <p className="text-sm text-slate-900">
                        {b.trek} — {b.date}
                      </p>
                      <p className="text-xs text-slate-400">
                        Booking #{1000 + b.id}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="text-orange-500 text-sm hover:underline"
                      data-ocid={`dashboard.download_receipt_button.${b.id}`}
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "wishlist":
        return (
          <div className="grid md:grid-cols-3 gap-6">
            {WISHLIST_TREKS.map((trek) => (
              <div
                key={trek.slug}
                className="bg-white border border-slate-200 group"
              >
                <div className="h-40 bg-slate-900 flex items-center justify-center">
                  <MapPin className="w-10 h-10 text-white/30" />
                </div>
                <div className="p-5">
                  <h4 className="font-display text-xl text-slate-900 mb-1">
                    {trek.name}
                  </h4>
                  <p className="font-mono text-xs text-slate-400 mb-3">
                    {trek.altitude.toLocaleString()} ft · {trek.duration}
                  </p>
                  <p className="font-mono text-lg text-yellow-500 mb-4">
                    ₹{trek.price.toLocaleString()}
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/book/${trek.slug}`)}
                      className="flex-1 py-2 bg-orange-500 text-white text-sm font-display tracking-wider hover:bg-orange-600 transition-colors"
                      data-ocid="dashboard.wishlist_book_button"
                    >
                      BOOK NOW
                    </button>
                    <button
                      type="button"
                      className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-500 transition-colors"
                      data-ocid="dashboard.wishlist_remove_button"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case "referrals":
        return (
          <div className="space-y-6">
            <div className="bg-slate-900 p-8 text-white text-center">
              <p className="font-mono text-xs text-yellow-500 uppercase tracking-wider mb-3">
                Your Referral Code
              </p>
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="font-display text-4xl tracking-wider">
                  TPOLE123
                </span>
                <button
                  type="button"
                  onClick={copyCode}
                  className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  data-ocid="dashboard.copy_referral_button"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              {copied && (
                <p className="text-sm text-orange-500">Copied to clipboard!</p>
              )}
              <p className="text-sm text-white/60">
                Share with friends. They get ₹500 off. You get ₹500 credit.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Referrals", value: "12" },
                { label: "Successful Bookings", value: "5" },
                { label: "Credits Earned", value: "₹2,500" },
                { label: "Pending", value: "₹1,500" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white border border-slate-200 p-5 text-center"
                >
                  <p className="font-display text-3xl text-orange-500">
                    {s.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case "settings":
        return (
          <div className="bg-white border border-slate-200 p-6 max-w-2xl">
            <h3 className="font-display text-lg text-slate-900 mb-6">
              Account Settings
            </h3>
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="settings-email"
                  className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2"
                >
                  Email
                </label>
                <input
                  id="settings-email"
                  type="email"
                  value={settingsForm.email}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, email: e.target.value })
                  }
                  className="w-full h-12 px-4 border border-slate-200 text-slate-900 focus:outline-none focus:border-orange-500"
                  data-ocid="dashboard.settings_email_input"
                />
              </div>
              <div>
                <label
                  htmlFor="settings-phone"
                  className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2"
                >
                  Phone
                </label>
                <input
                  id="settings-phone"
                  type="tel"
                  value={settingsForm.phone}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, phone: e.target.value })
                  }
                  className="w-full h-12 px-4 border border-slate-200 text-slate-900 focus:outline-none focus:border-orange-500"
                  data-ocid="dashboard.settings_phone_input"
                />
              </div>
              <div className="space-y-3 pt-4 border-t border-slate-200">
                {[
                  { key: "notifications", label: "Email Notifications" },
                  { key: "newsletter", label: "Trek Alerts Newsletter" },
                  { key: "smsAlerts", label: "SMS Alerts" },
                ].map((pref) => (
                  <label
                    key={pref.key}
                    className="flex items-center justify-between cursor-pointer"
                  >
                    <span className="text-sm text-slate-900">{pref.label}</span>
                    <input
                      type="checkbox"
                      checked={
                        settingsForm[
                          pref.key as keyof typeof settingsForm
                        ] as boolean
                      }
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          [pref.key]: e.target.checked,
                        })
                      }
                      className="w-5 h-5 accent-orange-500"
                      data-ocid={`dashboard.settings_toggle.${pref.key}`}
                    />
                  </label>
                ))}
              </div>
              <button
                type="button"
                className="w-full py-3 bg-orange-500 text-white font-display tracking-wider hover:bg-orange-600 transition-colors"
                data-ocid="dashboard.save_settings_button"
              >
                SAVE CHANGES
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <SEOMeta
        title="Dashboard"
        description="Your Trek Pole dashboard — bookings, wishlist, and account settings."
      />
      <div className="min-h-screen bg-slate-100">
        {/* Hero Banner */}
        <div className="bg-slate-900 px-6 lg:px-12 py-10">
          <div className="max-w-7xl mx-auto flex items-center gap-6">
            <div className="w-16 h-16 rounded-full border-2 border-orange-500 bg-slate-700 flex items-center justify-center flex-shrink-0">
              <User className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="font-display text-2xl lg:text-3xl text-white">
                  My Dashboard
                </h1>
                <span className="px-2 py-0.5 bg-orange-500 text-white text-xs font-mono uppercase tracking-wider">
                  TREKKER
                </span>
              </div>
              <p className="text-sm text-white/60">Welcome back, Adventurer</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div
            className={`flex ${isMobile ? "overflow-x-auto gap-2 pb-2" : "flex-wrap gap-2"}`}
          >
            {TABS.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  type="button"
                  key={t.id}
                  onClick={() => navigate(`/dashboard/${t.id}`)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-display tracking-wider transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-orange-500 text-white"
                      : "bg-white text-slate-600 hover:text-orange-500 border border-slate-200"
                  }`}
                  data-ocid={`dashboard.tab.${t.id}`}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-12">
          {renderTabContent()}
        </div>
      </div>
    </>
  );
}
