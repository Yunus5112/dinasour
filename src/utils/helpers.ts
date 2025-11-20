import { SPAWN_PROBABILITIES, DINOSAUR_LEVELS } from './constants';

/**
 * Weighted random dinozor seçimi
 * Düşük seviyeler daha sık çıkar
 */
export const getRandomDinosaurLevel = (): number => {
  const random = Math.random();
  let cumulativeProbability = 0;

  for (const { level, probability } of SPAWN_PROBABILITIES) {
    cumulativeProbability += probability;
    if (random <= cumulativeProbability) {
      return level;
    }
  }

  // Fallback
  return 1;
};

/**
 * Level'a göre dinozor bilgilerini getir
 */
export const getDinosaurData = (level: number) => {
  return DINOSAUR_LEVELS[level - 1];
};

/**
 * Skor formatla
 */
export const formatScore = (score: number): string => {
  if (score >= 1000000) {
    return `${(score / 1000000).toFixed(1)}M`;
  }
  if (score >= 1000) {
    return `${(score / 1000).toFixed(1)}K`;
  }
  return score.toString();
};

/**
 * Oyun alanında güvenli bir X pozisyonu oluştur
 */
export const getValidSpawnX = (screenWidth: number, dinoRadius: number): number => {
  const minX = dinoRadius + 10;
  const maxX = screenWidth - dinoRadius - 10;
  return minX + Math.random() * (maxX - minX);
};

