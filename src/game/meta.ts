import type { ProgressData } from '../progress.ts';
import type { Difficulty } from './menu.ts';
import type { MapId } from './maps.ts';

export type QuestMap = MapId;
export type QuestEvent =
  | { type: 'round_end'; time: number; win: boolean; map: QuestMap; difficulty: Difficulty }
  | { type: 'coin' | 'powerup' | 'dodge' | 'reel_rare' | 'last_standing' };

export interface RoundXpInfo {
  time: number;
  win: boolean;
  coins: number;
  dodges?: number;
  lastStanding?: boolean;
}

export interface Quest {
  id: string;
  ru: string;
  en: string;
  n: number;
  mode: 'best' | 'daily';
  event: QuestEvent['type'];
  metric?: 'time' | 'wins';
  map?: QuestMap;
  minDifficulty?: 'normal';
  reward: { coins: number; xp: number };
}

export type QuestState = ProgressData['quest'] & {
  // Счётчик текущего раунда живёт в памяти до round_end.
  roundHave?: number;
};

const QUESTS: readonly Quest[] = [
  { id: 'round-coins', ru: 'Собери {n} монеток за один раунд', en: 'Collect {n} coins in one round', n: 10, mode: 'best', event: 'coin', reward: { coins: 70, xp: 25 } },
  { id: 'daily-coins', ru: 'Собери {n} монеток за день', en: 'Collect {n} coins today', n: 25, mode: 'daily', event: 'coin', reward: { coins: 85, xp: 30 } },
  { id: 'hills-time', ru: 'Выживи {n} с на Холмах', en: 'Survive {n}s on the Hills', n: 45, mode: 'best', event: 'round_end', metric: 'time', map: 'hills', reward: { coins: 70, xp: 25 } },
  { id: 'pyramid-time', ru: 'Выживи {n} с на Пирамиде', en: 'Survive {n}s at the Pyramid', n: 40, mode: 'best', event: 'round_end', metric: 'time', map: 'pyramid', reward: { coins: 70, xp: 25 } },
  { id: 'winter-time', ru: 'Выживи {n} с на зимней карте', en: 'Survive {n}s on the Winter map', n: 40, mode: 'best', event: 'round_end', metric: 'time', map: 'winter', reward: { coins: 70, xp: 25 } },
  { id: 'wins', ru: 'Одержи {n} победы', en: 'Win {n} rounds', n: 2, mode: 'daily', event: 'round_end', metric: 'wins', reward: { coins: 120, xp: 40 } },
  { id: 'powerups', ru: 'Подбери {n} бонуса', en: 'Pick up {n} power-ups', n: 3, mode: 'daily', event: 'powerup', reward: { coins: 65, xp: 25 } },
  { id: 'last-standing', ru: 'Переживи всех соперников в {n} раунде', en: 'Outlast every rival in {n} round', n: 1, mode: 'daily', event: 'last_standing', reward: { coins: 100, xp: 35 } },
  { id: 'rounds', ru: 'Сыграй {n} раунда', en: 'Play {n} rounds', n: 3, mode: 'daily', event: 'round_end', reward: { coins: 50, xp: 20 } },
  { id: 'normal-time', ru: 'Выживи {n} с на Обычном или Хаосе', en: 'Survive {n}s on Normal or Chaos', n: 60, mode: 'best', event: 'round_end', metric: 'time', minDifficulty: 'normal', reward: { coins: 110, xp: 40 } },
  { id: 'dodges', ru: 'Увернись от {n} метеоров', en: 'Dodge {n} meteors', n: 5, mode: 'daily', event: 'dodge', reward: { coins: 80, xp: 30 } },
  { id: 'rare-reels', ru: 'Поймай {n} редких символа', en: 'Spin {n} rare symbols', n: 2, mode: 'daily', event: 'reel_rare', reward: { coins: 75, xp: 25 } },
];

