import { useEffect, useRef, useState, useCallback } from "react";
import { MapPin } from "lucide-react";

interface ConcertLocation {
  city: string;
  lat: number;
  lng: number;
  concerts: number;
}

interface DigitalGlobeProps {
  onCityClick?: (city: string, lat: number, lng: number) => void;
  selectedCity?: string | null;
}

const CONCERT_LOCATIONS: ConcertLocation[] = [
  { city: "London", lat: 51.5074, lng: -0.1278, concerts: 52 },
  { city: "New York", lat: 40.7128, lng: -74.006, concerts: 48 },
  { city: "Los Angeles", lat: 34.0522, lng: -118.2437, concerts: 42 },
  { city: "Berlin", lat: 52.52, lng: 13.405, concerts: 35 },
  { city: "Paris", lat: 48.8566, lng: 2.3522, concerts: 38 },
  { city: "Tokyo", lat: 35.6762, lng: 139.6503, concerts: 28 },
  { city: "Sydney", lat: -33.8688, lng: 151.2093, concerts: 22 },
  { city: "Sao Paulo", lat: -23.5505, lng: -46.6333, concerts: 20 },
  { city: "Barcelona", lat: 41.3851, lng: 2.1734, concerts: 25 },
  { city: "Amsterdam", lat: 52.3676, lng: 4.9041, concerts: 22 },
  { city: "Rome", lat: 41.9028, lng: 12.4964, concerts: 18 },
  { city: "Madrid", lat: 40.4168, lng: -3.7038, concerts: 24 },
  { city: "Toronto", lat: 43.6532, lng: -79.3832, concerts: 26 },
  { city: "Tel Aviv", lat: 32.0853, lng: 34.7818, concerts: 18 },
  { city: "Dublin", lat: 53.3498, lng: -6.2603, concerts: 20 },
  { city: "Chicago", lat: 41.8781, lng: -87.6298, concerts: 23 },
  { city: "Nashville", lat: 36.1627, lng: -86.7816, concerts: 19 },
  { city: "Seattle", lat: 47.6062, lng: -122.3321, concerts: 18 },
  { city: "Mexico City", lat: 19.4326, lng: -99.1332, concerts: 18 },
  { city: "Buenos Aires", lat: -34.6037, lng: -58.3816, concerts: 16 },
  { city: "Moscow", lat: 55.7558, lng: 37.6173, concerts: 14 },
  { city: "Dubai", lat: 25.2048, lng: 55.2708, concerts: 14 },
  { city: "Singapore", lat: 1.3521, lng: 103.8198, concerts: 16 },
  { city: "Bangkok", lat: 13.7563, lng: 100.5018, concerts: 14 },
  { city: "Mumbai", lat: 19.076, lng: 72.8777, concerts: 12 },
  { city: "Cape Town", lat: -33.9249, lng: 18.4241, concerts: 10 },
  { city: "Cairo", lat: 30.0444, lng: 31.2357, concerts: 9 },
  { city: "Reykjavik", lat: 64.1466, lng: -21.9426, concerts: 7 },
  { city: "Stockholm", lat: 59.3293, lng: 18.0686, concerts: 18 },
  { city: "Prague", lat: 50.0755, lng: 14.4378, concerts: 16 },
  { city: "Vienna", lat: 48.2082, lng: 16.3738, concerts: 15 },
  { city: "Copenhagen", lat: 55.6761, lng: 12.5683, concerts: 15 },
  { city: "Lisbon", lat: 38.7223, lng: -9.1393, concerts: 14 },
  { city: "Athens", lat: 37.9838, lng: 23.7275, concerts: 12 },
  { city: "Helsinki", lat: 60.1699, lng: 24.9384, concerts: 11 },
  { city: "Milan", lat: 45.4642, lng: 9.19, concerts: 20 },
  { city: "Zurich", lat: 47.3769, lng: 8.5417, concerts: 14 },
  { city: "Oslo", lat: 59.9139, lng: 10.7522, concerts: 12 },
  { city: "Warsaw", lat: 52.2297, lng: 21.0122, concerts: 14 },
  { city: "Budapest", lat: 47.4979, lng: 19.0402, concerts: 13 },
  { city: "San Francisco", lat: 37.7749, lng: -122.4194, concerts: 24 },
  { city: "Las Vegas", lat: 36.1699, lng: -115.1398, concerts: 22 },
  { city: "Miami", lat: 25.7617, lng: -80.1918, concerts: 18 },
  { city: "Boston", lat: 42.3601, lng: -71.0589, concerts: 20 },
  { city: "Denver", lat: 39.7392, lng: -104.9903, concerts: 15 },
  { city: "Vancouver", lat: 49.2827, lng: -123.1207, concerts: 16 },
  { city: "Montreal", lat: 45.5017, lng: -73.5673, concerts: 17 },
  { city: "Melbourne", lat: -37.8136, lng: 144.9631, concerts: 18 },
  { city: "Auckland", lat: -36.8485, lng: 174.7633, concerts: 12 },
  { city: "Seoul", lat: 37.5665, lng: 126.978, concerts: 20 },
  { city: "Jakarta", lat: -6.2088, lng: 106.8456, concerts: 11 },
  { city: "Manila", lat: 14.5995, lng: 120.9842, concerts: 9 },
  { city: "Istanbul", lat: 41.0082, lng: 28.9784, concerts: 14 },
  { city: "Jerusalem", lat: 31.7683, lng: 35.2137, concerts: 8 },
  { city: "Manchester", lat: 53.4808, lng: -2.2426, concerts: 18 },
  { city: "Glasgow", lat: 55.8642, lng: -4.2518, concerts: 15 },
  { city: "Edinburgh", lat: 55.9533, lng: -3.1883, concerts: 14 },
  { city: "Hamburg", lat: 53.5511, lng: 9.9937, concerts: 17 },
  { city: "Munich", lat: 48.1351, lng: 11.582, concerts: 16 },
  { city: "Frankfurt", lat: 50.1109, lng: 8.6821, concerts: 14 },
  { city: "Brussels", lat: 50.8476, lng: 4.3572, concerts: 13 },
  { city: "Rotterdam", lat: 51.9244, lng: 4.4777, concerts: 12 },
  { city: "Cardiff", lat: 51.4816, lng: -3.1791, concerts: 11 },
  { city: "Lyon", lat: 45.764, lng: 4.8357, concerts: 12 },
  { city: "Marseille", lat: 43.2965, lng: 5.3698, concerts: 11 },
  { city: "Gdansk", lat: 54.352, lng: 18.6466, concerts: 9 },
  { city: "Tallinn", lat: 59.437, lng: 24.7536, concerts: 8 },
  { city: "Riga", lat: 56.9496, lng: 24.1052, concerts: 8 },
  { city: "Santiago", lat: -33.4489, lng: -70.6693, concerts: 13 },
  { city: "Lima", lat: -12.0464, lng: -77.0428, concerts: 9 },
  { city: "Bogota", lat: 4.711, lng: -74.0721, concerts: 11 },
  { city: "Austin", lat: 30.2672, lng: -97.7431, concerts: 20 },
  { city: "Portland", lat: 45.5152, lng: -122.6784, concerts: 15 },
  { city: "Philadelphia", lat: 39.9526, lng: -75.1652, concerts: 17 },
  { city: "Atlanta", lat: 33.749, lng: -84.388, concerts: 18 },
  { city: "New Orleans", lat: 29.9511, lng: -90.0715, concerts: 15 },
  { city: "Phoenix", lat: 33.4484, lng: -112.074, concerts: 14 },
  { city: "San Diego", lat: 32.7157, lng: -117.1611, concerts: 16 },
  { city: "Rio de Janeiro", lat: -22.9068, lng: -43.1729, concerts: 14 },
  { city: "Caracas", lat: 10.4806, lng: -66.9036, concerts: 7 },
  { city: "Montevideo", lat: -34.9011, lng: -56.1645, concerts: 8 },
  { city: "Belfast", lat: 54.5973, lng: -5.9301, concerts: 12 },
  { city: "Liverpool", lat: 53.4084, lng: -2.9916, concerts: 15 },
  { city: "Birmingham", lat: 52.4862, lng: -1.8904, concerts: 16 },
  { city: "Leeds", lat: 53.8008, lng: -1.5491, concerts: 14 },
  { city: "Newcastle", lat: 54.9783, lng: -1.6178, concerts: 12 },
  { city: "Bristol", lat: 51.4545, lng: -2.5879, concerts: 13 },
  { city: "Brighton", lat: 50.8225, lng: -0.1372, concerts: 14 },
  { city: "Krakow", lat: 50.0647, lng: 19.945, concerts: 11 },
  { city: "Wroclaw", lat: 51.1079, lng: 17.0385, concerts: 10 },
  { city: "Bratislava", lat: 48.1486, lng: 17.1077, concerts: 9 },
  { city: "Ljubljana", lat: 46.0569, lng: 14.5058, concerts: 8 },
  { city: "Zagreb", lat: 45.815, lng: 15.9819, concerts: 9 },
  { city: "Belgrade", lat: 44.7866, lng: 20.4489, concerts: 8 },
  { city: "Bucharest", lat: 44.4268, lng: 26.1025, concerts: 10 },
  { city: "Sofia", lat: 42.6977, lng: 23.3219, concerts: 8 },
  { city: "Vilnius", lat: 54.6872, lng: 25.2797, concerts: 9 },
  { city: "Helsinki", lat: 60.1699, lng: 24.9384, concerts: 11 },
  { city: "Oslo", lat: 59.9139, lng: 10.7522, concerts: 12 },
  { city: "Bergen", lat: 60.3913, lng: 5.3221, concerts: 9 },
  { city: "Gothenburg", lat: 57.7089, lng: 11.9746, concerts: 12 },
  { city: "Malmo", lat: 55.605, lng: 13.0038, concerts: 10 },
  { city: "Cologne", lat: 50.9375, lng: 6.9603, concerts: 16 },
  { city: "Stuttgart", lat: 48.7758, lng: 9.1829, concerts: 14 },
  { city: "Dusseldorf", lat: 51.2277, lng: 6.7735, concerts: 14 },
  { city: "Dresden", lat: 51.0504, lng: 13.7373, concerts: 12 },
  { city: "Leipzig", lat: 51.3397, lng: 12.3731, concerts: 13 },
  { city: "Nuremberg", lat: 49.4521, lng: 11.0767, concerts: 11 },
  { city: "Hanover", lat: 52.3759, lng: 9.732, concerts: 10 },
  { city: "Bremen", lat: 53.0793, lng: 8.8017, concerts: 10 },
  { city: "Karlsruhe", lat: 49.0069, lng: 8.4037, concerts: 10 },
  { city: "Mannheim", lat: 49.4875, lng: 8.466, concerts: 11 },
  { city: "Strasbourg", lat: 48.5734, lng: 7.7521, concerts: 10 },
  { city: "Nantes", lat: 47.2184, lng: -1.5536, concerts: 10 },
  { city: "Bordeaux", lat: 44.8378, lng: -0.5792, concerts: 11 },
  { city: "Toulouse", lat: 43.6047, lng: 1.4442, concerts: 10 },
  { city: "Nice", lat: 43.7102, lng: 7.262, concerts: 11 },
  { city: "Lille", lat: 50.6292, lng: 3.0573, concerts: 10 },
  { city: "Santiago", lat: -33.4489, lng: -70.6693, concerts: 13 },
  { city: "Lima", lat: -12.0464, lng: -77.0428, concerts: 9 },
  { city: "Bogota", lat: 4.711, lng: -74.0721, concerts: 11 },
];

