"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/icons";

const links: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/challenges", label: "Challenges", icon: "flag" },
  { href: "/leaderboard", label: "Leaderboard", icon: "trophy" },
  { href: "/profile", label: "Profile", icon: "user" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1">
      {links.map((link) => {
        const active =
          link.href === "/"
            ? pathname === "/"
            : pathname === link.href || pathname.startsWith(`${link.href}/`);

        return (
          <Link
            key={link.href}
            href={link.href}
            title={link.label}
            aria-label={link.label}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-2 rounded-lg px-2.5 py-2 transition sm:px-3 ${
              active
                ? "bg-cyan-500/15 text-cyan-300"
                : "text-gray-300 hover:bg-cyan-500/10 hover:text-cyan-300"
            }`}
          >
            <Icon name={link.icon} />
            <span className="hidden text-sm font-medium lg:inline">
              {link.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
