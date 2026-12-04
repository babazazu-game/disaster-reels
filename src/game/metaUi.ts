import { cssPx, tapSize, fontPx } from 'yg-core';
import { installTap } from '../engine/tap.ts';
import { uiIcon } from './characters.ts';
import { levelOf, type ChestReward } from './meta.ts';

const CHEST_SVG = `<svg viewBox="0 0 64 56" aria-hidden="true" focusable="false">
  <path d="M6 26h52v18a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z" fill="#eb8b37" stroke="#4f3471" stroke-width="4"/>
  <path d="M6 26V20A12 12 0 0 1 18 8h28a12 12 0 0 1 12 12v6z" fill="#ffbe58" stroke="#4f3471" stroke-width="4"/>
  <path d="M15 14h34M16 30v14m32-14v14" fill="none" stroke="#ffe48a" stroke-width="5" stroke-linecap="round"/>
  <rect x="25" y="21" width="14" height="16" rx="4" fill="#ffdf57" stroke="#4f3471" stroke-width="3"/>
  <circle cx="32" cy="28" r="2" fill="#4f3471"/>
</svg>`;

type Localize = (ru: string, en: string) => string;

function element<K extends keyof HTMLElementTagNameMap>(tag: K, parent: HTMLElement, classes: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = classes;
  parent.append(node);
  return node;
}

function button(parent: HTMLElement, classes: string, label: string, action: () => void): HTMLButtonElement {
  const node = element('button', parent, `meta-button ${classes}`);
  node.type = 'button';
  node.textContent = label;
  node.addEventListener('click', action);
  return node;
}

function meter(parent: HTMLElement, label: string): { bar: HTMLDivElement; fill: HTMLSpanElement } {
  const bar = element('div', parent, 'meta-meter');
  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-label', label);
  return { bar, fill: element('span', bar, 'meta-fill') };
}

function setMeter(view: ReturnType<typeof meter>, have: number, need: number): void {
  view.bar.setAttribute('aria-valuemax', String(need));
  view.bar.setAttribute('aria-valuenow', String(have));
  view.fill.style.transform = `scaleX(${need > 0 ? have / need : 0})`;
}

export class MetaUi {
  onClaimQuest?: () => void;
  onOpenChest?: () => void;

  private readonly dock: HTMLDivElement;
  private readonly questText: HTMLParagraphElement;
  private readonly questMeter: ReturnType<typeof meter>;
  private readonly questCount: HTMLSpanElement;
  private readonly questReward: HTMLSpanElement;
  private readonly claim: HTMLButtonElement;
  private readonly claimed: HTMLSpanElement;
  private readonly chest: HTMLButtonElement;
  private readonly chestDay: HTMLSpanElement;
  private readonly chestBadge: HTMLSpanElement;
  private readonly dialog: HTMLDialogElement;
  private readonly chestReward: HTMLSpanElement;
  private readonly skinReward: HTMLParagraphElement;
  private readonly level: HTMLDivElement;
  private readonly levelLabel: HTMLSpanElement;
  private readonly levelMeter: ReturnType<typeof meter>;
  private readonly levelCount: HTMLSpanElement;
  private readonly levelFlash: HTMLSpanElement;
  private readonly notice: HTMLDivElement;
  private toastTimer = 0;
  private levelAnimation?: Animation;
  private flashAnimation?: Animation;

