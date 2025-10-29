import axios from 'axios';

const client = axios.create({
  baseURL: 'https://sandbox-api.coinmarketcap.com',
  timeout: 10000,
});

export async function cmcGet<T = any>(
  path: string,
  params?: Record<string, any>,
  version: 'v1' | 'v2' = 'v1'
): Promise<T> {
  const apiKey = process.env.CMC_API_KEY;
  if (!apiKey) {
    throw new Error('Missing CMC_API_KEY environment variable');
  }
  const { data } = await client.get(`/${version}${path}`, {
    headers: {
      'X-CMC_PRO_API_KEY': apiKey,
      Accept: 'application/json',
    },
    params,
  });
  return data;
}