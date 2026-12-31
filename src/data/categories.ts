import { CategoryInfo, WordCategoryId } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'animals',
    labelJa: '動物',
    color: '#B45309',
    softBg: '#FEF3C7',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="2"/><circle cx="16" cy="8" r="2"/><circle cx="5" cy="13" r="1.8"/><circle cx="19" cy="13" r="1.8"/><path d="M12 12c-3 0-5 2.5-5 5 0 1.8 1.5 3 5 3s5-1.2 5-3c0-2.5-2-5-5-5z"/></svg>`,
  },
  {
    id: 'food',
    labelJa: '食べ物',
    color: '#C2410C',
    softBg: '#FFEDD5',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-4 0-7 3-7 7.5S8 20 12 20s7-3 7-7.5S16 5 12 5z"/><path d="M12 5c0-2 1.5-3 3-3"/></svg>`,
  },
  {
    id: 'colors',
    labelJa: '色・かたち',
    color: '#BE185D',
    softBg: '#FCE7F3',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.2" fill="currentColor"/><circle cx="14.5" cy="9" r="1.2" fill="currentColor"/><circle cx="15.5" cy="14" r="1.2" fill="currentColor"/><circle cx="9.5" cy="15" r="1.2" fill="currentColor"/></svg>`,
  },
  {
    id: 'numbers',
    labelJa: '数字',
    color: '#1D4ED8',
    softBg: '#DBEAFE',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h2v10"/><path d="M6 17h6"/><path d="M14 9a2 2 0 0 1 4 0c0 2-4 4-4 8h4"/></svg>`,
  },
  {
    id: 'school',
    labelJa: '学校',
    color: '#0F766E',
    softBg: '#CCFBF1',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  },
  {
    id: 'family',
    labelJa: '家族・ひと',
    color: '#9333EA',
    softBg: '#F3E8FF',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="3"/><circle cx="16.5" cy="8.5" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M15 14c2.8 0 5 2 5 5"/></svg>`,
  },
  {
    id: 'body',
    labelJa: '体',
    color: '#0369A1',
    softBg: '#E0F2FE',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="3"/><path d="M6 12h12"/><path d="M12 9v7"/><path d="M9 21l3-5 3 5"/></svg>`,
  },
  {
    id: 'actions',
    labelJa: '動作',
    color: '#EA580C',
    softBg: '#FFEDD5',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="5" r="2"/><path d="M8 10l4-2 3 3 3-1"/><path d="M12 8l-2 6 4 3 1 4"/><path d="M10 14l-4 3"/></svg>`,
  },
  {
    id: 'feelings',
    labelJa: '気持ち・ようす',
    color: '#D97706',
    softBg: '#FEF3C7',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2.5 4 2.5 4-2.5 4-2.5"/><circle cx="9" cy="9.5" r="1" fill="currentColor"/><circle cx="15" cy="9.5" r="1" fill="currentColor"/></svg>`,
  },
  {
    id: 'nature',
    labelJa: '自然',
    color: '#15803D',
    softBg: '#DCFCE7',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c4 4 6 7 6 11a6 6 0 1 1-12 0c0-4 2-7 6-11z"/><path d="M12 10v10"/></svg>`,
  },
  {
    id: 'places',
    labelJa: '場所',
    color: '#4338CA',
    softBg: '#E0E7FF',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.6-6-11a6 6 0 1 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
  },
  {
    id: 'sports',
    labelJa: 'スポーツ・あそび',
    color: '#047857',
    softBg: '#D1FAE5',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18"/><path d="M3 12h18"/></svg>`,
  },
  {
    id: 'calendar',
    labelJa: '曜日・月・時間',
    color: '#6D28D9',
    softBg: '#EDE9FE',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/></svg>`,
  },
  {
    id: 'everyday',
    labelJa: '身の回り',
    color: '#475569',
    softBg: '#F1F5F9',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>`,
  },
  {
    id: 'expressions',
    labelJa: '表現',
    color: '#0E7490',
    softBg: '#CFFAFE',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12c0 4.4-4 8-9 8-1.4 0-2.8-.3-4-.8L3 20l1.3-3.6C3.5 15.1 3 13.6 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"/></svg>`,
  },
  {
    id: 'alphabet',
    labelJa: 'アルファベット',
    color: '#7C3AED',
    softBg: '#EDE9FE',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L9 5l5 14"/><path d="M6 14h6"/><circle cx="17.5" cy="15.5" r="3"/><path d="M20.5 12.5v6"/></svg>`,
  },
];

export const CATEGORY_MAP: Record<WordCategoryId, CategoryInfo> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<WordCategoryId, CategoryInfo>
);
