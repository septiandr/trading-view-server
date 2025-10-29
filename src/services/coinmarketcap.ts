import axios from 'axios';

export type ListingsParams = {
  start?: number;
  limit?: number;
  convert?: string;
};

const CMC_BASE_URL = 'https://sandbox-api.coinmarketcap.com/v1/cryptocurrency';

export async function getLatestListings(params: ListingsParams = {}) {
  const apiKey = process.env.CMC_API_KEY;
  if (!apiKey) {
    throw new Error('Missing CMC_API_KEY environment variable');
  }

  const defaultParams: ListingsParams = { start: 1, limit: 50, convert: 'USD' };
  const query: ListingsParams = {
    start: params.start ?? defaultParams.start,
    limit: params.limit ?? defaultParams.limit,
    convert: params.convert ?? defaultParams.convert,
  };

  const { data } = await axios.get(`${CMC_BASE_URL}/listings/latest`, {
    headers: {
      'X-CMC_PRO_API_KEY': apiKey,
      Accept: 'application/json',
    },
    params: query,
    timeout: 10000,
  });

  return data;
}