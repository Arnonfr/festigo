import { Link, useLocation } from "react-router";
import { Music, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#0A0A0A]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#FFF200] border border-[#0A0A0A] flex items-center justify-center">
              <Music className="w-4 h-4 text-[#0A0A0A]" />
            </div>
            <span className="font-display text-xl tracking-tight text-[#0A0A0A]">
              FESTIGO
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-semibold uppercase tracking-wider transition-colors ${
                isActive("/") ? "text-[#0A0A0A]" : "text-[#6B6B6B] hover:text-[#0A0A0A]"
              }`}
            >
              דף הבית
            </Link>
            <Link
              to="/dashboard"
              className={`text-sm font-semibold uppercase tracking-wider transition-colors ${
                isActive("/dashboard") ? "text-[#0A0A0A]" : "text-[#6B6B6B] hover:text-[#0A0A0A]"
              }`}
            >
              לוח בקרה
            </Link>
            <Link
              to="/my-trips"
              className={`text-sm font-semibold uppercase tracking-wider transition-colors ${
                isActive("/my-trips") ? "text-[#0A0A0A]" : "text-[#6B6B6B] hover:text-[#0A0A0A]"
              }`}
            >
              הטיולים שלי
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link to="/dashboard" className="btn-primary text-xs py-2.5 px-5">
              התחל לחפש
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 border border-[#0A0A0A]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#0A0A0A] bg-white py-4 space-y-3">
            <Link to="/" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-semibold hover:bg-[#FFF200]">
              דף הבית
            </Link>
            <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-semibold hover:bg-[#FFF200]">
              לוח בקרה
            </Link>
            <Link to="/my-trips" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-semibold hover:bg-[#FFF200]">
              הטיולים שלי
            </Link>
            <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-semibold bg-[#FFF200]">
              התחל לחפש
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
