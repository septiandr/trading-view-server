import { cmcGet } from './cmcClient';

export type ListingsParams = {
  start?: number;
  limit?: number;
  convert?: string;
};

export async function getCryptoListingsLatest(params: ListingsParams = {}) {
  const query = {
    start: params.start ?? 1,
    limit: params.limit ?? 50,
    convert: params.convert ?? 'USD',
  };
  return cmcGet('/cryptocurrency/listings/latest', query, 'v1');
}

export type QuotesParams = {
  symbol?: string; // comma-separated e.g., BTC,ETH
  id?: string; // comma-separated IDs
  slug?: string; // comma-separated slugs
  convert?: string;
};

export async function getCryptoQuotesLatest(params: QuotesParams = {}) {
  const query: Record<string, any> = {};
  if (params.symbol) query.symbol = params.symbol;
  if (params.id) query.id = params.id;
  if (params.slug) query.slug = params.slug;
  if (params.convert) query.convert = params.convert;
  return cmcGet('/cryptocurrency/quotes/latest', query, 'v1');
}

export type InfoParams = {
  symbol?: string;
  id?: string;
  slug?: string;
};

export async function getCryptoInfo(params: InfoParams = {}) {
  const query: Record<string, any> = {};
  if (params.symbol) query.symbol = params.symbol;
  if (params.id) query.id = params.id;
  if (params.slug) query.slug = params.slug;
  return cmcGet('/cryptocurrency/info', query, 'v1');
}

export type MapParams = {
  symbol?: string;
  listing_status?: string; // e.g., active, inactive, untracked
};

export async function getCryptoMap(params: MapParams = {}) {
  const query: Record<string, any> = {};
  if (params.symbol) query.symbol = params.symbol;
  if (params.listing_status) query.listing_status = params.listing_status;
  return cmcGet('/cryptocurrency/map', query, 'v1');
}