// Simplified continent outlines — just major landmass shapes
const CONTINENT_POINTS: [number, number][] = [
  // North America
  [60,-130],[55,-120],[50,-110],[45,-100],[40,-95],[35,-100],[30,-95],[25,-80],[30,-90],[35,-85],[40,-80],[45,-75],[48,-90],[42,-88],[38,-85],[35,-110],[33,-118],[45,-122],[49,-123],[52,-125],[55,-130],[60,-140],[65,-150],[70,-160],[72,-150],[70,-140],[65,-130],
  [50,-125],[48,-95],[42,-83],[38,-77],[35,-80],[32,-81],[30,-84],[28,-82],[26,-80],[24,-81],[22,-80],[20,-87],[18,-95],[16,-97],[15,-105],[14,-110],[22,-105],[28,-107],[34,-112],[40,-105],[45,-110],[50,-115],[55,-120],[58,-123],[62,-130],[65,-135],[68,-142],
  [30,-120],[35,-115],[38,-122],[40,-122],[42,-71],[44,-93],[46,-100],[48,-93],[50,-97],[44,-68],[46,-72],[48,-78],[50,-85],[52,-97],[54,-105],[56,-115],[58,-125],[60,-135],[62,-140],[64,-145],[66,-150],[68,-155],
  [35,-119],[37,-122],[39,-124],[41,-73],[43,-70],[45,-75],[33,-84],[36,-87],[30,-81],[28,-82],[26,-80],[30,-90],[35,-100],[40,-105],[42,-88],[38,-97],
  // South America
  [10,-75],[5,-80],[0,-80],[-5,-78],[-10,-75],[-15,-73],[-20,-70],[-25,-68],[-30,-65],[-35,-58],[-40,-62],[-45,-68],[-50,-70],[-35,-58],[-30,-55],[-25,-50],[-20,-45],[-15,-40],[-10,-35],[-5,-35],[0,-50],[5,-55],[8,-60],[5,-65],[0,-70],[-5,-75],[-10,-70],[-15,-65],[-20,-60],[-25,-55],[-30,-51],
  [-15,-75],[-20,-65],[-25,-60],[-30,-55],[-22,-48],[-15,-47],[-10,-50],[-5,-55],[0,-60],[5,-58],[10,-60],[12,-65],[8,-70],[5,-72],
  [-5,-45],[-10,-40],[-15,-38],[-20,-42],[-25,-48],[-30,-52],[-33,-58],[-35,-60],[-38,-58],[-40,-56],[-35,-50],[-30,-45],[-25,-42],[-20,-40],[-15,-42],[-10,-45],
  // Europe
  [60,5],[58,10],[56,15],[55,20],[54,25],[52,20],[50,15],[48,10],[46,5],[44,0],[42,5],[40,10],[38,15],[36,10],[38,5],[40,0],[42,-5],[44,-10],[46,-8],[48,-5],[50,0],[52,5],[54,10],[56,15],[58,20],[60,25],[62,30],[64,25],[66,20],[68,25],[70,30],[72,35],[70,40],[68,45],[66,50],[64,55],[62,60],[60,55],[58,50],[56,45],[54,40],[52,35],[50,30],[48,25],[46,20],[44,15],[42,10],[40,5],[38,0],[36,-5],[38,-10],[40,-8],[42,-5],
  [43,2],[45,5],[47,8],[49,12],[51,15],[53,18],[55,12],[57,10],[59,18],[57,25],[55,30],[53,25],[51,20],[49,16],[47,12],[45,8],[43,5],[41,2],[39,4],[37,6],
  [50,5],[52,10],[54,15],[52,20],[50,25],[48,30],[46,25],[44,20],[42,15],[40,10],[50,12],[48,18],[52,22],
  [35,25],[38,24],[40,22],[42,20],[44,18],[46,16],[48,14],[35,14],[36,16],[37,18],[38,20],[39,22],[40,24],[41,26],
  // Africa
  [35,-10],[30,0],[25,10],[20,15],[15,15],[10,10],[5,5],[0,10],[-5,15],[-10,20],[-15,25],[-20,30],[-25,30],[-30,25],[-35,20],[-30,15],[-25,10],[-20,5],[-15,0],[-10,-5],[-5,0],[0,5],[5,10],[10,15],[15,20],[20,15],[25,10],[30,5],[35,0],[35,-5],
  [0,20],[5,15],[10,10],[15,5],[20,0],[25,5],[30,10],[35,5],[30,15],[25,20],[20,25],[15,30],[10,25],[5,20],[0,15],[-5,10],[-10,15],[-15,20],[-20,25],[-25,22],[-30,18],[-28,25],[-22,30],[-18,28],[-15,32],[-20,35],[-25,32],[-28,28],[-30,22],
  [5,30],[10,32],[15,35],[20,38],[25,35],[30,32],[32,30],[30,28],[25,25],[20,22],[15,25],[10,28],[8,30],
  // Asia
  [35,30],[40,30],[45,35],[50,40],[55,45],[60,50],[65,55],[70,60],[65,70],[60,80],[55,90],[50,100],[45,110],[40,120],[35,130],[30,120],[25,110],[20,100],[15,105],[10,110],[5,100],[0,100],[-5,105],[-10,110],[0,120],[5,115],[10,110],[15,115],[20,110],[25,115],[30,115],[35,120],[40,125],[45,130],[50,135],[55,140],[60,145],[65,140],[70,135],[72,130],[70,125],[68,120],[66,115],[64,110],[62,105],[60,100],[58,95],[56,90],[54,85],[52,80],[50,75],[48,70],[46,65],[44,60],[42,55],[40,50],[38,45],[36,40],[34,35],
  [35,50],[40,55],[45,60],[50,65],[55,70],[60,75],[55,80],[50,85],[45,90],[40,95],[35,100],[30,105],[35,110],[40,115],[45,120],[50,125],[48,118],[42,112],[38,106],[35,100],
  [20,70],[25,75],[30,80],[35,85],[40,90],[45,85],[40,80],[35,75],[30,70],[25,65],[20,60],
  [15,75],[20,80],[25,85],[30,90],[35,95],[40,100],[38,95],[35,90],[32,85],[28,80],[24,75],[20,72],
  [5,100],[10,95],[15,100],[20,105],[25,110],[20,115],[15,110],[10,105],[5,102],[8,98],
  [35,130],[40,135],[45,140],[35,140],[30,135],[25,130],[20,125],[30,125],[35,130],
  // Australia
  [-15,130],[-20,135],[-25,140],[-30,145],[-35,150],[-30,155],[-25,150],[-20,145],[-15,140],[-20,135],[-25,130],[-30,135],[-35,140],[-33,135],[-28,138],[-25,142],[-22,145],[-28,148],[-32,152],[-35,148],[-33,144],[-30,140],[-27,136],[-24,132],
  [-18,122],[-22,125],[-26,128],[-30,131],[-34,134],[-30,137],[-26,134],[-22,131],[-18,128],
  // Japan
  [35,136],[38,140],[42,143],[45,145],[40,142],[38,138],[36,136],[34,134],
  // India
  [8,77],[12,77],[16,75],[20,73],[24,72],[28,77],[32,75],[28,70],[24,68],[20,70],[16,72],[12,74],[8,76],
  [10,70],[14,72],[18,74],[22,76],[26,78],[22,82],[18,84],[14,82],[10,80],
  // Middle East
  [25,45],[30,47],[35,50],[40,45],[42,40],[40,35],[38,30],[35,32],[32,35],[30,38],[28,42],[26,45],[30,48],[35,50],[38,48],[40,45],[42,42],
  [30,40],[35,42],[40,44],[38,46],[35,48],[32,46],[30,44],
  // SE Asia
  [1,104],[5,100],[10,103],[14,108],[18,110],[10,115],[5,110],[2,106],[8,102],[12,105],
];

