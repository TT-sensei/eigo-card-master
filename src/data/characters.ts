import { AppMode } from '../types';

export interface CharacterGuide {
  id: string;
  nameJa: string;
  image: string;
  accent: string;
  softBg: string;
  roleMode: AppMode;
  greeting: string;
  cheerCorrect: string[];
  cheerTryAgain: string[];
}

export const CHARACTERS: CharacterGuide[] = [
  {
    id: 'char_1',
    nameJa: 'そら',
    image: 'assets/characters/sora.webp',
    accent: '#2B7A9B',
    softBg: '#E0F2FE',
    roleMode: 'encyclopedia',
    greeting: 'カードをみて、発音と4線のつづりをたしかめよう！',
    cheerCorrect: ['バッチリ！よく覚えているね！', 'その調子！すごく上手だよ！'],
    cheerTryAgain: ['もう一回、音を聴いてみよう！', 'だいじょうぶ、つぎはいけるよ！'],
  },
  {
    id: 'char_2',
    nameJa: 'りく',
    image: 'assets/characters/riku.webp',
    accent: '#C97A2B',
    softBg: '#FEF3C7',
    roleMode: 'memory',
    greeting: 'えいごと にほんご のペアをさがしてみよう！',
    cheerCorrect: ['やったね！ペアはっけん！', 'すごい記憶力だね！'],
    cheerTryAgain: ['どこにあったかな？思い出してみよう！', 'おしい！つぎはきっと見つかるよ！'],
  },
  {
    id: 'char_3',
    nameJa: 'さく',
    image: 'assets/characters/saku.webp',
    accent: '#EA580C',
    softBg: '#FFEDD5',
    roleMode: 'karuta',
    greeting: '音をよく聴いて、すばやくカードを取ろう！',
    cheerCorrect: ['ナイススピード！すごい！', 'コンボだ！どんどんいこう！'],
    cheerTryAgain: ['あわてなくて大丈夫！もう一回聴こう！', 'つぎのカードでとりかえそう！'],
  },
  {
    id: 'char_4',
    nameJa: 'かい',
    image: 'assets/characters/kai.webp',
    accent: '#2563EB',
    softBg: '#DBEAFE',
    roleMode: 'spell',
    greeting: '4線の位置をみながら、つづりをならべてみよう！',
    cheerCorrect: ['せいかい！スペルマスターだね！', 'かんぺきな つづりだよ！'],
    cheerTryAgain: ['ヒントボタンも使ってみてね！', 'さいしょの文字から考えてみよう！'],
  },
  {
    id: 'char_5',
    nameJa: 'つき',
    image: 'assets/characters/tsuki.webp',
    accent: '#0284C7',
    softBg: '#E0F2FE',
    roleMode: 'home',
    greeting: 'きょうも楽しく英単語にチャレンジしよう！',
    cheerCorrect: ['いいね！最高だよ！', 'パワー全開だね！'],
    cheerTryAgain: ['ドンマイ！つぎは決めよう！', 'あとちょっとだよ！'],
  },
  {
    id: 'char_6',
    nameJa: 'なみ',
    image: 'assets/characters/nami.webp',
    accent: '#3730A3',
    softBg: '#E0E7FF',
    roleMode: 'writing',
    greeting: '赤い線（ベースライン）を意識して、ていねいに書こう！',
    cheerCorrect: ['とてもきれいに書けたね！', '文字のバランスがバッチリだよ！'],
    cheerTryAgain: ['なぞりガイドをオンにして練習しよう！', 'ゆっくりていねいに書いてみよう！'],
  },
];

const LISTENING_GUIDE: CharacterGuide = {
  id: 'char_5',
  nameJa: 'つき',
  image: 'assets/characters/tsuki.webp',
  accent: '#0D9488',
  softBg: '#CCFBF1',
  roleMode: 'listening',
  greeting: 'ネイティブの英語をよく聴いて、あてはまるカードを選ぼう！',
  cheerCorrect: [
    'せいかい！耳がすごくいいね！',
    'バッチリ聞きとれたね！すごい！',
    'ナイスリスニング！その調子だよ！',
  ],
  cheerTryAgain: [
    'おしい！もういちど音を聴いておぼえよう！',
    'だいじょうぶ！つぎはきっと聞きとれるよ！',
  ],
};

const TIMEATTACK_GUIDE: CharacterGuide = {
  id: 'char_3',
  nameJa: 'さく',
  image: 'assets/characters/saku.webp',
  accent: '#BE123C',
  softBg: '#FFE4E6',
  roleMode: 'timeattack',
  greeting: '60びょうで何もん答えられるかな？イラストとヒントを見てテンポよく選ぼう！',
  cheerCorrect: [
    'すばやい！ナイススピード！',
    'バッチリ！そのテンポでいこう！',
    'すごい！ハイスコアねらえるよ！',
  ],
  cheerTryAgain: [
    'ドンマイ！つぎのもんだいでとりかえそう！',
    'おしい！あせらずに選んでみよう！',
  ],
};

