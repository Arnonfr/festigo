import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Navbar from "@/components/Navbar";
import {
  MapPin,
  Calendar,
  Trash2,
  ArrowRight,
  Plane,
  Music,
  DollarSign,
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

export default function MyTrips() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState<SavedTrip[]>([]);

  useEffect(() => {
    setTrips(getSavedTrips());
  }, []);

  const handleDelete = (tripId: string) => {
    if (confirm("האם אתה בטוח שברצונך למחוק את הטיול?")) {
      const next = trips.filter((t) => t.id !== tripId);
      localStorage.setItem(LS_TRIPS_KEY, JSON.stringify(next));
      setTrips(next);
    }
  };

  const concertCount = (trip: SavedTrip) => {
    if (!trip.itinerary) return 0;
    return Object.values(trip.itinerary).filter((d: any) => d.evening?.type === "concert").length;
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="mb-10">
            <span className="tag-yellow mb-4 inline-block">הטיולים שלי</span>
            <h1 className="editorial-heading text-4xl md:text-5xl text-[#0A0A0A] mt-3">
              טיולים שמורים
            </h1>
          </div>

          {trips.length === 0 && (
            <div className="border border-dashed border-gray-300 p-16 text-center">
              <Plane className="w-16 h-16 mx-auto mb-4 text-gray-200" />
              <h3 className="text-xl font-bold mb-2">אין טיולים שמורים עדיין</h3>
              <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
                עבור ללוח הבקרה, בחר אמנים, וחפש טיולי הופעות. כל טיול שתשמור יופיע כאן.
              </p>
              <button onClick={() => navigate("/dashboard")} className="btn-primary">
                מצא טיולים
              </button>
            </div>
          )}

          {trips.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.map((trip) => (
                <div
                  key={trip.id}
                  className="card-editorial group hover:shadow-lg transition-all duration-300"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="w-4 h-4 text-[#FFF200]" />
                          <h3 className="text-xl font-bold">{trip.destination}</h3>
                        </div>
                        <p className="text-sm text-gray-500">{trip.country}</p>
                      </div>
                      <button
                        onClick={() => handleDelete(trip.id)}
                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span className="font-mono">
                        {trip.startDate} — {trip.endDate}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-sm">
                        <Music className="w-4 h-4 text-[#0A0A0A]" />
                        <span>{concertCount(trip)} הופעות</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm">
                        <DollarSign className="w-4 h-4 text-[#0A0A0A]" />
                        <span className="font-mono">${trip.estimatedCost?.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-wider font-semibold text-green-600">
                        שמור
                      </span>
                      <button
                        onClick={() => {
                          const concerts = [] as any[];
                          if (trip.itinerary) {
                            Object.values(trip.itinerary).forEach((day: any) => {
                              if (day.evening?.concert) concerts.push(day.evening.concert);
                            });
                          }
                          navigate(
                            `/trip/new?city=${encodeURIComponent(trip.destination)}&country=${encodeURIComponent(trip.country || "")}&startDate=${trip.startDate}&endDate=${trip.endDate}&concerts=${encodeURIComponent(JSON.stringify(concerts))}`
                          );
                        }}
                        className="text-sm font-semibold text-[#0A0A0A] hover:text-[#FFF200] hover:bg-[#0A0A0A] px-3 py-1.5 border border-[#0A0A0A] transition-all flex items-center gap-1"
                      >
                        צפה בטיול
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
