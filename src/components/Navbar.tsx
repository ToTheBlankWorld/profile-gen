"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-5 z-40 mx-auto max-w-6xl px-4 mb-8">
      <div className="flex items-center justify-between bg-neo-dark-card border-[4px] border-neo-blue neo-shadow px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-neo-blue border-[3px] border-neo-blue-light flex items-center justify-center font-extrabold text-lg text-white group-hover:rotate-12 transition-transform">
            N
          </div>
          <span className="font-extrabold text-xl tracking-tight text-white">
            Neo<span className="text-neo-blue">Student</span>
          </span>
        </Link>

        {/* Nav indicator */}
        <div className="px-4 py-2 border-[3px] border-neo-blue bg-neo-blue font-bold text-sm uppercase tracking-wide text-white">
          {pathname === "/" ? "📝 Create" : "👤 Profile"}
        </div>
      </div>
    </nav>
  );
}
