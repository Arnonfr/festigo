import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";

// Mock itinerary generator - creates realistic day-by-day plans
function generateItinerary(city: string, concerts: any[]) {
  const sortedConcerts = [...concerts].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const startDate = new Date(sortedConcerts[0].date);
  const endDate = new Date(sortedConcerts[sortedConcerts.length - 1].date);
  
  const tripStart = new Date(startDate);
  tripStart.setDate(tripStart.getDate() - 1);
  const tripEnd = new Date(endDate);
  tripEnd.setDate(tripEnd.getDate() + 1);

  const itinerary: Record<string, any> = {};
  const dayNames = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

  const citySuggestions: Record<string, any> = {
    "London": {
      morning: ["טיול בטאוור אוף לונדון", "ביקור במוזיאון הבריטי", "טיול בשוק קמדן", "ביקור בארמון בקינגהאם", "טיול בפארק הייד"],
      afternoon: ["צהריים בבורו מרקט", "ביקור בלונדון איי", "קנייות באוקספורד סטריט", "ביקור במוזיאון טייט מודרן", "טיול בנוטינג היל"],
      restaurants: ["Dishoom - מסעדה הודית מודרנית", "Borough Market - שוק אוכל", "Sketch - חוויה קולינרית ייחודית", "Padella - פסטה איטלקית"],
    },
    "Berlin": {
      morning: ["טיול בשער ברנדנבורג", "ביקור ברייכסטאג", "טיול באיסט סייד גלרי", "ביקור במוזיאון פרגמון", "טיול בפארק טירגרטן"],
      afternoon: ["צהריים במרקט האקשרה", "ביקור במוזיאון היהודי", "טיול ברחוב קורפירסטנדאם", "ביקור בברלין וול", "קנייות במיטה"],
      restaurants: ["Markthalle Neun - שוק אוכל", "Mustafas Gemuese Kebab - שווארמה אגדי", "Lokal - מטבח גרמני מודרני", "Katz Orange - אוכל אורגני"],
    },
    "Paris": {
      morning: ["טיול במגדל אייפל", "ביקור במוזיאון הלובר", "טיול בשאנז אליזה", "ביקור במונמארטר", "טיול בגני לוקסמבורג"],
      afternoon: ["צהריים בשוק לה אליגרי", "ביקור במוזיאון דאורסיי", "קפה בקפה דה פלור", "טיול לאורך נהר הסן", "קנייות בלה מארה"],
      restaurants: ["Le Comptoir du Pantheon - ביסטרו צרפתי", "LAs du Fallafel - הפלאפל הטוב בפריז", "Du Pain et des Idees - מאפים מעולים", "Breizh Cafe - קרפים גאליים"],
    },
    "New York": {
      morning: ["טיול בסנטרל פארק", "ביקור במוזיאון המטרופוליטן", "טיול בגשר ברוקלין", "ביקור באמפייר סטייט בילדינג", "טיול בטיימס סקוור"],
      afternoon: ["צהריים בשוק צלסי", "ביקור במוזיאון MoMA", "טיול בוראיט סטריט", "קפה בגריניץ וילג", "קנייות בסוהו"],
      restaurants: ["Joes Pizza - פיצה ניו יורקית", "Levain Bakery - עוגיות מפורסמות", "Shake Shack - המבורגרים", "Xian Famous Foods - נודלס סיניים"],
    },
    "Tel Aviv": {
      morning: ["טיול בשוק הכרמל", "ביקור במוזיאון בת ים", "טיול ביפו העתיקה", "ביקור בשדרות רוטשילד", "טיול בפארק הירקון"],
      afternoon: ["צהריים בשוק לוינסקי", "ביקור במוזיאון הבאוהאוס", "חוף הים בתל אביב", "טיול בשכונת נווה צדק", "קפה בדיזינגוף סנטר"],
      restaurants: ["M25 - סטייקים על האש", "HaSalon - חוויה קולינרית", "Port Said - מסעדה אורבנית", "Abu Hassan - חומוס יפואי"],
    },
    "Barcelona": {
      morning: ["טיול בסגרדה פמיליה", "ביקור בפארק גואל", "טיול בשדרות לה רמבלה", "ביקור בשוק לה בוקריה", "טיול ברובע הגותי"],
      afternoon: ["צהריים בשוק סנט קטרינה", "ביקור במוזיאון פיקאסו", "טיול בחוף ברצלונטה", "קפה בפלאסה ריאל", "קנייות באייקסמפלה"],
      restaurants: ["Tickets - טאפאס מודרני", "Bar Raval - טאפאס מסורתיים", "Disfrutar - חוויה גסטרונומית", "El Xampanyet - סנדרים ושמפניה"],
    },
    "Amsterdam": {
      morning: ["שייט בתעלות", "ביקור במוזיאון ואן גוך", "טיול בשוק אלברט קאיפ", "ביקור בבית אנה פרנק", "טיול בפארק וונדל"],
      afternoon: ["צהריים בשוק פורמט", "ביקור במוזיאון רייקס", "קנייות ברחוב קלברסטראט", "טיול ברובע הארונים", "ביקור במוזיאון היהודי"],
      restaurants: ["Foodhallen - שוק אוכל מקורה", "The Pantry - מטבח הולנדי", "Cafe de Reiger - ביסטרו אמסטרדמי", "Bolenius - אוכל מודרני"],
    },
    "Rome": {
      morning: ["ביקור בקולוסיאום", "טיול בפורום רומאנום", "ביקור במזרקת טרווי", "טיול בפיאצה נבונה", "ביקור בותיקן"],
      afternoon: ["צהריים בשוק קמפו די פיורי", "ביקור בפנתיאון", "גלידה בגוליטה", "טיול ברובע טרסטוורה", "קפה ברובע מונטי"],
      restaurants: ["Roscioli - פסטה ופיצה", "Trapizzino - רחוב איטלקי", "Da Enzo al 29 - רומאי מסורתי", "Gelato Giolitti - גלידריה אגדית"],
    },
    "Madrid": {
      morning: ["ביקור במוזיאון הפראדו", "טיול בפלאסה מאיור", "ביקור בארמון המלכותי", "טיול בפארק בואן רטירו", "שוק סן מיגל"],
      afternoon: ["צהריים בשוק סן אנטון", "ביקור במוזיאון ריינה סופיה", "טיול בגרן ויה", "קפה בפלאסה סנטה אנה", "קנייות בשאלבה"],
      restaurants: ["Mercado de San Miguel - שוק אוכל", "Bodega La Ardosa - טאפאס ויין", "StreetXO - אוכל אסייתי-ספרדי", "Chocolateria San Gines - צורוס"],
    },
    "Los Angeles": {
      morning: ["טיול בהוליווד בולבורד", "ביקור בשדרת הכוכבים", "טיול בגטי סנטר", "ביקור בגריפית אובזרבטורי", "חוף סנטה מוניקה"],
      afternoon: ["צהריים בשוק גרנד סנטרל", "ביקור במוזיאון לאקמה", "טיול ברודו דרייב", "קנייות במלרוז", "קפה בסילבר לייק"],
      restaurants: ["Grand Central Market - שוק אוכל", "In-N-Out Burger - המבורגרים", "Guerrilla Tacos - טאקוס", "Republique - ביסטרו צרפתי"],
    },
    "Toronto": {
      morning: ["טיול במגדל CN", "ביקור בשוק סנט לורנס", "טיול באי טורונטו", "ביקור במוזיאון רומנ", "טיול בקנזינגטון מרקט"],
      afternoon: ["צהריים בשוק סנט לורנס", "ביקור בגלריית אונטריו", "טיול בדיסטילרי דיסטריקט", "קפה בלסלייוויל", "קנייות ביונג סטריט"],
      restaurants: ["St. Lawrence Market - שוק אוכל", "Pai - תאילנדי צפוני", "Richmond Station - מטבח קנדי", "Seven Lives - טאקוס"],
    },
  };

  const suggestions = citySuggestions[city] || citySuggestions["London"];

  let currentDay = 0;
  for (let d = new Date(tripStart); d <= tripEnd; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];
    const dayConcerts = sortedConcerts.filter(c => c.date === dateStr);
    const isConcertDay = dayConcerts.length > 0;

    const morningIdx = currentDay % suggestions.morning.length;
    const afternoonIdx = (currentDay + 1) % suggestions.afternoon.length;
    const restaurantIdx = (currentDay + 2) % suggestions.restaurants.length;

    itinerary[dateStr] = {
      dayNumber: currentDay + 1,
      dayName: dayNames[d.getDay()],
      morning: { activity: suggestions.morning[morningIdx], type: "sightseeing" },
      afternoon: { activity: suggestions.afternoon[afternoonIdx], type: "sightseeing" },
      evening: isConcertDay
        ? {
            activity: `הופעה: ${dayConcerts[0].artistName} ב${dayConcerts[0].venue}`,
            type: "concert",
            concert: dayConcerts[0],
          }
        : { activity: suggestions.restaurants[restaurantIdx], type: "dining" },
      dining: { activity: suggestions.restaurants[restaurantIdx], type: "dining" },
    };

    currentDay++;
  }

  return {
    startDate: tripStart.toISOString().split('T')[0],
    endDate: tripEnd.toISOString().split('T')[0],
    itinerary,
  };
}

export const tripRouter = createRouter({
  generate: publicQuery
    .input(
      z.object({
        city: z.string(),
        concerts: z.array(z.any()),
      })
    )
    .mutation(async ({ input }) => {
      const { city, concerts } = input;
      const result = generateItinerary(city, concerts);
      return result;
    }),
});
