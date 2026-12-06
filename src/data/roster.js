// ============================================================
// ДАННЫЕ КОМАНДЫ UNIFY ESPORTS
// ============================================================

export const ROSTER = [
  {
    id: 'navi-renat',
    nickname: 'NAVI_RENAT',
    realName: 'Renat',
    role: 'AWPer',
    country: 'RU',
    avatar: '/avatars/renat.jpg',
    hardcodedStats: { kd: '1.33', rating: '1.33', winrate: '57%', elo: 1472, matches: 28, adr: '93.6', skillLevel: 7 },
  },
  {
    id: 'kento5',
    nickname: 'kento5',
    realName: 'Nikita',
    role: 'IGL',
    country: 'RU',
    avatar: '/avatars/kento.jpg',
    hardcodedStats: { kd: '0.84', rating: '1.00', winrate: '61%', elo: 1131, matches: 135, adr: '64.7', skillLevel: 5 },
  },
  {
    id: '7werex7',
    nickname: '7werex7',
    realName: 'Gleb',
    role: 'Lurker',
    country: 'RU',
    avatar: '/avatars/werex.jpg',
    hardcodedStats: { kd: '1.07', rating: '1.28', winrate: '60%', elo: 1500, matches: 50, adr: '79.3', skillLevel: 7 },
  },
  {
    id: 'llen43',
    nickname: 'llen43',
    realName: 'Vladislav',
    role: 'Entry Fragger',
    country: 'RU',
    avatar: '/avatars/llen.jpg',
    hardcodedStats: { kd: '0.96', rating: '1.04', winrate: '57%', elo: 1522, matches: 27, adr: '79.8', skillLevel: 7 },
  },
  {
    id: 'yatsumuraa',
    nickname: 'yatsumuraa',
    realName: 'Kirill',
    role: 'Support',
    country: 'RU',
    avatar: '/avatars/yatsumura.jpg',
    hardcodedStats: { kd: '0.98', rating: '1.08', winrate: '60%', elo: 912, matches: 25, adr: '70.5', skillLevel: 4 },
  },
];

// Предстоящие матчи (пока нет — добавишь, когда будут турниры)
export const UPCOMING_MATCHES = [];

// Последние результаты (пока нет — добавишь после первых игр)
export const RECENT_RESULTS = [];

// Спонсоры (пока нет)
export const SPONSORS = [];

// Медиа / галерея
export const MEDIA_ITEMS = [
  { id: 1, type: 'video', thumbnail: '/media/thumb1.jpg', title: 'IEM Katowice Highlights', duration: '3:42' },
  { id: 2, type: 'image', thumbnail: '/media/thumb2.jpg', title: 'Training Session' },
  { id: 3, type: 'video', thumbnail: '/media/thumb3.jpg', title: 'Best Clutches 2026', duration: '5:18' },
  { id: 4, type: 'image', thumbnail: '/media/thumb4.jpg', title: 'Team Photo' },
  { id: 5, type: 'video', thumbnail: '/media/thumb5.jpg', title: 'Tournament Finals', duration: '8:05' },
  { id: 6, type: 'image', thumbnail: '/media/thumb6.jpg', title: 'Backstage' },
];

// === END OF FILE ===