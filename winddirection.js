const LOCATION = 'Wellington, New Zealand';
const LATITUDE = -41.2865;
const LONGITUDE = 174.7762;

const FORECAST_URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}` +
  '&current=wind_direction_10m&timezone=Pacific/Auckland';

async function fetchWindDirection() {
  const response = await fetch(FORECAST_URL);
  if (!response.ok) {
    throw new Error(`Open-Meteo API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

function printTable(current) {
  const row = {
    Location: LOCATION,
    'Observed Date Time': current.time,
    'Wind Direction': `${current.wind_direction_10m}°`,
  };
  console.table([row]);
}

async function main() {
  const data = await fetchWindDirection();
  printTable(data.current);
}

main().catch((error) => {
  console.error('Failed to fetch wind direction:', error.message);
  process.exitCode = 1;
});
