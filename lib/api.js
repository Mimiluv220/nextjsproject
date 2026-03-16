/**
 * ──────────────────────────────────────────────
 * api.js – Centralised API helper functions
 *
 * This file holds every data-fetching function and
 * static data array used across the Travel Explorer app.
 *
 * APIs used:
 *  1. REST Countries  (https://restcountries.com/v3.1)
 *  2. OpenWeather     (https://api.openweathermap.org/data/2.5)
 *  3. Curated list    (stand-in for Booking.com / RapidAPI)
 * ──────────────────────────────────────────────
 */

// ──────────────────────────────────────────────
// 1. REST Countries API
//    Base URL: https://restcountries.com/v3.1
//    Endpoints used: /all, /name/{name}
//    API Key: NOT required
// ──────────────────────────────────────────────
const REST_COUNTRIES_BASE = "https://restcountries.com/v3.1";

/**
 * fetchCountries()
 * Fetches ALL countries from the REST Countries API.
 * We request only the fields we need (name, capital, region, cca3, flags, population)
 * to keep the response payload small.
 *
 * @returns {Array} – array of country objects, or [] on failure
 */
export const fetchCountries = async () => {
  try {
    const res = await fetch(
      `${REST_COUNTRIES_BASE}/all?fields=name,capital,region,cca3,flags,population`
    );
    const data = await res.json();

    // The API may return an error object instead of an array – guard against that
    if (!Array.isArray(data)) {
      console.warn("fetchCountries returned unexpected data:", data);
      return [];
    }
    return data;
  } catch (err) {
    console.error(err);
    return [];
  }
};

/**
 * fetchCountryByName(name)
 * Fetches full details for a single country by its common name.
 * Uses ?fullText=true so only exact matches are returned.
 *
 * @param  {string} name – the country's common name, e.g. "Japan"
 * @returns {Object|null} – the first matching country object, or null
 */
export const fetchCountryByName = async (name) => {
  try {
    const res = await fetch(`${REST_COUNTRIES_BASE}/name/${name}?fullText=true`);
    const data = await res.json();
    return data[0] || null;
  } catch (err) {
    console.error(err);
    return null;
  }
};

// ──────────────────────────────────────────────
// 2. OpenWeather API
//    Base URL: https://api.openweathermap.org/data/2.5
//    Endpoints used:
//      /weather?q={city}&appid={KEY}&units=metric
//      /forecast?q={city}&appid={KEY}&units=metric
//    API Key: REQUIRED – set NEXT_PUBLIC_OPENWEATHER_KEY in .env.local
// ──────────────────────────────────────────────
const WEATHER_BASE = "https://api.openweathermap.org/data/2.5";

// Read the API key from environment variables (exposed to the browser via NEXT_PUBLIC_ prefix)
const WEATHER_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_KEY || "";

/**
 * fetchWeather(city)
 * Gets the CURRENT weather for a given city.
 * Returns temperature in Celsius (units=metric).
 *
 * @param  {string} city – city name, e.g. "London"
 * @returns {Object|null} – OpenWeather response object, or null on failure
 */
export const fetchWeather = async (city) => {
  try {
    const res = await fetch(
      `${WEATHER_BASE}/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_KEY}&units=metric`
    );
    if (!res.ok) throw new Error(`Weather API error: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

/**
 * fetchForecast(city)
 * Gets the 5-day / 3-hour FORECAST for a given city.
 * The response contains a `list` array with forecast entries.
 *
 * @param  {string} city – city name, e.g. "London"
 * @returns {Object|null} – OpenWeather forecast object, or null on failure
 */
export const fetchForecast = async (city) => {
  try {
    const res = await fetch(
      `${WEATHER_BASE}/forecast?q=${encodeURIComponent(city)}&appid=${WEATHER_KEY}&units=metric`
    );
    if (!res.ok) throw new Error(`Forecast API error: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
};

// ──────────────────────────────────────────────
// 3. Curated Attractions Data
//    This is a hardcoded array that acts as a stand-in
//    for the Booking.com Travel API (available via RapidAPI,
//    requires a paid subscription).
//    Each object has: id, name, city, country, region,
//    description, image path, and rating.
//    You can swap this for a live API call later.
// ──────────────────────────────────────────────
export const ATTRACTIONS_DATA = [
  {
    id: 1,
    name: "Eiffel Tower",
    city: "Paris",
    country: "France",
    region: "Europe",
    description:
      "Iconic iron lattice tower on the Champ de Mars, built in 1889. Standing 330 m tall, it is the most-visited paid monument in the world.",
    image: "/image/eiffel.png",
    rating: 4.7,
  },
  {
    id: 2,
    name: "Great Wall of China",
    city: "Beijing",
    country: "China",
    region: "Asia",
    description:
      "A series of fortifications stretching over 13,000 miles. Built across centuries to protect Chinese states from invasions.",
    image: "/image/greatwall.png",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Taj Mahal",
    city: "Agra",
    country: "India",
    region: "Asia",
    description:
      "A stunning ivory-white marble mausoleum commissioned in 1631 by Mughal emperor Shah Jahan. A UNESCO World Heritage Site.",
    image: "/image/tajmahal.png",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Machu Picchu",
    city: "Cusco Region",
    country: "Peru",
    region: "South America",
    description:
      "15th-century Inca citadel set high in the Andes Mountains. One of the New Seven Wonders of the World.",
    image: "/image/machupicchu.png",
    rating: 4.8,
  },
  {
    id: 5,
    name: "Colosseum",
    city: "Rome",
    country: "Italy",
    region: "Europe",
    description:
      "An ancient amphitheatre in the centre of Rome, built in AD 70-80. The largest ever built, it could hold up to 80,000 spectators.",
    image: "/image/colosseum.png",
    rating: 4.7,
  },
  {
    id: 6,
    name: "Christ the Redeemer",
    city: "Rio de Janeiro",
    country: "Brazil",
    region: "South America",
    description:
      "An Art Deco statue of Jesus Christ atop Mount Corcovado, standing 30 m tall with arms stretching 28 m wide.",
    image: "/image/brazil.jpg",
    rating: 4.6,
  },
  {
    id: 7,
    name: "Sydney Opera House",
    city: "Sydney",
    country: "Australia",
    region: "Oceania",
    description:
      "A multi-venue performing arts centre with distinctive sail-shaped shells. A UNESCO World Heritage Site opened in 1973.",
    image: "/image/australia.jpg",
    rating: 4.7,
  },
  {
    id: 8,
    name: "Mount Fuji",
    city: "Honshu",
    country: "Japan",
    region: "Asia",
    description:
      "Japan's tallest peak at 3,776 m. An active stratovolcano and cultural icon, attracting climbers and artists alike.",
    image: "/image/japan.jpg",
    rating: 4.8,
  },
  {
    id: 9,
    name: "Petra",
    city: "Ma'an",
    country: "Jordan",
    region: "Middle East",
    description:
      "An archaeological city famous for its rock-cut architecture and water conduit system, established around 312 BC.",
    image: "/image/petra.png",
    rating: 4.8,
  },
];
