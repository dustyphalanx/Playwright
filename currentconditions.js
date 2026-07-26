const LOCATION = 'Wellington, New Zealand';
const LATITUDE = -41.2865;
const LONGITUDE = 174.7762;

const FORECAST_URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}` +
  '&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,dew_point_2m&timezone=Pacific/Auckland';

// WMO Weather interpretation codes, per Open-Meteo docs.
const WEATHER_DESCRIPTIONS = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail',
};

async function fetchCurrentConditions() {
  const response = await fetch(FORECAST_URL);
  if (!response.ok) {
    throw new Error(`Open-Meteo API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

function describeWeatherCode(code) {
  return WEATHER_DESCRIPTIONS[code] ?? `Unknown (code ${code})`;
}

function printTable(current) {
  const row = {
    Location: LOCATION,
    'Observed Date Time': current.time,
    'Weather Description': describeWeatherCode(current.weather_code),
    Temperature: `${current.temperature_2m}°C`,
    'Wind Speed': `${current.wind_speed_10m} km/h`,
    'Wind Direction': `${current.wind_direction_10m}°`,
    'Dew Point': `${current.dew_point_2m}°C`,
  };
  console.table([row]);
}

async function main() {
  const data = await fetchCurrentConditions();
  printTable(data.current);
}

main().catch((error) => {
  console.error('Failed to fetch current conditions:', error.message);
  process.exitCode = 1;
});


//confirming this is written to the new Testing branch not the main in git
