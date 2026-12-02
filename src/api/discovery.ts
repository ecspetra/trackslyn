import { pickRandom } from '../utils/random';

const DISCOVERY_WORDS = ['love', 'night', 'dance', 'dream', 'fire', 'blue'] as const;
const DISCOVERY_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

export const getRandomDiscoveryTerm = (): string =>
  Math.random() > 0.5 ? pickRandom(DISCOVERY_WORDS) : pickRandom(DISCOVERY_LETTERS);
