import Link from "next/link";
import { signOut } from "@/auth";
import Logo from "@/components/logo";
import NavLinks from "@/components/nav-links";
import { Icon } from "@/components/icons";

const SITE_NAME = "FlagHunter";

export default function AppHeader({
  userName,
  isAdmin = false,
}: {
  userName?: string | null;
  isAdmin?: boolean;
}) {
  return (
    <header className="mb-10 flex items-center justify-between gap-2">
      <Link href="/" className="flex items-center gap-3">
        <Logo variant="icon" size={40} priority />
        <span className="hidden text-xl font-extrabold tracking-wide md:inline">
          {SITE_NAME}
        </span>
      </Link>

      <NavLinks />

      <div className="flex items-center gap-3">
        {userName ? (
          <span className="hidden max-w-40 truncate text-sm text-gray-300 xl:inline">
            {userName}
          </span>
        ) : null}

        {isAdmin ? (
          <Link
            href="/admin"
            title="Admin Panel"
            aria-label="Admin Panel"
            className="flex items-center gap-2 rounded-lg border border-red-700 bg-red-950/30 px-2.5 py-2 font-semibold text-red-400 transition hover:bg-red-950 sm:px-3"
          >
            <Icon name="shield" />
            <span className="hidden text-sm lg:inline">Admin</span>
          </Link>
        ) : null}

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <button
            type="submit"
            aria-label="Logout"
            title="Logout"
            className="flex items-center gap-2 rounded-lg border border-gray-600 px-2.5 py-2 text-white transition hover:bg-gray-800 sm:px-3"
          >
            <Icon name="logout" />
            <span className="hidden text-sm sm:inline">Logout</span>
          </button>
        </form>
      </div>
    </header>
  );
}
