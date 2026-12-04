export const MAPS = {
  hills: { name: ['Холмы', 'Hills'], wins: 0, requirement: ['', ''] },
  pyramid: { name: ['Пирамида', 'Pyramid'], wins: 1, requirement: ['1 победа', '1 win'] },
  winter: { name: ['Зима', 'Winter'], wins: 3, requirement: ['3 победы', '3 wins'] },
} as const;

export type MapId = keyof typeof MAPS;
export const MAP_IDS = Object.keys(MAPS) as MapId[];

export function unlockedMaps(p: { map: string; wins: number; legacyPyramid: boolean }): MapId[] {
  return MAP_IDS.filter((id) => id === 'hills' || (p.wins ?? 0) >= MAPS[id].wins
    || (id === 'pyramid' && (p.map === 'pyramid' || p.legacyPyramid)));
}