function latLngToXY(
  lat: number,
  lng: number,
  radius: number,
  rotX: number,
  rotY: number
): { x: number; y: number; z: number; visible: boolean } {
  let phi = ((90 - lat) * Math.PI) / 180;
  let theta = ((lng + rotX) * Math.PI) / 180;

  let x = radius * Math.sin(phi) * Math.cos(theta);
  let z = radius * Math.sin(phi) * Math.sin(theta);
  let y = radius * Math.cos(phi);

  // Apply Y-axis rotation (tilt)
  const cosTilt = Math.cos(rotY);
  const sinTilt = Math.sin(rotY);
  const y2 = y * cosTilt - z * sinTilt;
  const z2 = y * sinTilt + z * cosTilt;
  y = y2;
  z = z2;

  return { x, y: -y, z, visible: z > -radius * 0.12 };
}

export default function DigitalGlobe({ onCityClick, selectedCity }: DigitalGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const rotRef = useRef({ x: 25, y: 0.25 });
  const dragRef = useRef({ startX: 0, startY: 0, startRotX: 0, startRotY: 0 });

  const getCanvasCoords = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / 2 / rect.width;
    const scaleY = canvas.height / 2 / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        const dpr = Math.min(window.devicePixelRatio || 2, 2);
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + "px";
        canvas.style.height = rect.height + "px";
        ctx.scale(dpr, dpr);
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      const w = canvas.width / (window.devicePixelRatio || 2);
      const h = canvas.height / (window.devicePixelRatio || 2);
      const radius = Math.min(w, h) * 0.78;
      const cx = w / 2;
      const cy = h / 2;

      const rotX = rotRef.current.x;
      const rotY = rotRef.current.y;

      ctx.clearRect(0, 0, w, h);

      // === SPACE BACKGROUND ===
      const bgGrad = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 2);
      bgGrad.addColorStop(0, "#0c1220");
      bgGrad.addColorStop(0.5, "#060a12");
      bgGrad.addColorStop(1, "#030508");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Stars
      ctx.save();
      for (let i = 0; i < 120; i++) {
        const sx = ((Math.sin(i * 127.1 + 311.7) * 0.5 + 0.5) * w * 1.5) % w;
        const sy = ((Math.sin(i * 269.5 + 183.3) * 0.5 + 0.5) * h * 1.5) % h;
        const starSize = (Math.sin(i * 73.3) * 0.5 + 0.5) * 1.5 + 0.3;
        const twinkle = Math.sin(Date.now() * 0.0015 + i * 0.7) * 0.4 + 0.6;
        ctx.fillStyle = `rgba(255,255,255,${0.2 * twinkle})`;
        ctx.beginPath();
        ctx.arc(sx, sy, starSize, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // === ATMOSPHERE GLOW (behind globe) ===
      const atmosGrad = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.25);
      atmosGrad.addColorStop(0, "rgba(100, 180, 255, 0.15)");
      atmosGrad.addColorStop(0.5, "rgba(80, 150, 255, 0.06)");
      atmosGrad.addColorStop(1, "rgba(60, 120, 255, 0)");
      ctx.fillStyle = atmosGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // === OCEAN SPHERE ===
      // Base ocean color
      const oceanGrad = ctx.createRadialGradient(
        cx - radius * 0.35,
        cy - radius * 0.25,
        0,
        cx,
        cy,
        radius
      );
      oceanGrad.addColorStop(0, "#1a3a5c");
      oceanGrad.addColorStop(0.4, "#0f2744");
      oceanGrad.addColorStop(0.8, "#0a1a2e");
      oceanGrad.addColorStop(1, "#050d18");
      ctx.fillStyle = oceanGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Ocean texture - subtle waves
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();
      for (let i = 0; i < 30; i++) {
        const wx = ((i * 37.3) % w);
        const wy = ((i * 53.7) % h);
        const waveW = 20 + (i % 3) * 15;
        ctx.strokeStyle = `rgba(100, 180, 255, ${0.03 + (i % 5) * 0.01})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx + waveW, wy + Math.sin(i) * 3);
        ctx.stroke();
      }
      ctx.restore();

      // === 3D SHADING ===
      // Light from top-left
      const shadeGrad = ctx.createRadialGradient(
        cx - radius * 0.4,
        cy - radius * 0.3,
        0,
        cx,
        cy,
        radius
      );
      shadeGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      shadeGrad.addColorStop(0.4, "rgba(255, 255, 255, 0.02)");
      shadeGrad.addColorStop(0.7, "rgba(0, 0, 0, 0.15)");
      shadeGrad.addColorStop(1, "rgba(0, 0, 0, 0.55)");
      ctx.fillStyle = shadeGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Specular highlight (sun reflection)
      const specGrad = ctx.createRadialGradient(
        cx - radius * 0.35,
        cy - radius * 0.25,
        0,
        cx - radius * 0.25,
        cy - radius * 0.15,
        radius * 0.6
      );
      specGrad.addColorStop(0, "rgba(255, 255, 255, 0.08)");
      specGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.02)");
      specGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = specGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // === GRID LINES ===
      // Latitude
      for (let lat = -75; lat <= 75; lat += 15) {
        ctx.beginPath();
        ctx.strokeStyle = lat === 0 ? "rgba(100, 180, 255, 0.1)" : "rgba(100, 180, 255, 0.04)";
        ctx.lineWidth = lat === 0 ? 0.8 : 0.4;
        let first = true;
        for (let lng = -180; lng <= 180; lng += 3) {
          const { x, y, visible } = latLngToXY(lat, lng, radius, rotX, rotY);
          if (visible) {
            if (first) { ctx.moveTo(cx + x, cy + y); first = false; }
            else { ctx.lineTo(cx + x, cy + y); }
          } else { first = true; }
        }
        ctx.stroke();
      }
      // Longitude
      for (let lng = -180; lng <= 180; lng += 30) {
        ctx.beginPath();
        ctx.strokeStyle = lng === 0 ? "rgba(100, 180, 255, 0.1)" : "rgba(100, 180, 255, 0.04)";
        ctx.lineWidth = lng === 0 ? 0.8 : 0.4;
        let first = true;
        for (let lat = -90; lat <= 90; lat += 3) {
          const { x, y, visible } = latLngToXY(lat, lng, radius, rotX, rotY);
          if (visible) {
            if (first) { ctx.moveTo(cx + x, cy + y); first = false; }
            else { ctx.lineTo(cx + x, cy + y); }
          } else { first = true; }
        }
        ctx.stroke();
      }

      // === CONTINENTS (larger, more visible dots) ===
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.99, 0, Math.PI * 2);
      ctx.clip();

      for (const [lat, lng] of CONTINENT_POINTS) {
        const { x, y, visible, z } = latLngToXY(lat, lng, radius * 0.98, rotX, rotY);
        if (!visible) continue;
        const distFromCenter = Math.sqrt(x * x + y * y);
        if (distFromCenter > radius) continue;

        // Depth-based size and brightness
        const depthFactor = 0.5 + (z / radius) * 0.5;
        const baseSize = 2.5 * depthFactor;

        // Draw continent dot
        ctx.beginPath();
        ctx.arc(cx + x, cy + y, baseSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(60, 100, 60, ${0.5 * depthFactor})`;
        ctx.fill();

        // Highlight on facing side
        if (z > radius * 0.2) {
          ctx.beginPath();
          ctx.arc(cx + x, cy + y, baseSize * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(80, 130, 70, ${0.3 * depthFactor})`;
          ctx.fill();
        }
      }
      ctx.restore();

      // === GLOBE OUTLINE ===
      ctx.strokeStyle = "rgba(100, 180, 255, 0.2)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Inner rim light
      ctx.strokeStyle = "rgba(150, 210, 255, 0.08)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
      ctx.stroke();

      // === CONCERT DOTS ===
      const time = Date.now() / 1000;

      for (const loc of CONCERT_LOCATIONS) {
        const { x, y, z, visible } = latLngToXY(loc.lat, loc.lng, radius, rotX, rotY);
        if (!visible) continue;

        const screenX = cx + x;
        const screenY = cy + y;

        const isSelected = selectedCity === loc.city;
        const isHovered = hoveredCity === loc.city;

        // Base dot size
        const baseSize = isSelected ? 6 : isHovered ? 5 : Math.max(2.5, 2 + loc.concerts * 0.06);
        const pulsePhase = (time + loc.lng * 0.05) % 2;
        const pulseAlpha = isSelected ? 0.9 : isHovered ? 0.7 : 0.4 + Math.sin(pulsePhase * Math.PI) * 0.2;
        const depthAlpha = 0.6 + (z / radius) * 0.4;

        // Glow for significant cities
        if (loc.concerts >= 15 || isSelected || isHovered) {
          const glowR = baseSize * (3 + Math.sin(pulsePhase * Math.PI) * 1.5);
          const glowGrad = ctx.createRadialGradient(
            screenX, screenY, 0,
            screenX, screenY, glowR
          );
          const alpha = (isSelected ? 0.6 : isHovered ? 0.45 : 0.2) * depthAlpha;
          glowGrad.addColorStop(0, `rgba(255,242,0,${alpha})`);
          glowGrad.addColorStop(0.4, `rgba(255,200,50,${alpha * 0.5})`);
          glowGrad.addColorStop(1, "rgba(255,242,0,0)");
          ctx.fillStyle = glowGrad;
          ctx.beginPath();
          ctx.arc(screenX, screenY, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Pulse ring for major cities
        if (loc.concerts >= 25 || isSelected) {
          const ringR = baseSize * (2.5 + Math.sin(pulsePhase * Math.PI) * 2);
          ctx.beginPath();
          ctx.arc(screenX, screenY, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,242,0,${0.15 * (1 - Math.sin(pulsePhase * Math.PI)) * depthAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // Main dot
        ctx.beginPath();
        ctx.arc(screenX, screenY, baseSize, 0, Math.PI * 2);
        if (isSelected) {
          ctx.fillStyle = "#FFF200";
        } else if (isHovered) {
          ctx.fillStyle = `rgba(255,242,0,${pulseAlpha * depthAlpha})`;
        } else {
          ctx.fillStyle = `rgba(255,230,100,${pulseAlpha * depthAlpha})`;
        }
        ctx.fill();

        // Highlight dot for depth
        if (z > radius * 0.3) {
          ctx.beginPath();
          ctx.arc(screenX - baseSize * 0.25, screenY - baseSize * 0.25, baseSize * 0.35, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${0.25 * depthAlpha})`;
          ctx.fill();
        }

        // Shadow for depth
        if (z < -radius * 0.1) {
          ctx.beginPath();
          ctx.arc(screenX + 1, screenY + 1, baseSize, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0,0,0,${0.2 * (1 - depthAlpha)})`;
          ctx.fill();
        }
      }

      // === OUTER ATMOSPHERE RIM ===
      const rimGrad = ctx.createRadialGradient(cx, cy, radius, cx, cy, radius + 4);
      rimGrad.addColorStop(0, "rgba(100, 180, 255, 0.3)");
      rimGrad.addColorStop(1, "rgba(100, 180, 255, 0)");
      ctx.strokeStyle = "rgba(100, 180, 255, 0.15)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [selectedCity, hoveredCity]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const coords = getCanvasCoords(e);
    const mx = coords.x;
    const my = coords.y;

    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const radius = Math.min(w, h) * 0.78;
    const cx = w / 2;
    const cy = h / 2;

    if (isDragging) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      rotRef.current.x = dragRef.current.startRotX - dx * 0.4;
      rotRef.current.y = Math.max(-1, Math.min(1, dragRef.current.startRotY - dy * 0.005));
      return;
    }

    const rotX = rotRef.current.x;
    const rotY = rotRef.current.y;

    let closest: { city: string; lat: number; lng: number; dist: number } | null = null;

    for (const loc of CONCERT_LOCATIONS) {
      const { x, y, visible } = latLngToXY(loc.lat, loc.lng, radius, rotX, rotY);
      if (!visible) continue;
      const screenX = cx + x;
      const screenY = cy + y;
      const dx = mx - screenX;
      const dy = my - screenY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 20 && (!closest || dist < closest.dist)) {
        closest = { city: loc.city, lat: loc.lat, lng: loc.lng, dist };
      }
    }

    setHoveredCity(closest?.city || null);
    setHoverPos({ x: mx, y: my });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startRotX: rotRef.current.x,
      startRotY: rotRef.current.y,
    };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleClick = () => {
    if (hoveredCity && !isDragging) {
      const loc = CONCERT_LOCATIONS.find((l) => l.city === hoveredCity);
      if (loc && onCityClick) {
        onCityClick(loc.city, loc.lat, loc.lng);
      }
    }
  };

  return (
    <div className="relative w-full aspect-square max-w-[500px] mx-auto">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{
          cursor: isDragging ? "grabbing" : hoveredCity ? "pointer" : "grab",
        }}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          setHoveredCity(null);
          setIsDragging(false);
        }}
        onClick={handleClick}
      />
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 pointer-events-none opacity-50">
        גרור כדי לסובב • לחץ על עיר לפרטים
      </div>
      {hoveredCity && (
        <div
          className="absolute pointer-events-none z-10 bg-[#0A0A0A]/90 border border-[#FFF200] px-3 py-2 shadow-lg backdrop-blur-sm"
          style={{
            left: Math.min(hoverPos.x / (window.devicePixelRatio || 2) + 15, 350),
            top: Math.max(hoverPos.y / (window.devicePixelRatio || 2) - 45, 10),
          }}
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 text-[#FFF200]" />
            <span className="text-xs font-bold text-white">{hoveredCity}</span>
          </div>
          <span className="text-[10px] text-gray-400">
            {CONCERT_LOCATIONS.find((l) => l.city === hoveredCity)?.concerts || 0} הופעות
          </span>
        </div>
      )}
    </div>
  );
}