export function today(): string {
  const date = new Date();
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function levelOf(xp: number): { level: number; into: number; need: number } {
  const total = Number.isFinite(xp) ? Math.max(0, Math.floor(xp)) : 0;
  // За k уровней нужно 10·k·(k+3) XP. Обратная формула работает и для старых больших сохранений.
  const rank = Math.floor((Math.sqrt(9 + total / 2.5) - 3) / 2);
  return { level: rank + 1, into: total - 10 * rank * (rank + 3), need: 40 + 20 * rank };
}

export function xpForRound(info: RoundXpInfo): number {
  const time = Math.min(60, Math.max(0, info.time));
  const coins = Math.min(12, Math.max(0, info.coins));
  const dodges = Math.min(6, Math.max(0, info.dodges ?? 0));
  return Math.round(10 + time / 3 + coins + dodges + (info.win ? 12 : 0) + (info.lastStanding ? 5 : 0));
}

export function questFor(date: string, openMaps: readonly QuestMap[], savedId?: string): Quest {
  // Id из сохранения текущего дня фиксирует выбор после открытия новой карты.
  const eligible = QUESTS.filter((quest) => !quest.map || openMaps.includes(quest.map));
  const existing = eligible.find((quest) => quest.id === savedId);
  let hash = 2166136261;
  for (const char of date) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  const quest = existing ?? eligible[(hash >>> 0) % eligible.length];
  return { ...quest, reward: { ...quest.reward } };
}

export function questStateFor(date: string, openMaps: readonly QuestMap[], saved?: QuestState): QuestState {
  const current = saved?.date === date ? saved : undefined;
  const quest = questFor(date, openMaps, current?.id);
  return current?.id === quest.id ? current : { date, id: quest.id, have: 0, done: false, claimed: false };
}

export function questProgress(state: QuestState): { have: number; need: number } {
  const need = QUESTS.find((quest) => quest.id === state.id)?.n ?? 0;
  return { have: Math.min(need, state.have), need };
}

export function questTrack(state: QuestState, event: QuestEvent): { state: QuestState; done: boolean } {
  const quest = QUESTS.find((item) => item.id === state.id);
  if (!quest || state.done || state.claimed) return { state, done: false };

  if (quest.mode === 'best' && quest.event !== 'round_end') {
    if (event.type === quest.event) {
      return { state: { ...state, roundHave: (state.roundHave ?? 0) + 1 }, done: false };
    }
    if (event.type !== 'round_end') return { state, done: false };
    // Рекорд засчитывается на финише, чтобы монеты из прерванных раундов не складывались.
    const { roundHave = 0, ...saved } = state;
    return updateQuest(saved, quest, Math.max(state.have, roundHave));
  }

  if (event.type !== quest.event) return { state, done: false };
  if (event.type === 'round_end') {
    if ((quest.map && quest.map !== event.map) || (quest.minDifficulty && event.difficulty === 'easy')) {
      return { state, done: false };
    }
    if (quest.metric === 'time') return updateQuest(state, quest, Math.max(state.have, Math.floor(event.time)));
    if (quest.metric === 'wins' && !event.win) return { state, done: false };
  }
  return updateQuest(state, quest, state.have + 1);
}

function updateQuest(state: QuestState, quest: Quest, value: number): { state: QuestState; done: boolean } {
  const have = Math.min(quest.n, value);
  const done = have === quest.n;
  return { state: have === state.have && !done ? state : { ...state, have, done }, done };
}

export type ChestDay = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export interface ChestReward { coins: number; skin?: true }
type ChestProgress = Pick<ProgressData, 'chest' | 'streak' | 'coins'>;
type ChestHistory = Readonly<Pick<ChestProgress, 'chest' | 'streak'>>;

const CHEST_COINS = [30, 40, 50, 70, 90, 120, 150] as const;

export function chestState(p: ChestHistory, date: string): {
  available: boolean; day: ChestDay; reward: ChestReward;
} {
  const { available, day, reward } = chestPlan(p, date);
  return { available, day, reward };
}

function chestPlan(p: ChestHistory, date: string): { available: boolean; day: ChestDay; reward: ChestReward; streak: number } {
  // UTC здесь служит только для разницы календарных дат. Локальный день может длиться 23 или 25 часов.
  const elapsed = (Date.parse(date) - Date.parse(p.chest)) / 86_400_000;
  const lastStreak = Number.isSafeInteger(p.streak) ? Math.max(0, p.streak) : 0;
  const available = !p.chest || date > p.chest;
  const streak = available ? (elapsed === 1 ? lastStreak + 1 : 1) : Math.max(1, lastStreak);
  const day = ((streak - 1) % 7 + 1) as ChestDay;
  const reward: ChestReward = day === 7 ? { coins: CHEST_COINS[6], skin: true } : { coins: CHEST_COINS[day - 1] };
  return { available, day, reward, streak };
}

export function openChest(p: Readonly<ChestProgress>, date: string): { patch: Partial<ProgressData>; reward: ChestReward } {
  const { available, streak, reward } = chestPlan(p, date);
  if (!available) return { patch: {}, reward: { coins: 0 } };
  return { patch: { chest: date, streak, coins: p.coins + reward.coins }, reward };
}
