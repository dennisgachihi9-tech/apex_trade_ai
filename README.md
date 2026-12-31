# APEX TRADER AI

A fresh browser-based APEX TRADER AI foundation. It is a research and decision-support dashboard, not an automated trading system.

## What is included
- Responsive React dashboard with a white/red institutional-style theme.
- Express backend that keeps the Twelve Data API key on the server.
- Market watchlist: seven major FX pairs plus XAU/USD and XAG/USD.
- Candle endpoints for 5m, 15m, 30m, 1h, 4h and 1d.
- API health check and cached Twelve Data candle requests.
- Preliminary trend/structure assessment. It is deliberately labelled preliminary; it is not a validated ICT strategy and does not generate entry/SL/TP yet.

## Run locally (on a computer, not Termux)
1. Install Node.js 20 or newer.
2. Extract this ZIP and open a terminal in the extracted folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and add your Twelve Data API key.
5. Run `npm run dev`.
6. Open `http://localhost:5173`.

## Deploy as a browser website
A simple deployment route is Render:
1. Create a private GitHub repository and upload these project files (do not upload `.env`).
2. Create a Render **Web Service** from that repository.
3. Build command: `npm install && npm run build`
4. Start command: `npm start`
5. Add `TWELVE_DATA_API_KEY` in Render's Environment settings. Add `NODE_ENV=production` if not already set.
6. Deploy. Render provides a public HTTPS website URL.

You can also import the ZIP into a browser-based coding workspace that supports Node.js, then run the same commands.

## Security
- Never paste the API key into frontend source files or public chat.
- Never commit `.env` to GitHub.
- If an API key has been exposed, rotate it in the provider dashboard.

## Next engineering stages
1. Validate and normalize provider data and handle market sessions/rate limits.
2. Implement explicit ICT definitions: swing points, displacement, FVG lifecycle, order-block qualification, BOS/CHoCH/MSS and liquidity sweeps.
3. Add higher-timeframe context and conflict handling.
4. Add risk model, entry/stop/target rules, and auditable explanations.
5. Build historical backtests with spread/slippage assumptions and out-of-sample validation before presenting performance statistics.
6. Add a multi-market scanner and monitored signal history.

No win-rate or accuracy claim is made until independently measured.
