import { NavLink } from "react-router-dom";
import { Home, BookOpen, Swords, User } from "lucide-react";

const navItems = [
  { to: "/home", label: "主页", icon: Home },
  { to: "/stories", label: "历史故事", icon: BookOpen },
  { to: "/battles", label: "战争分析", icon: Swords },
  { to: "/profile", label: "我的", icon: User },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gold-700/30 bg-ink-950/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl items-center justify-around px-2 py-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-0.5 rounded-sm py-1.5 transition-all ${
                isActive
                  ? "text-gold-300"
                  : "text-parchment-100/40 hover:text-gold-500"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={20}
                  className={isActive ? "drop-shadow-[0_0_6px_rgba(212,175,55,0.5)]" : ""}
                />
                <span className="font-display text-xs">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
