import express from 'express';
import { getCryptoListingsLatest, getCryptoQuotesLatest, getCryptoInfo, getCryptoMap } from '../services/cryptocurrency';
import { getGlobalMetricsLatest } from '../services/globalMetrics';
import { priceConversion } from '../services/tools';
import { getFiatMap } from '../services/fiat';

const router = express.Router();

function sendError(res: express.Response, error: any) {
  const status = error?.response?.status ?? 500;
  const payload = error?.response?.data ?? { message: error?.message ?? 'Unknown error' };
  res.status(status).json(payload);
}

// /cryptocurrency/listings/latest
router.get('/cryptocurrency/listings/latest', async (req, res) => {
  try {
    const start = req.query.start ? Number(req.query.start) : undefined;
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const convert = req.query.convert ? String(req.query.convert) : undefined;
    const data = await getCryptoListingsLatest({ start, limit, convert });
    res.json(data);
  } catch (error) {
    sendError(res, error);
  }
});

// /cryptocurrency/quotes/latest
router.get('/cryptocurrency/quotes/latest', async (req, res) => {
  try {
    const symbol = req.query.symbol ? String(req.query.symbol) : undefined; // comma-separated
    const convert = req.query.convert ? String(req.query.convert) : undefined;
    const data = await getCryptoQuotesLatest({ symbol, convert });
    res.json(data);
  } catch (error) {
    sendError(res, error);
  }
});

// /cryptocurrency/info
router.get('/cryptocurrency/info', async (req, res) => {
  try {
    const symbol = req.query.symbol ? String(req.query.symbol) : undefined;
    const data = await getCryptoInfo({ symbol });
    res.json(data);
  } catch (error) {
    sendError(res, error);
  }
});

// /cryptocurrency/map
router.get('/cryptocurrency/map', async (req, res) => {
  try {
    const listing_status = req.query.listing_status ? String(req.query.listing_status) : undefined;
    const symbol = req.query.symbol ? String(req.query.symbol) : undefined;
    const data = await getCryptoMap({ listing_status, symbol });
    res.json(data);
  } catch (error) {
    sendError(res, error);
  }
});

// /global-metrics/quotes/latest
router.get('/global-metrics/quotes/latest', async (req, res) => {
  try {
    const convert = req.query.convert ? String(req.query.convert) : undefined;
    const data = await getGlobalMetricsLatest({ convert });
    res.json(data);
  } catch (error) {
    sendError(res, error);
  }
});

// /tools/price-conversion
router.get('/tools/price-conversion', async (req, res) => {
  try {
    const amount = req.query.amount ? Number(req.query.amount) : NaN;
    if (!amount || Number.isNaN(amount)) {
      return res.status(400).json({ message: 'Invalid amount parameter' });
    }
    const symbol = req.query.symbol ? String(req.query.symbol) : undefined;
    const convert = req.query.convert ? String(req.query.convert) : undefined;
    const data = await priceConversion({ amount, symbol, convert });
    res.json(data);
  } catch (error) {
    sendError(res, error);
  }
});

// /fiat/map
router.get('/fiat/map', async (_req, res) => {
  try {
    const data = await getFiatMap();
    res.json(data);
  } catch (error) {
    sendError(res, error);
  }
});

export default router;