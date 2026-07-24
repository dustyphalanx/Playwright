const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=aud&order=market_cap_desc&per_page=5&page=1';

async function fetchTopCoins() {
  const response = await fetch(COINGECKO_URL);
  if (!response.ok) {
    throw new Error(`CoinGecko API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

function formatPrice(value) {
  return `A$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatChange(value) {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

function printTable(coins) {
  const rows = coins.map((coin) => ({
    Name: coin.name,
    Price: formatPrice(coin.current_price),
    '24h Change': formatChange(coin.price_change_percentage_24h),
  }));
  console.table(rows);
}

async function main() {
  const coins = await fetchTopCoins();
  printTable(coins);
}

main().catch((error) => {
  console.error('Failed to fetch crypto prices:', error.message);
  process.exitCode = 1;
});
