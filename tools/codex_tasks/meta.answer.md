Добавил задание дня, сундук за вход и уровень игрока для «Крути хаос!». Изменил только три файла.

- [meta.ts](D:/work/CLAUDE/GAME/disaster-reels/src/game/meta.ts) — расчёт XP и уровней, 12 заданий RU/EN с учётом открытых карт, семидневный цикл сундука.
- [metaUi.ts](D:/work/CLAUDE/GAME/disaster-reels/src/game/metaUi.ts) — карточка задания, кнопка сундука, окно награды, анимация XP и уведомления.
- [progress.ts](D:/work/CLAUDE/GAME/disaster-reels/src/progress.ts) — поля `xp`, `quest`, `streak`, `wins` и их начальные значения. Используется существующее поле `chest`.

### Публичное API

```ts
today(): string
levelOf(xp: number): { level: number; into: number; need: number }
xpForRound(info: RoundXpInfo): number
questFor(date: string, openMaps: readonly QuestMap[], savedId?: string): Quest
questStateFor(date: string, openMaps: readonly QuestMap[], saved?: QuestState): QuestState
questTrack(state: QuestState, event: QuestEvent): { state: QuestState; done: boolean }
questProgress(state: QuestState): { have: number; need: number }
chestState(p: ChestHistory, date: string): { available: boolean; day: ChestDay; reward: ChestReward }
openChest(p: Readonly<ChestProgress>, date: string): { patch: Partial<ProgressData>; reward: ChestReward }
```

```ts
new MetaUi(parent: HTMLElement, L: (ru: string, en: string) => string)
mountQuest(host: HTMLElement): void
showQuest(text: string, have: number, need: number, reward: number, done: boolean, claimed: boolean): void
hideQuest(): void
chestButton(available: boolean, day: number): void
showChestPopup(reward: ChestReward): void
mountLevelBar(host: HTMLElement): void
levelBar(xp: number, gained: number): void
toast(text: string): void
onClaimQuest?: () => void
onOpenChest?: () => void
```

### Подключение к игре

1. В главном меню вызови `mountQuest` с `.mnu-main`. Получи состояние через `questStateFor(today(), openMaps, savedQuest)`, передай его `id` в `questFor`, подставь `{n}` в локализованный текст и обнови `showQuest` и `chestButton`.
2. Передавай игровые события в `questTrack`. При `done === true` покажи `toast`. Сохраняй пять полей `quest`, а временный `roundHave` держи в памяти и обнуляй перед новой попыткой. В `onClaimQuest` проверь `done && !claimed` и одним `progress.patch` начисли монеты и XP и отметь `claimed`.
3. В `onOpenChest` вызови `openChest` со свежим снимком прогресса. Примени непустой `patch`, при `reward.skin` добавь выбранного игрой персонажа и покажи `showChestPopup`.
4. На финише начисли `xpForRound` и увеличь `wins` при победе. Вставь полоску через `mountLevelBar` в `.mnu-result` и вызови `levelBar` с итоговым XP и прибавкой за раунд.

Самопроверка логики прошла. В Chrome проверил все 12 заданий на RU/EN, кнопки от 44 CSS‑пикселей и размещение меню и итогов при 360×640 и 640×360. У `npx tsc --noEmit -p .` осталась одна ошибка `TS6133` из-за неиспользуемой `setMyLevel` в [src/game.ts](D:/work/CLAUDE/GAME/disaster-reels/src/game.ts:466). Этот файл закреплён за параллельной правкой.