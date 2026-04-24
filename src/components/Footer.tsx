import { Music, MapPin, Mail } from "lucide-react";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#FFF200] flex items-center justify-center">
                <Music className="w-4 h-4 text-[#0A0A0A]" />
              </div>
              <span className="font-display text-xl tracking-tight">FESTIGO</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              מערכת המלצות טיולים מבוססת הופעות. אנו מחברים בין אמנים אהובים למסעות בלתי נשכחים ברחבי העולם.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-sm mb-4 text-[#FFF200]">ניווט</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-gray-400 hover:text-white transition-colors">דף הבית</Link>
              <Link to="/dashboard" className="block text-sm text-gray-400 hover:text-white transition-colors">לוח בקרה</Link>
              <Link to="/my-trips" className="block text-sm text-gray-400 hover:text-white transition-colors">הטיולים שלי</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-sm mb-4 text-[#FFF200]">צור קשר</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-[#FFF200]" />
                <span>תל אביב, ישראל</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-[#FFF200]" />
                <span>hello@festigo.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            FestiGo 2026. כל הזכויות שמורות.
          </p>
          <p className="text-xs text-gray-500">
            המלצות לטיולים מבוססות הופעות אמיתיות
          </p>
        </div>
      </div>
    </footer>
  );
}
