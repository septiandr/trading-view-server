import { cmcGet } from './cmcClient';

export async function getFiatMap() {
  return cmcGet('/fiat/map', undefined, 'v1');
}