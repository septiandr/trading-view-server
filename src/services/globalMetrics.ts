import { cmcGet } from './cmcClient';

export type GlobalMetricsParams = {
  convert?: string;
};

export async function getGlobalMetricsLatest(params: GlobalMetricsParams = {}) {
  const query: Record<string, any> = {};
  if (params.convert) query.convert = params.convert;
  return cmcGet('/global-metrics/quotes/latest', query, 'v1');
}