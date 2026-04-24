import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";
import { useSpotify } from "@/hooks/useSpotify";
import Navbar from "@/components/Navbar";
import DigitalGlobe from "@/components/DigitalGlobe";
import {
  Search, Plus, X, Music, MapPin, Calendar, ArrowRight, Sparkles,
  Loader2, Plane, RefreshCw, Globe, Headphones, Radio,
} from "lucide-react";

const LS_ARTISTS_KEY = "festigo_user_artists";

function getSavedArtists(): number[] {
  try { return JSON.parse(localStorage.getItem(LS_ARTISTS_KEY) || "[]"); }
  catch { return []; }
}
function saveArtists(ids: number[]) {
  localStorage.setItem(LS_ARTISTS_KEY, JSON.stringify(ids));
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { initiateAuth, handleCallback } = useSpotify();
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [savedArtistIds, setSavedArtistIds] = useState<number[]>(getSavedArtists);
  const [autoScanned, setAutoScanned] = useState(false);
  const [lastScraperResult, setLastScraperResult] = useState<any>(null);
  const [globeCity, setGlobeCity] = useState<string | null>(null);
  const [showRadiusResults, setShowRadiusResults] = useState(false);
  const [spotifyConnected, setSpotifyConnected] = useState(false);
  const hasScraped = useRef(false);

  const { data: allArtists } = trpc.artist.list.useQuery();
  const { data: scraperStatus } = trpc.scraper.status.useQuery();
  const scraperMutation = trpc.scraper.run.useMutation({
    onSuccess: (data) => setLastScraperResult(data),
  });
  const radiusMutation = trpc.radius.findNearby.useMutation();

  const userArtists = allArtists
    ? savedArtistIds.map((id) => allArtists.find((a) => a.id === id)).filter(Boolean).map((a) => ({
        artistId: a!.id, name: a!.name, imageUrl: a!.imageUrl, genre: a!.genre, popularity: a!.popularity,
      }))
    : [];

  const {
    data: concentrations,
    isLoading: scanning,
  } = trpc.concert.findConcentrations.useQuery(
    { artistIds: savedArtistIds },
    { enabled: savedArtistIds.length > 0 && autoScanned }
  );

  useEffect(() => {
    if (!hasScraped.current) {
      hasScraped.current = true;
      scraperMutation.mutate({ demoMode: false }, { onSuccess: (data) => setLastScraperResult(data) });
    }
  }, []);

  useEffect(() => {
    if (savedArtistIds.length > 0) setAutoScanned(true);
  }, [savedArtistIds.join(",")]);

  const handleAddArtist = (artistId: number) => {
    const next = [...savedArtistIds, artistId];
    setSavedArtistIds(next);
    saveArtists(next);
  };
  const handleRemoveArtist = (artistId: number) => {
    const next = savedArtistIds.filter((id) => id !== artistId);
    setSavedArtistIds(next);
    saveArtists(next);
  };

  const handleGlobeCityClick = (city: string, lat: number, lng: number) => {
    setGlobeCity(city);
    radiusMutation.mutate({ lat, lng, radiusKm: 500 });
    setShowRadiusResults(true);
  };

  // Handle Spotify callback
  useEffect(() => {
    const url = new URL(window.location.href);
    const code = url.searchParams.get("code");
    if (code) {
      handleCallback(code).then((result) => {
        if (result && result.matched.length > 0) {
          const newIds = result.matched.map((a: any) => a.id).filter((id: number) => !savedArtistIds.includes(id));
          if (newIds.length > 0) {
            const next = [...savedArtistIds, ...newIds];
            setSavedArtistIds(next);
            saveArtists(next);
            setSpotifyConnected(true);
          }
        }
      });
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const filteredArtists = allArtists?.filter(
    (a) => a.name.toLowerCase().includes(searchQuery.toLowerCase()) && !savedArtistIds.includes(a.id)
  );
  const isArtistSelected = (artistId: number) => savedArtistIds.includes(artistId);

  const radiusConcentrations = radiusMutation.data?.concentrations || [];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Header */}
          <div className="mb-10">
            <span className="tag-yellow mb-4 inline-block">לוח בקרה</span>
            <h1 className="editorial-heading text-4xl md:text-5xl text-[#0A0A0A] mt-3">
              מצא את הטיול המושלם
            </h1>
          </div>

          {/* Status bar */}
          <div className="border border-[#0A0A0A] p-4 mb-8 bg-gray-50 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-sm"><Globe className="w-4 h-4" /><span>{scraperStatus?.totalConcerts || 0} הופעות</span></div>
            <div className="flex items-center gap-2 text-sm"><Music className="w-4 h-4" /><span>{scraperStatus?.totalArtists || 0} אמנים</span></div>
            <div className="flex items-center gap-2 text-sm"><MapPin className="w-4 h-4" /><span>{(scraperStatus?.sources || []).length} ערים</span></div>
            {lastScraperResult && (
              <span className={`px-2 py-0.5 text-xs font-bold ${lastScraperResult.source?.includes("live") ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                {lastScraperResult.source?.includes("live") ? "LIVE API" : "Demo"}
              </span>
            )}
            {scraperMutation.isPending && <div className="flex items-center gap-2 text-sm"><RefreshCw className="w-4 h-4 animate-spin" />מבצע חיפוש חי...</div>}
          </div>

          {/* TWO COLUMN: Globe + Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            {/* Globe */}
            <div className="border border-[#0A0A0A] p-6 bg-[#0A0A0A] relative">
              <div className="absolute top-4 right-4 z-10">
                <span className="tag-yellow flex items-center gap-1"><Radio className="w-3 h-3" />גלובוס חי</span>
              </div>
              <DigitalGlobe onCityClick={handleGlobeCityClick} selectedCity={globeCity} />
              <p className="text-center text-xs text-gray-500 mt-3">
                לחץ על נקודה כדי לראות הופעות באזור
              </p>
            </div>

            {/* Controls */}
            <div className="space-y-6">
              {/* Spotify Connect */}
              <div className="border-2 border-[#1DB954] p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#1DB954]" />
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1DB954] flex items-center justify-center flex-shrink-0">
                    <Headphones className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="editorial-subheading text-lg mb-1">
                      {spotifyConnected ? "Spotify מחובר!" : "חבר את Spotify"}
                    </h3>
                    <p className="text-sm text-[#6B6B6B] mb-4">
                      {spotifyConnected
                        ? "האמנים מהספוטיפיי שלך נטענו אוטומטית לרשימה."
                        : "יבוא אוטומטי של 50 האמנים האהובים עליך מ-Spotify. ללא צורך בהגדרה ידנית."}
                    </p>
                    {!spotifyConnected ? (
                      <button onClick={initiateAuth} className="inline-flex items-center gap-2 bg-[#1DB954] text-white px-6 py-3 font-bold text-sm hover:bg-[#1ed760] transition-colors">
                        <Headphones className="w-4 h-4" />
                        התחבר ל-Spotify
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 text-[#1DB954] font-semibold text-sm">
                        <span className="w-2 h-2 bg-[#1DB954] rounded-full animate-pulse" />
                        מחובר - {savedArtistIds.length} אמנים ברשימה
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Artist Manager */}
              <div className="border border-[#0A0A0A] p-6">
                <h2 className="editorial-subheading text-lg mb-4 flex items-center gap-2">
                  <Music className="w-5 h-5" /> האמנים שלי
                </h2>

                <form onSubmit={(e) => { e.preventDefault(); setShowResults(true); }} className="mb-4">
                  <div className="relative">
                    <input
                      type="text" value={searchQuery}
                      onChange={(e) => { setSearchQuery(e.target.value); setShowResults(e.target.value.length > 0); }}
                      placeholder="חפש אמן..."
                      className="w-full border border-[#0A0A0A] px-4 py-3 pr-10 text-sm focus:outline-none focus:bg-[#FFF200]/5"
                    />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </form>

                {showResults && searchQuery && (
                  <div className="border border-[#0A0A0A] border-t-0 mb-4 max-h-48 overflow-y-auto">
                    {filteredArtists && filteredArtists.length > 0 ? filteredArtists.map((artist) => (
                      <div key={artist.id} className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 border-b border-gray-100 last:border-0">
                        <span className="text-sm">{artist.name}</span>
                        <button onClick={() => handleAddArtist(artist.id)} className="w-6 h-6 bg-[#0A0A0A] flex items-center justify-center hover:bg-[#FFF200] transition-colors group">
                          <Plus className="w-3.5 h-3.5 text-white group-hover:text-[#0A0A0A]" />
                        </button>
                      </div>
                    )) : <div className="px-4 py-3 text-sm text-gray-500">לא נמצאו תוצאות</div>}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {allArtists?.slice(0, 16).map((artist) => (
                    <button key={artist.id} onClick={() => { if (!isArtistSelected(artist.id)) handleAddArtist(artist.id); }} disabled={isArtistSelected(artist.id)}
                      className={`text-xs px-2 py-1 border transition-colors ${isArtistSelected(artist.id) ? "border-[#FFF200] bg-[#FFF200] text-[#0A0A0A]" : "border-gray-300 hover:border-[#0A0A0A] hover:bg-[#FFF200]/10"}`}>
                      {isArtistSelected(artist.id) ? "✓ " : "+ "}{artist.name}
                    </button>
                  ))}
                </div>

                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {userArtists.length > 0 ? userArtists.map((ua) => (
                    <div key={ua.artistId} className="flex items-center justify-between bg-gray-50 border border-gray-200 px-3 py-2 group hover:border-[#0A0A0A] transition-colors">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-[#0A0A0A] rounded-full flex items-center justify-center">
                          <Music className="w-2.5 h-2.5 text-[#FFF200]" />
                        </div>
                        <span className="text-sm font-medium">{ua.name}</span>
                      </div>
                      <button onClick={() => handleRemoveArtist(ua.artistId)} className="w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )) : <div className="text-center py-4 text-gray-400 text-xs">אין אמנים נבחרים</div>}
                </div>
              </div>
            </div>
          </div>

          {/* Radius Search Results from Globe */}
          {showRadiusResults && radiusMutation.data && (
            <div className="mb-10 border-2 border-[#FFF200] p-6 bg-[#FFF200]/5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="editorial-subheading text-xl flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#FFF200]" />
                  הופעות קרובות ל{globeCity}
                </h2>
                <button onClick={() => setShowRadiusResults(false)} className="text-xs text-gray-500 hover:text-[#0A0A0A]">סגור</button>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                נמצאו {radiusMutation.data.totalNearby} הופעות ב-{radiusMutation.data.uniqueCities} ערים קרובות
              </p>

              {radiusConcentrations.length > 0 && (
                <div className="space-y-3">
                  {radiusConcentrations.slice(0, 5).map((conc: any, i: number) => (
                    <div key={i} className="card-editorial group hover:shadow-lg transition-all">
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-[#FFF200]" />
                            <h3 className="text-lg font-bold">{conc.city}</h3>
                            <span className="text-xs text-gray-500">{Math.round(conc.avgDistance)} ק"מ</span>
                          </div>
                          <button onClick={() => navigate(`/trip/new?city=${encodeURIComponent(conc.city)}&concerts=${encodeURIComponent(JSON.stringify(conc.concerts))}`)} className="btn-primary py-2 px-3 text-xs flex items-center gap-1">
                            צפה בטיול <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {conc.concerts.slice(0, 5).map((c: any, j: number) => (
                            <span key={j} className="text-xs bg-gray-100 border border-gray-200 px-2 py-1">{c.artistName} - {c.date}</span>
                          ))}
                          {conc.concerts.length > 5 && <span className="text-xs text-gray-500">+{conc.concerts.length - 5}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Auto-scan Results */}
          <div className="border border-[#0A0A0A] p-8 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5" />
              <h2 className="editorial-subheading text-2xl">
                {scanning ? "מחפש טיולים..." : concentrations ? `נמצאו ${concentrations.length} ריכוזים` : "טיולי הופעות אוטומטיים"}
              </h2>
              {scanning && <Loader2 className="w-5 h-5 animate-spin text-[#FFF200]" />}
            </div>
          </div>

          {concentrations && concentrations.length > 0 && (
            <div className="space-y-4 mb-10">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">נמצאו {concentrations.length} ריכוז{concentrations.length > 1 ? "ים" : ""}</h3>
                <span className="text-xs text-gray-500">ריכוז = 2+ אמנים באותו אזור תוך 14 יום</span>
              </div>

              {concentrations.map((conc, i) => (
                <div key={i} className="card-editorial group hover:shadow-lg transition-all duration-300">
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-4 h-4 text-[#FFF200]" />
                          <h3 className="text-2xl font-bold">{conc.city}</h3>
                          <span className="text-sm text-gray-500">{conc.country}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>{conc.startDate} — {conc.endDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-xs text-gray-500 uppercase">מחיר משוער</div>
                          <div className="font-mono text-lg font-bold">${conc.totalPriceEstimate?.toLocaleString()}</div>
                        </div>
                        <button onClick={() => navigate(`/trip/new?city=${encodeURIComponent(conc.city)}&country=${encodeURIComponent(conc.country)}&startDate=${conc.startDate}&endDate=${conc.endDate}&concerts=${encodeURIComponent(JSON.stringify(conc.concerts))}`)} className="btn-primary py-2.5 px-4 text-xs flex items-center gap-1">
                          צפה בטיול <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {conc.concerts.map((concert: any, j: number) => (
                        <div key={j} className="flex items-center justify-between bg-gray-50 border border-gray-100 px-4 py-3 hover:border-[#0A0A0A] transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#0A0A0A] rounded-full flex items-center justify-center flex-shrink-0">
                              <Music className="w-3.5 h-3.5 text-[#FFF200]" />
                            </div>
                            <div>
                              <div className="font-semibold text-sm">{concert.artistName}</div>
                              <div className="text-xs text-gray-500">{concert.venue} • {concert.date} • {concert.time}</div>
                            </div>
                          </div>
                          <div className="text-xs font-mono text-gray-400">{concert.city}</div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Plane className="w-3.5 h-3.5" />
                        <span>{conc.artistCount} אמנים ב{conc.city}</span>
                      </div>
                      <button onClick={() => navigate(`/trip/new?city=${encodeURIComponent(conc.city)}&country=${encodeURIComponent(conc.country)}&startDate=${conc.startDate}&endDate=${conc.endDate}&concerts=${encodeURIComponent(JSON.stringify(conc.concerts))}`)} className="text-xs font-semibold text-[#0A0A0A] hover:text-[#FFF200] hover:bg-[#0A0A0A] px-3 py-1.5 border border-[#0A0A0A] transition-all">
                        צפה ביומן המלא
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