const RECORDS_GUIDE: CharacterGuide = {
  id: 'char_1',
  nameJa: 'そら',
  image: 'assets/characters/sora.webp',
  accent: '#0F766E',
  softBg: '#E6F7F5',
  roleMode: 'records',
  greeting: 'これまでに がんばった きろくを みてみよう！バッジあつめも たのしいよ！',
  cheerCorrect: ['すごい！どんどん せいちょうしてるね！', 'まいにち コツコツ がんばってるね！'],
  cheerTryAgain: ['あせらずに じぶんのペースで すすもう！'],
};

const FLASHCARD_GUIDE: CharacterGuide = {
  id: 'char_1',
  nameJa: 'そら',
  image: 'assets/characters/sora.webp',
  accent: '#7C3AED',
  softBg: '#F3E8FF',
  roleMode: 'flashcard',
  greeting: 'じぶんのペースで カードをめくって、おぼえた単語をチェックしよう！',
  cheerCorrect: [
    'バッチリ！しっかり おぼえているね！',
    'すごい！その調子で どんどんすすめよう！',
    'かんぺき！もうマスターしたね！',
  ],
  cheerTryAgain: [
    'だいじょうぶ！あとで もういちど復習しよう！',
    'つぎは きっと思いだせるよ！発音も聴いてみてね！',
  ],
};

const STICKERBOOK_GUIDE: CharacterGuide = {
  id: 'char_2',
  nameJa: 'りく',
  image: 'assets/characters/riku.webp',
  accent: '#D97706',
  softBg: '#FEF3C7',
  roleMode: 'stickerbook',
  greeting: 'がんばった ごほうびのシールが どんどんあつまるよ！コンプリートをめざそう！',
  cheerCorrect: ['わぁ！あたらしいシールを ゲットしたね！', 'キラキラのシールが ふえたよ！'],
  cheerTryAgain: ['まだないシールの ヒントをみて チャレンジしてみよう！'],
};

const WORDPUZZLE_GUIDE: CharacterGuide = {
  id: 'char_4',
  nameJa: 'かい',
  image: 'assets/characters/kai.webp',
  accent: '#15803D',
  softBg: '#DCFCE7',
  roleMode: 'wordpuzzle',
  greeting: 'バラバラのアルファベットをならびかえて、英単語をかんせいさせよう！',
  cheerCorrect: [
    'せいかい！パズルクリアおめでとう！',
    'バッチリ！つづりをよくおぼえているね！',
    'すごい！ひらめきバツグンだね！',
  ],
  cheerTryAgain: [
    'おしい！文字のじゅんばんをもういちど見てみよう！',
    'ヒントボタンやゆっくり発音もつかってみてね！',
  ],
};

const LESSON_GUIDE: CharacterGuide = {
  id: 'char_5',
  nameJa: 'つき',
  image: 'assets/characters/tsuki.webp',
  accent: '#16A34A',
  softBg: '#DCFCE7',
  roleMode: 'lesson',
  greeting: 'リスニング・かるた・スペル・4線なぞりが次々に登場！テンポよくステップアップしよう！',
  cheerCorrect: [
    'せいかい！バッチリだよ！',
    'すごい！その調子でステップアップ！',
    'ナイス！どんどんレベルアップしてるね！',
  ],
  cheerTryAgain: [
    'おしい！こたえを聞いておぼえよう！',
    'だいじょうぶ！つぎのもんだいでとりかえそう！',
  ],
};

const BATTLE_GUIDE: CharacterGuide = {
  id: 'char_3',
  nameJa: 'さく',
  image: 'assets/characters/saku.webp',
  accent: '#E11D48',
  softBg: '#FFE4E6',
  roleMode: 'battle',
  greeting: 'CPUとのスピード対戦や、1台で友だちと遊べる2人対戦（対面モード）にちょうせんしよう！',
  cheerCorrect: ['ナイススピード！しょうりにちかづいたよ！', 'はやい！すごい反射神経だね！'],
  cheerTryAgain: ['あきらめないで！つぎのカードでぎゃくてんだ！'],
};

export function getCharacterForMode(mode: AppMode): CharacterGuide {
  if (mode === 'lesson') return LESSON_GUIDE;
  if (mode === 'battle') return BATTLE_GUIDE;
  if (mode === 'flashcard') return FLASHCARD_GUIDE;
  if (mode === 'listening') return LISTENING_GUIDE;
  if (mode === 'timeattack') return TIMEATTACK_GUIDE;
  if (mode === 'records') return RECORDS_GUIDE;
  if (mode === 'stickerbook') return STICKERBOOK_GUIDE;
  if (mode === 'wordpuzzle') return WORDPUZZLE_GUIDE;
  return CHARACTERS.find((c) => c.roleMode === mode) || CHARACTERS[4];
}

export function getRandomCharacter(): CharacterGuide {
  return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
}
