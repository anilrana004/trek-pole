import { CalendarDays, Images, MapPin, Mountain, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useDevice } from "./DeviceProvider";

export function MobileBottomNav() {
  const { isMobile } = useDevice();
  if (!isMobile) return null;

  const navItems = [
    { to: "/treks", icon: Mountain, label: "Treks" },
    { to: "/tours", icon: MapPin, label: "Tours" },
    {
      to: "/book/kedarkantha",
      icon: CalendarDays,
      label: "Book",
      highlight: true,
    },
    { to: "/gallery", icon: Images, label: "Gallery" },
    { to: "/dashboard", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border pb-safe">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full h-full gap-0.5 transition-colors ${
                item.highlight
                  ? "bg-primary text-primary-foreground"
                  : isActive
                    ? "text-primary"
                    : "text-muted-foreground"
              }`
            }
            data-ocid="mobile.nav.bottom"
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
