import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";
import Navbar from "@/components/Navbar";
import {
  ArrowRight,
  MapPin,
  Calendar,
  Music,
  Utensils,
  Camera,
  Clock,
  Save,
  Check,
  Loader2,
  Plane,
  Hotel,
  Ticket,
  Sun,
  Moon,
  Coffee,
} from "lucide-react";

const LS_TRIPS_KEY = "festigo_trips";

interface SavedTrip {
  id: string;
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  concerts: any[];
  itinerary: any;
  estimatedCost: number;
  savedAt: string;
}

function getSavedTrips(): SavedTrip[] {
  try {
    return JSON.parse(localStorage.getItem(LS_TRIPS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveTrip(trip: SavedTrip) {
  const existing = getSavedTrips();
  const next = [...existing, trip];
  localStorage.setItem(LS_TRIPS_KEY, JSON.stringify(next));
}

interface Concert {
  id: number;
  artistName: string;
  venue: string;
  city: string;
  date: string;
  time: string;
}

interface DayPlan {
  dayNumber: number;
  dayName: string;
  morning: { activity: string; type: string };
  afternoon: { activity: string; type: string };
  evening: { activity: string; type: string; concert?: Concert };
  dining: { activity: string; type: string };
}

export default function TripDetail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [saved, setSaved] = useState(false);

  const city = searchParams.get("city") || "";
  const country = searchParams.get("country") || "";
  const startDate = searchParams.get("startDate") || "";
  const endDate = searchParams.get("endDate") || "";
  const concertsParam = searchParams.get("concerts");

  const concerts: Concert[] = concertsParam ? JSON.parse(concertsParam) : [];

  const generateMutation = trpc.trip.generate.useMutation();

  useEffect(() => {
    if (city && concerts.length > 0) {
      generateMutation.mutate({ city, concerts });
    }
  }, [city]);

  const itinerary = generateMutation.data?.itinerary as Record<string, DayPlan> | undefined;
  const generatedStartDate = generateMutation.data?.startDate;
  const generatedEndDate = generateMutation.data?.endDate;

  const handleSaveTrip = () => {
    if (!itinerary || !city) return;

    const trip: SavedTrip = {
      id: `trip_${Date.now()}`,
      destination: city,
      country: country || "",
      startDate: generatedStartDate || startDate,
      endDate: generatedEndDate || endDate,
      concerts,
      itinerary,
      estimatedCost: concerts.length * 120 + 800,
      savedAt: new Date().toISOString(),
    };

    saveTrip(trip);
    setSaved(true);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "concert":
        return <Music className="w-4 h-4" />;
      case "dining":
        return <Utensils className="w-4 h-4" />;
      case "sightseeing":
        return <Camera className="w-4 h-4" />;
      default:
        return <Sun className="w-4 h-4" />;
    }
  };

  const getTimeIcon = (timeOfDay: string) => {
    switch (timeOfDay) {
      case "morning":
        return <Sun className="w-4 h-4" />;
      case "afternoon":
        return <Coffee className="w-4 h-4" />;
      case "evening":
        return <Moon className="w-4 h-4" />;
      case "dining":
        return <Utensils className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const sortedDays = itinerary
    ? Object.entries(itinerary).sort(
        ([dateA], [dateB]) => new Date(dateA).getTime() - new Date(dateB).getTime()
      )
    : [];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <button onClick={() => navigate("/dashboard")} className="hover:text-[#0A0A0A] transition-colors">
              לוח בקרה
            </button>
            <ArrowRight className="w-3.5 h-3.5" />
            <span className="text-[#0A0A0A] font-medium">פרטי טיול</span>
          </div>

          {/* Trip Header */}
          <div className="border border-[#0A0A0A] p-6 md:p-8 mb-8 bg-[#0A0A0A] text-white">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-[#FFF200]" />
                  <span className="tag-yellow">טיול מומלץ</span>
                </div>
                <h1 className="editorial-heading text-3xl md:text-5xl mb-2">
                  {city}
                  {country && <span className="text-gray-400 text-2xl md:text-3xl mr-2">, {country}</span>}
                </h1>
                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar className="w-4 h-4" />
                  <span className="font-mono text-sm">
                    {generatedStartDate || startDate} — {generatedEndDate || endDate}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-3">
                <div className="text-right">
                  <div className="text-xs text-gray-400 uppercase tracking-wider">מחיר משוער</div>
                  <div className="font-mono text-2xl font-bold text-[#FFF200]">
                    ${(concerts.length * 120 + 800).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSaveTrip}
                    disabled={saved}
                    className="btn-primary disabled:opacity-50 flex items-center gap-2 text-xs py-2.5"
                  >
                    {saved ? (
                      <>
                        <Check className="w-4 h-4" />
                        נשמר
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        שמור טיול
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Concerts Summary */}
            <div className="mt-6 pt-6 border-t border-gray-800">
              <div className="flex items-center gap-2 mb-3">
                <Music className="w-4 h-4 text-[#FFF200]" />
                <span className="text-sm font-semibold">הופעות בטיול:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {concerts.map((c, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 bg-white/10 px-3 py-1.5 text-sm"
                  >
                    <Music className="w-3 h-3 text-[#FFF200]" />
                    <span>{c.artistName}</span>
                    <span className="text-gray-500">|</span>
                    <span className="text-gray-400">{c.venue}</span>
                    <span className="text-gray-500">|</span>
                    <span className="font-mono text-xs">{c.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-[#0A0A0A] mb-8">
            {[
              { icon: <Ticket className="w-5 h-5" />, label: "כרטיסים", sub: "רכישת כרטיסים" },
              { icon: <Hotel className="w-5 h-5" />, label: "מלונות", sub: "חיפוש לינה" },
              { icon: <Plane className="w-5 h-5" />, label: "טיסות", sub: "חיפוש טיסות" },
              { icon: <Camera className="w-5 h-5" />, label: "אטרקציות", sub: "מה לעשות" },
            ].map((action, i) => (
              <button
                key={i}
                className="flex flex-col items-center gap-2 p-5 hover:bg-[#FFF200]/10 transition-colors border-l border-[#0A0A0A] last:border-l-0"
              >
                <div className="text-[#0A0A0A]">{action.icon}</div>
                <span className="font-semibold text-sm">{action.label}</span>
                <span className="text-xs text-gray-500">{action.sub}</span>
              </button>
            ))}
          </div>

          {/* Loading State */}
          {generateMutation.isPending && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-[#FFF200] mb-4" />
              <p className="text-lg font-semibold">מכין את תכנית הטיול...</p>
              <p className="text-sm text-gray-500">בודק אטרקציות, מסעדות ומקומות מומלצים</p>
            </div>
          )}

          {/* Itinerary */}
          {sortedDays.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Calendar className="w-5 h-5" />
                <h2 className="editorial-subheading text-2xl">יומן הטיול</h2>
              </div>

              <div className="space-y-4">
                {sortedDays.map(([date, day]) => {
                  const isConcertDay = day.evening?.type === "concert";
                  return (
                    <div
                      key={date}
                      className={`border transition-all hover:shadow-md ${
                        isConcertDay ? "border-[#0A0A0A] border-2" : "border-gray-200"
                      }`}
                    >
                      {/* Day Header */}
                      <div
                        className={`px-6 py-4 flex items-center justify-between ${
                          isConcertDay ? "bg-[#0A0A0A] text-white" : "bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs uppercase tracking-wider opacity-60">
                            יום {day.dayNumber}
                          </span>
                          <span className="font-bold">
                            {day.dayName}, {date}
                          </span>
                        </div>
                        {isConcertDay && (
                          <span className="tag-yellow flex items-center gap-1">
                            <Music className="w-3 h-3" />
                            יום הופעה
                          </span>
                        )}
                      </div>

                      {/* Day Activities */}
                      <div className="divide-y divide-gray-100">
                        {(["morning", "afternoon", "evening"] as const).map(
                          (timeOfDay) => {
                            const activity = day[timeOfDay];
                            if (!activity) return null;

                            const hebrewLabels: Record<string, string> = {
                              morning: "בוקר",
                              afternoon: "צהריים",
                              evening: "ערב",
                            };

                            return (
                              <div
                                key={timeOfDay}
                                className={`px-6 py-4 flex items-start gap-4 hover:bg-[#FFF200]/5 transition-colors group ${
                                  activity.type === "concert"
                                    ? "bg-[#FFF200]/5"
                                    : ""
                                }`}
                              >
                                <div
                                  className={`w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                    activity.type === "concert"
                                      ? "bg-[#0A0A0A]"
                                      : "bg-gray-100 group-hover:bg-[#FFF200] transition-colors"
                                  }`}
                                >
                                  <div
                                    className={
                                      activity.type === "concert"
                                        ? "text-[#FFF200]"
                                        : "text-[#0A0A0A]"
                                    }
                                  >
                                    {getTimeIcon(timeOfDay)}
                                  </div>
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs font-mono text-gray-500 uppercase">
                                      {hebrewLabels[timeOfDay]}
                                    </span>
                                    {activity.type === "concert" && (
                                      <span className="bg-[#FFF200] text-[#0A0A0A] text-[10px] font-bold px-1.5 py-0.5 uppercase">
                                        הופעה
                                      </span>
                                    )}
                                  </div>
                                  <p
                                    className={`text-sm ${
                                      activity.type === "concert"
                                        ? "font-bold text-[#0A0A0A]"
                                        : "text-gray-700"
                                    }`}
                                  >
                                    {activity.activity}
                                  </p>
                                  {"concert" in activity && activity.concert && (
                                    <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                                      <span className="flex items-center gap-1">
                                        <MapPin className="w-3 h-3" />
                                        {activity.concert.venue}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        {activity.concert.time}
                                      </span>
                                    </div>
                                  )}
                                </div>
                                <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                  {getActivityIcon(activity.type)}
                                </div>
                              </div>
                            );
                          }
                        )}
                      </div>

                      {/* Dining */}
                      {day.dining && (
                        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center gap-3">
                          <Utensils className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-gray-500">
                            ארוחת ערב מומלצת: {day.dining.activity}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* No Data */}
          {!generateMutation.isPending && sortedDays.length === 0 && (
            <div className="text-center py-20">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-semibold mb-2">לא נמצאה תכנית</h3>
              <p className="text-sm text-gray-500">חזור ללוח הבקרה ובחר טיול אחר</p>
              <button
                onClick={() => navigate("/dashboard")}
                className="btn-secondary mt-4 text-xs"
              >
                חזרה ללוח הבקרה
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
