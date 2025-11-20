import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Oyun alanı boyutları
export const GAME_WIDTH = SCREEN_WIDTH;
export const GAME_HEIGHT = SCREEN_HEIGHT * 0.75;

// Fizik sabitleri
export const GRAVITY = 1;
export const BOUNCE = 0.3;
export const FRICTION = 0.01;
export const FRICTION_AIR = 0.01;

// Dinozor seviyeleri ve özellikleri
export interface DinosaurLevel {
  level: number;
  radius: number;
  color: string;
  emoji: string;
  score: number;
}

export const DINOSAUR_LEVELS: DinosaurLevel[] = [
  { level: 1, radius: 20, color: '#90EE90', emoji: '🥚', score: 1 },
  { level: 2, radius: 25, color: '#98FB98', emoji: '🦎', score: 3 },
  { level: 3, radius: 30, color: '#00FA9A', emoji: '🦖', score: 6 },
  { level: 4, radius: 35, color: '#00FF7F', emoji: '🦕', score: 10 },
  { level: 5, radius: 40, color: '#3CB371', emoji: '🐊', score: 15 },
  { level: 6, radius: 45, color: '#2E8B57', emoji: '🐉', score: 21 },
  { level: 7, radius: 50, color: '#8FBC8F', emoji: '🦂', score: 28 },
  { level: 8, radius: 55, color: '#6B8E23', emoji: '🦗', score: 36 },
  { level: 9, radius: 60, color: '#556B2F', emoji: '🐲', score: 45 },
  { level: 10, radius: 65, color: '#228B22', emoji: '🦴', score: 55 },
];

// Oyun limitleri
export const MAX_LEVEL = 10;
export const DEATH_LINE = 150; // Üst sınır - bu çizgiyi geçerse oyun biter
export const SPAWN_Y = 50; // Dinozorların spawn olacağı Y pozisyonu

// Spawn olasılıkları (düşük seviyeler daha sık)
export const SPAWN_PROBABILITIES = [
  { level: 1, probability: 0.35 },
  { level: 2, probability: 0.30 },
  { level: 3, probability: 0.20 },
  { level: 4, probability: 0.10 },
  { level: 5, probability: 0.05 },
];

// Oyun durumu
export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
}

// Zaman sabitleri
export const MERGE_DELAY = 100; // Birleşme için bekleme süresi (ms)
export const DROP_COOLDOWN = 500; // Bir sonraki drop için bekleme süresi (ms)

