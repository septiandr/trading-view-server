import { cmcGet } from './cmcClient';

export type PriceConversionParams = {
  amount: number;
  symbol?: string; // e.g., BTC
  id?: string; // CMC ID
  convert?: string; // e.g., USD
};

export async function priceConversion(params: PriceConversionParams) {
  const query: Record<string, any> = { amount: params.amount };
  if (params.symbol) query.symbol = params.symbol;
  if (params.id) query.id = params.id;
  if (params.convert) query.convert = params.convert;
  return cmcGet('/tools/price-conversion', query, 'v2');
}