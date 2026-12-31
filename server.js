
const express = require("express");

const app = express();
const PORT = process.env.PORT || 10000;
const API_KEY = process.env.TWELVE_DATA_API_KEY;

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "https://dennisgachihi9-tech.github.io");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

const MARKETS = [
  "EUR/USD", "GBP/USD", "USD/JPY",
  "USD/CHF", "AUD/USD", "NZD/USD",
  "USD/CAD", "XAU/USD", "XAG/USD"
];

const INTERVALS = [
  "5min", "15min", "30min", "1h", "4h", "1day"
];

app.get("/", (req, res) => {
  res.send("APEX TRADER AI API is running.");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    provider: "Twelve Data",
    apiKeyConfigured: Boolean(API_KEY),
    markets: MARKETS.length
  });
});

app.get("/api/markets", (req, res) => {
  res.json({ markets: MARKETS });
});

app.get("/api/candles", async (req, res) => {
  try {
    const { symbol, interval = "15min" } = req.query;

    if (!MARKETS.includes(symbol)) {
      return res.status(400).json({ error: "Invalid market" });
    }

    if (!INTERVALS.includes(interval)) {
      return res.status(400).json({ error: "Invalid timeframe" });
    }

    if (!API_KEY) {
      return res.status(500).json({ error: "API key not configured" });
    }

    const url = new URL("https://api.twelvedata.com/time_series");
    url.searchParams.set("symbol", symbol);
    url.searchParams.set("interval", interval);
    url.searchParams.set("outputsize", "200");
    url.searchParams.set("timezone", "UTC");
    url.searchParams.set("apikey", API_KEY);

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok || data.status === "error" || !data.values) {
      return res.status(502).json({
        error: data.message || "Market data unavailable"
      });
    }

    res.json({
      symbol,
      interval,
      dataSource: "LIVE",
      values: data.values.reverse()
    });
  } catch (error) {
    res.status(500).json({ error: "Unable to retrieve market data" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`APEX TRADER AI API running on port ${PORT}`);
});
