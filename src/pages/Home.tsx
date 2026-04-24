import { Link } from "react-router";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Music, MapPin, Calendar, Sparkles, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Home() {
  const howItWorksRef = useRef<HTMLDivElement>(null);

  const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Stagger animation for stats
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center border-b border-[#0A0A0A]">
        <div className="absolute inset-0">
          <img
            src="/hero-collage.jpg"
            alt="Concert and city collage"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 py-32 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="tag-yellow">מערכת המלצות טיולים מבוססת הופעות</span>
              </div>

              <h1 className="editorial-heading text-5xl md:text-6xl lg:text-7xl text-white leading-none">
                טיולי
                <br />
                <span className="text-[#FFF200]">הופעות</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-200 max-w-lg leading-relaxed">
                הפוך את החלומות למסלול. נסענו, איתרנו ותיכננו את הטיול המושלם עבורך — שילוב של הופעות, אטרקציות וחוויות בלתי נשכחות.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/dashboard" className="btn-primary inline-flex items-center justify-center gap-2">
                  התחל את הטיול שלך
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={scrollToHowItWorks}
                  className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-4 font-bold uppercase tracking-wide text-sm hover:bg-white/20 transition-all duration-200 inline-flex items-center justify-center gap-2"
                >
                  איך זה עובד
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 pt-8">
                <div className="stat-box-dark">
                  <div className="text-2xl md:text-3xl font-bold text-[#FFF200]">150+</div>
                  <div className="text-xs uppercase tracking-wider mt-1 text-gray-400">אמנים</div>
                </div>
                <div className="stat-box-dark">
                  <div className="text-2xl md:text-3xl font-bold text-[#FFF200]">48h</div>
                  <div className="text-xs uppercase tracking-wider mt-1 text-gray-400">תכנון מהיר</div>
                </div>
                <div className="stat-box-dark">
                  <div className="text-2xl md:text-3xl font-bold text-[#FFF200]">12</div>
                  <div className="text-xs uppercase tracking-wider mt-1 text-gray-400">יעדים</div>
                </div>
                <div className="stat-box-dark">
                  <div className="text-2xl md:text-3xl font-bold text-[#FFF200]">0</div>
                  <div className="text-xs uppercase tracking-wider mt-1 text-gray-400">דאגות</div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block" />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section ref={howItWorksRef} className="py-24 bg-white border-b border-[#0A0A0A]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="mb-16">
            <span className="tag-yellow mb-4 inline-block">תהליך עבודה</span>
            <h2 className="editorial-heading text-4xl md:text-5xl text-[#0A0A0A] mt-4">
              שלושה שלבים פשוטים
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Step 1 */}
            <div className="animate-on-scroll opacity-0 border border-[#0A0A0A] p-8 md:p-10 hover:bg-[#FFF200]/5 transition-colors group">
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-[#0A0A0A] flex items-center justify-center group-hover:bg-[#FFF200] transition-colors">
                  <Music className="w-7 h-7 text-[#FFF200] group-hover:text-[#0A0A0A] transition-colors" />
                </div>
                <span className="font-mono text-5xl font-bold text-gray-200">01</span>
              </div>
              <h3 className="editorial-subheading text-2xl mb-3">בחר את האמנים שלך</h3>
              <p className="text-[#6B6B6B] leading-relaxed text-sm">
                הזן את רשימת האמנים האהובים עליך — באופן ידני או דרך חיבור לחשבון Spotify. המערכת תזכור את הבחירות שלך לביקורים הבאים.
              </p>
            </div>

            {/* Step 2 */}
            <div className="animate-on-scroll opacity-0 border border-[#0A0A0A] border-r-0 md:border-r border-l-0 md:border-l-0 p-8 md:p-10 hover:bg-[#FFF200]/5 transition-colors group">
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-[#0A0A0A] flex items-center justify-center group-hover:bg-[#FFF200] transition-colors">
                  <MapPin className="w-7 h-7 text-[#FFF200] group-hover:text-[#0A0A0A] transition-colors" />
                </div>
                <span className="font-mono text-5xl font-bold text-gray-200">02</span>
              </div>
              <h3 className="editorial-subheading text-2xl mb-3">גלה ריכוזים</h3>
              <p className="text-[#6B6B6B] leading-relaxed text-sm">
                המערכת סורקת את לוח ההופעות העולמי ומזהה "ריכוזים" — מצבים שבהם 2–5 אמנים מופיעים באותו אזור בטווח של עד שבועיים. זוהי ההזדמנות שלך לטיול משולב.
              </p>
            </div>

            {/* Step 3 */}
            <div className="animate-on-scroll opacity-0 border border-[#0A0A0A] p-8 md:p-10 hover:bg-[#FFF200]/5 transition-colors group">
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-[#0A0A0A] flex items-center justify-center group-hover:bg-[#FFF200] transition-colors">
                  <Calendar className="w-7 h-7 text-[#FFF200] group-hover:text-[#0A0A0A] transition-colors" />
                </div>
                <span className="font-mono text-5xl font-bold text-gray-200">03</span>
              </div>
              <h3 className="editorial-subheading text-2xl mb-3">קבל תכנית מלאה</h3>
              <p className="text-[#6B6B6B] leading-relaxed text-sm">
                עבור כל ריכוז שזוהה, המערכת מייצרת תכנית טיול מפורטת — יומן יומי עם שעות, אטרקציות, מסעדות, מלונות וקישורים לרכישת כרטיסים.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="tag-yellow mb-4 inline-block">יעדים פופולריים</span>
              <h2 className="editorial-heading text-4xl md:text-5xl text-white mt-4">
                הערים הכי חמות
              </h2>
            </div>
            <Link to="/dashboard" className="hidden md:flex items-center gap-2 text-[#FFF200] hover:text-white transition-colors text-sm font-semibold">
              צפה בכל היעדים
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { city: "לונדון", country: "UK", concerts: "5 הופעות", artists: ["Arctic Monkeys", "Dua Lipa", "Coldplay", "Ed Sheeran", "Harry Styles"], dates: "10–18 יולי 2026" },
              { city: "ברלין", country: "Germany", concerts: "3 הופעות", artists: ["Billie Eilish", "The Weeknd", "Taylor Swift"], dates: "5–9 אוגוסט 2026" },
              { city: "פריז", country: "France", concerts: "2 הופעות", artists: ["Adele", "Bruno Mars"], dates: "15–17 ספטמבר 2026" },
              { city: "ברצלונה", country: "Spain", concerts: "2 הופעות", artists: ["Ed Sheeran", "Coldplay"], dates: "20–22 יוני 2026" },
              { city: "ניו יורק", country: "USA", concerts: "2 הופעות", artists: ["Beyonce", "Drake"], dates: "20–22 אוקטובר 2026" },
              { city: "תל אביב", country: "Israel", concerts: "2 הופעות", artists: ["Omer Adam", "Noa Kirel"], dates: "5–7 נובמבר 2026" },
            ].map((dest, i) => (
              <div
                key={i}
                className="animate-on-scroll opacity-0 group border border-gray-800 hover:border-[#FFF200] transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{dest.city}</h3>
                      <p className="text-sm text-gray-500">{dest.country}</p>
                    </div>
                    <span className="bg-[#FFF200] text-[#0A0A0A] text-xs font-bold px-2 py-1">
                      {dest.concerts}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-3">{dest.dates}</p>
                  <div className="flex flex-wrap gap-2">
                    {dest.artists.map((artist, j) => (
                      <span key={j} className="text-xs text-gray-300 border border-gray-700 px-2 py-0.5">
                        {artist}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-gray-800 p-4 flex items-center justify-between group-hover:bg-[#FFF200]/5 transition-colors">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">טיול מומלץ</span>
                  <ArrowRight className="w-4 h-4 text-[#FFF200] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#FFF200] relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-30" />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-right">
              <div className="flex items-center gap-2 mb-4 justify-center lg:justify-start">
                <Sparkles className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-wider">התחילו עכשיו</span>
              </div>
              <h2 className="editorial-heading text-3xl md:text-4xl lg:text-5xl text-[#0A0A0A]">
                מוכנים לטיול ההופעות הבא שלכם?
              </h2>
            </div>
            <Link
              to="/dashboard"
              className="bg-[#0A0A0A] text-white px-10 py-5 font-bold uppercase tracking-wide text-sm hover:bg-white hover:text-[#0A0A0A] border-2 border-[#0A0A0A] transition-all duration-200 whitespace-nowrap"
            >
              גלה טיולים
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
