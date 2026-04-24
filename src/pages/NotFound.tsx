import { Link } from "react-router";
import { Music, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center" dir="rtl">
      <div className="text-center px-6">
        <div className="font-mono text-[120px] md:text-[180px] font-bold text-[#FFF200] leading-none mb-4">
          404
        </div>
        <h1 className="editorial-heading text-3xl md:text-4xl text-white mb-4">
          הדף לא נמצא
        </h1>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          נראה שהלכת לאיבוד. אל דאגה — יש המון הופעות מעולות שמחכות לך בדף הבית.
        </p>
        <Link
          to="/"
          className="btn-primary inline-flex items-center gap-2"
        >
          חזרה לדף הבית
          <ArrowRight className="w-4 h-4" />
        </Link>

        <div className="mt-12 flex items-center justify-center gap-2 opacity-30">
          <Music className="w-4 h-4 text-[#FFF200]" />
          <span className="font-display text-sm text-white tracking-tight">FESTIGO</span>
        </div>
      </div>
    </div>
  );
}