  constructor(parent: HTMLElement, private readonly L: Localize) {
    injectCss();
    installTap();
    this.dock = element('div', parent, 'meta-dock');
    this.dock.hidden = true;
    const quest = element('section', this.dock, 'meta-quest');
    const header = element('div', quest, 'meta-quest-head');
    const title = L('ЗАДАНИЕ ДНЯ', 'DAILY QUEST');
    element('h2', header, 'meta-quest-title').textContent = title;
    const reward = element('span', header, 'meta-coins');
    reward.append(uiIcon('coin'));
    this.questReward = element('span', reward, '');
    this.questText = element('p', quest, 'meta-quest-text');
    const progress = element('div', quest, 'meta-quest-progress');
    this.questMeter = meter(progress, title);
    this.questCount = element('span', progress, '');
    this.claim = button(quest, 'meta-claim', L('ЗАБРАТЬ', 'CLAIM'), () => this.onClaimQuest?.());
    this.claimed = element('span', quest, 'meta-claimed');
    this.claimed.textContent = L('Получено', 'Claimed');

    const chestGroup = element('div', this.dock, 'meta-chest');
    this.chest = button(chestGroup, 'meta-chest-button', '', () => this.onOpenChest?.());
    this.chest.disabled = true;
    this.chest.innerHTML = CHEST_SVG;
    this.chestBadge = element('span', this.chest, 'meta-badge');
    this.chestBadge.textContent = '!';
    this.chestBadge.hidden = true;
    this.chestBadge.setAttribute('aria-hidden', 'true');
    this.chestDay = element('span', chestGroup, 'meta-chest-day');

    this.dialog = element('dialog', parent, 'meta-dialog');
    const chestTitle = L('СУНДУК ЗА ВХОД', 'LOGIN CHEST');
    this.dialog.setAttribute('aria-label', chestTitle);
    const art = element('div', this.dialog, 'meta-chest-art');
    art.innerHTML = CHEST_SVG;
    element('h2', this.dialog, '').textContent = chestTitle;
    const chestCoins = element('p', this.dialog, 'meta-coins');
    chestCoins.append(uiIcon('coin'));
    this.chestReward = element('span', chestCoins, '');
    this.skinReward = element('p', this.dialog, 'meta-skin');
    this.skinReward.textContent = L('Бесплатный персонаж!', 'Free character!');
    button(this.dialog, 'meta-close', L('ОТЛИЧНО!', 'GREAT!'), () => this.dialog.close());

    this.level = element('div', parent, 'meta-level');
    this.level.hidden = true;
    this.levelLabel = element('span', this.level, '');
    this.levelMeter = meter(this.level, L('Опыт игрока', 'Player XP'));
    this.levelCount = element('span', this.level, 'meta-xp');
    this.levelFlash = element('span', this.level, 'meta-level-flash');
    this.levelFlash.textContent = L('НОВЫЙ УРОВЕНЬ!', 'LEVEL UP!');
    this.levelFlash.hidden = true;
    this.levelFlash.setAttribute('role', 'status');

    this.notice = element('div', parent, 'meta-toast');
    this.notice.setAttribute('role', 'status');
  }

  mountQuest(host: HTMLElement): void {
    host.append(this.dock);
  }

  showQuest(text: string, have: number, need: number, reward: number, done: boolean, claimed: boolean): void {
    this.questText.textContent = text;
    this.questCount.textContent = `${have}/${need}`;
    this.questReward.textContent = `+${reward}`;
    this.questReward.parentElement?.setAttribute('aria-label', this.L(`Награда: ${reward} монет`, `Reward: ${reward} coins`));
    setMeter(this.questMeter, have, need);
    this.claim.hidden = !done || claimed;
    this.claimed.hidden = !claimed;
    this.dock.hidden = false;
  }

  hideQuest(): void {
    this.dock.hidden = true;
  }

  chestButton(available: boolean, day: number): void {
    const dayLabel = this.L(`День ${day}`, `Day ${day}`);
    this.chestDay.textContent = dayLabel;
    this.chestBadge.hidden = !available;
    this.chest.disabled = !available;
    const action = available ? this.L('Открыть сундук', 'Open chest') : this.L('Сундук откроется завтра', 'Chest reopens tomorrow');
    this.chest.setAttribute('aria-label', `${action}. ${dayLabel}`);
  }

  showChestPopup(reward: ChestReward): void {
    this.chestReward.textContent = this.L(`+${reward.coins} монет`, `+${reward.coins} coins`);
    this.skinReward.hidden = !reward.skin;
    if (!this.dialog.open) this.dialog.showModal();
  }

  mountLevelBar(host: HTMLElement): void {
    host.append(this.level);
  }

  levelBar(xp: number, gained: number): void {
    this.levelAnimation?.cancel();
    this.flashAnimation?.cancel();
    const earned = Math.min(Math.max(0, Math.floor(xp)), Math.max(0, Math.floor(gained)));
    const before = levelOf(xp - earned);
    const after = levelOf(xp);
    const advanced = after.level > before.level;
    this.levelLabel.textContent = this.L(`Уровень ${after.level}`, `Level ${after.level}`);
    this.levelCount.textContent = earned ? `+${earned} XP` : `${after.into}/${after.need} XP`;
    setMeter(this.levelMeter, after.into, after.need);
    this.level.hidden = false;
    this.levelFlash.hidden = !advanced;
    if (!earned || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // На границе уровня дорожка заполняется до конца, затем начинается следующая.
    const frames: Keyframe[] = [{ transform: `scaleX(${before.into / before.need})`, offset: 0 }];
    for (let level = before.level, need = before.need, spent = before.need - before.into; level < after.level && level < before.level + 6; level++) {
      const offset = spent / earned;
      frames.push({ transform: 'scaleX(1)', offset }, { transform: 'scaleX(0)', offset });
      need += 20;
      spent += need;
    }
    frames.push({ transform: `scaleX(${after.into / after.need})`, offset: 1 });
    this.levelAnimation = this.levelMeter.fill.animate(frames, { duration: advanced ? 1000 : 650 });
    if (advanced) {
      this.flashAnimation = this.levelFlash.animate(
        [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'scale(1)' }],
        { delay: 1000 * (before.need - before.into) / earned, duration: 220, fill: 'backwards' },
      );
    }
  }

