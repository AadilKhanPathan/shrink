
import Link from "next/link";
import { Link2, History, ChevronDown, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo & Navigation */}
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight text-gray-950">
              SHRINK<span className="text-violet-600">.</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/history"
              className="flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-black"
            >
              <History size={16} />
              History
            </Link>

            <Link
              href="/links"
              className="text-sm font-medium text-gray-500 transition hover:text-black"
            >
              Link Management
            </Link>
          </div>
        </div>

        {/* Authentication */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-black px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 active:scale-95"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
