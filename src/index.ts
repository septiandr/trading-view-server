import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cmcRouter from './routes/cmc';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// CoinMarketCap routes following category structure
app.use('/cmc', cmcRouter);

app.get('/tv/config', (_req, res) => {
  res.json({
    supports_search: true,
    supports_group_request: false,
    supports_marks: false,
    supports_timescale_marks: false,
    supports_time: true,
    supported_resolutions: ['1', '5', '15', '30', '60', '240', '1D', '1W', '1M'],
    exchanges: [{ value: 'BINANCE', name: 'Binance', desc: 'Crypto' }],
    symbols_types: [{ name: 'crypto', value: 'crypto' }],
  });
});

app.get('/tv/symbols', (req, res) => {
  const symbol = String(req.query.symbol || 'BTCUSDT');
  res.json({
    name: symbol,
    ticker: symbol,
    description: symbol,
    type: 'crypto',
    session: '24x7',
    exchange: 'BINANCE',
    minmov: 1,
    pricescale: 100,
    has_intraday: true,
    supported_resolutions: ['1', '5', '15', '60', '240', '1D'],
  });
});

app.get('/tv/history', (req, res) => {
  const symbol = String(req.query.symbol || 'BTCUSDT');
  const resolution = String(req.query.resolution || '60');
  const from = Number(req.query.from || 0);
  const to = Number(req.query.to || Math.floor(Date.now() / 1000));

  const candles = { t: [] as number[], o: [] as number[], h: [] as number[], l: [] as number[], c: [] as number[], v: [] as number[] };

  res.json({ s: candles.t.length ? 'ok' : 'no_data', ...candles, nextTime: to });
});

app.get('/tv/time', (_req, res) => {
  res.json(Math.floor(Date.now() / 1000));
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});