  toast(text: string): void {
    window.clearTimeout(this.toastTimer);
    this.notice.textContent = text;
    this.toastTimer = window.setTimeout(() => { this.notice.textContent = ''; }, 2600);
  }
}

let cssDone = false;
function injectCss(): void {
  if (cssDone) return;
  cssDone = true;
  const style = document.createElement('style');
  // В DOM пределы держим в CSS-пикселях даже на экранах с высоким DPR.
  const font = fontPx(13, 1) / cssPx(1);
  const tap = tapSize(44) / cssPx(1);
  style.textContent = `
.meta-dock,.meta-dialog,.meta-level,.meta-toast {
  --meta-u:min(1dvh,8px); --meta-ink:#4f3471; --meta-text:#371d52;
  --meta-tap:${tap}px; --meta-font:clamp(${font}px,calc(2.35 * var(--meta-u)),17px);
  font:850 var(--meta-font)/1.15 Nunito,"Arial Black",system-ui,sans-serif;
  color:var(--meta-text); text-align:left; -webkit-text-stroke:0; text-shadow:none;
}
.meta-dock *, .meta-dialog *, .meta-level *, .meta-toast { box-sizing:border-box; }
.meta-dock[hidden],.meta-dock [hidden],.meta-dialog [hidden],.meta-level[hidden],.meta-level [hidden] { display:none; }
.meta-dock { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:8px;
  width:min(100%,430px); min-width:0; }
.mnu-main > .meta-dock { grid-row:3; align-self:center; }
.mnu-main:has(> .meta-dock:not([hidden]))::before { display:none; }
.mnu-main:has(> .meta-dock:not([hidden])) { grid-template-rows:auto auto minmax(min-content,1fr) auto auto; }
.meta-quest,.meta-dialog { border:3px solid var(--meta-ink); border-radius:16px;
  background:linear-gradient(#fff9e8,#ede3ff); box-shadow:inset 0 0 0 2px #fff9,0 3px #a581c7; }
.meta-quest { min-width:0; display:grid; gap:4px 8px; align-items:center; grid-template-columns:minmax(0,1fr) auto;
  padding:6px 8px; }
.meta-quest-head,.meta-quest-progress,.meta-coins { display:flex; align-items:center; gap:6px; }
.meta-quest-head { grid-column:1/-1; justify-content:space-between; }
.meta-dock .meta-quest-title,.meta-dialog h2 { font:1000 1em/1.1 Nunito,"Arial Black",system-ui,sans-serif;
  background:none; box-shadow:none; border:0; color:inherit; padding:0; margin:0; -webkit-text-stroke:0; text-shadow:none; }
.meta-coins { flex:none; color:#633109; white-space:nowrap; }
.meta-coins .chr-icon { width:1.15em; height:1.15em; }
.meta-quest .meta-quest-text { grid-column:1; margin:0; overflow-wrap:anywhere; }
.meta-quest-progress { grid-column:1; font-variant-numeric:tabular-nums; }
.meta-quest:not(:has(.meta-claim:not([hidden]),.meta-claimed:not([hidden]))) :is(.meta-quest-text,.meta-quest-progress) { grid-column:1/-1; }
.meta-meter { flex:1; height:8px; min-width:0; border-radius:999px; overflow:hidden; background:#d9c6ee; }
.meta-fill { display:block; height:100%; transform-origin:left; border-radius:inherit; background:linear-gradient(#a165f5,#713cbf); }
.meta-claim,.meta-claimed { grid-area:2/2/4/3; }
.meta-claimed { color:#286230; }
.meta-button { appearance:none; min-width:var(--meta-tap); min-height:var(--meta-tap); touch-action:manipulation;
  font:inherit; font-weight:1000; color:#512a0c; border:2px solid var(--meta-ink);
  border-radius:12px; background:linear-gradient(#ffed81,#ffab32); box-shadow:inset 0 2px #fff9,0 3px var(--meta-ink);
  padding:4px 8px; cursor:pointer; }
.meta-button:focus-visible { outline:3px solid #382162; outline-offset:2px; }
.meta-button:active:not(:disabled) { transform:translateY(2px); box-shadow:inset 0 2px #fff9,0 1px var(--meta-ink); }
.meta-chest { display:grid; gap:4px; justify-items:center; }
.meta-chest-button { position:relative; display:grid; place-items:center; border-radius:50%; padding:4px;
  width:clamp(var(--meta-tap),calc(9 * var(--meta-u)),60px); aspect-ratio:1; }
.meta-chest-button:disabled { cursor:default; background:linear-gradient(#f9e6ad,#dbba85); }
.meta-chest-button svg { width:100%; display:block; pointer-events:none; }
.meta-badge { position:absolute; top:-5px; right:-5px; display:grid; place-items:center; min-width:20px; height:20px;
  border:2px solid var(--meta-ink); border-radius:50%; background:#c42061; color:white; }
.meta-chest-day { border-radius:999px; padding:2px 6px; white-space:nowrap; background:#f5eaff; }
.meta-dialog { position:fixed; box-sizing:border-box; margin:auto; width:min(300px,calc(100% - env(safe-area-inset-left) - env(safe-area-inset-right) - 24px));
  max-height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 24px); overflow:auto; padding:12px; text-align:center; }
.meta-dialog::backdrop { background:#25123eb3; }
.meta-dialog[open] { display:grid; justify-items:center; gap:10px; }
.meta-dialog h2 { font-size:1.3em; }
.meta-dialog p { margin:0; }
.meta-chest-art { width:clamp(58px,calc(15 * var(--meta-u)),100px); }
.meta-chest-art svg { display:block; width:100%; }
.meta-level { position:relative; width:100%; min-width:0; display:grid; align-items:center; gap:6px;
  grid-template-columns:auto minmax(0,1fr) auto; padding:4px 8px; border:2px solid #b69bd6; border-radius:12px; background:#f9f0ff; }
.meta-xp { white-space:nowrap; font-variant-numeric:tabular-nums; }
.meta-level:has(.meta-level-flash:not([hidden])) { grid-template-columns:auto minmax(0,1fr) auto auto; }
.meta-level-flash { padding:2px 4px; border-radius:8px; white-space:nowrap; background:#ffe36c; }
.meta-toast { position:absolute; z-index:60; top:calc(env(safe-area-inset-top) + 8px); left:50%; translate:-50% 0;
  width:max-content; max-width:calc(100% - env(safe-area-inset-left) - env(safe-area-inset-right) - 24px);
  border:2px solid var(--meta-ink); border-radius:999px; padding:6px 12px; text-align:center; background:#fff1a5; pointer-events:none; }
.meta-toast:empty { opacity:0; }
@media (orientation:portrait) and (max-width:420px) {
  .mnu-result:has(.meta-level:not([hidden])) { gap:6px; }
  .meta-level:has(.meta-level-flash:not([hidden])) { grid-template-columns:auto minmax(0,1fr) auto; row-gap:2px; }
  .meta-level-flash { grid-column:1/-1; justify-self:center; }
}
@media (orientation:landscape) and (max-height:430px) {
  .mnu-main:has(> .meta-dock:not([hidden])) { grid-template-columns:minmax(0,1fr) minmax(0,2fr); grid-template-rows:auto auto minmax(0,1fr) auto auto; }
  .mnu-main > .meta-dock { grid-area:1/2; align-self:center; }
  .mnu-main:has(> .meta-dock:not([hidden])) > .mnu-logo { grid-area:1/1; align-self:center; }
  .mnu-main:has(> .meta-dock:not([hidden])) > :is(.mnu-choices,.mnu-play-slot,.mnu-tools) { grid-column:1/-1; }
  /* В коротком альбоме две колонки оставляют место для XP, цели и кнопки оживления. */
  .mnu-result:has(> .meta-level:not([hidden])) { width:min(100%,560px); grid-template-columns:repeat(2,minmax(0,1fr));
    grid-template-areas:'title title' 'cause record' 'stats rewards' 'best goal' 'actions revive' 'level level';
    align-items:center; gap:5px 12px; padding-bottom:8px; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-result-title { grid-area:title; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-cause { grid-area:cause; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-record { grid-area:record; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-stats { grid-area:stats; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-rewards { grid-area:rewards; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-best-row { grid-area:best; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-goal { grid-area:goal; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-actions { grid-area:actions; }
  .mnu-result:has(> .meta-level:not([hidden])) > .mnu-revive { grid-area:revive; }
  .mnu-result > .meta-level { grid-area:level; }
}
`;
  document.head.append(style);
}
