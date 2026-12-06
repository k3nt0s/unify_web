import express from 'express';
import cors from 'cors';
import { chromium } from 'playwright';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000;
function getCached(key) {
  const item = cache.get(key);
  if (item && Date.now() - item.timestamp < CACHE_TTL) return item.data;
  cache.delete(key);
  return null;
}
function setCache(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
  });
  if (!res.ok) throw new Error(`FACEIT ответил ${res.status}`);
  return res.json();
}

const USERS_API = 'https://api.faceit.com/users/v1/users';
const STATS_API = 'https://api.faceit.com/stats/v1/stats/users';

let browser = null;
async function getBrowser() {
  if (!browser) {
    browser = await chromium.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-blink-features=AutomationControlled',
        '--disable-dev-shm-usage',
      ],
    });
  }
  return browser;
}

// Парсим API через браузер (Cloudflare не блочит браузер так, как fetch)
async function scrapeStatsViaBrowser(statsUrl) {
  const b = await getBrowser();
  const context = await b.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    locale: 'ru-RU',
    viewport: { width: 1920, height: 1080 },
  });
  const page = await context.newPage();

  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  });

  try {
    await page.goto(statsUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2000);

    const jsonText = await page.evaluate(() => document.body.innerText);
    const data = JSON.parse(jsonText);
    return data;
  } catch (err) {
    console.error('Browser scrape error:', err.message);
    return null;
  } finally {
    await context.close();
  }
}

app.get('/api/player-full/:nickname', async (req, res) => {
  const nickname = req.params.nickname;
  const cacheKey = `profile-${nickname}`;

  const cached = getCached(cacheKey);
  if (cached) return res.json(cached);

  try {
    // 1. Профиль
    const userJson = await fetchJson(`${USERS_API}?nickname=${encodeURIComponent(nickname)}`);
    const user = userJson.payload?.[0];
    if (!user) return res.status(404).json({ error: `Игрок ${nickname} не найден` });

    const cs2 = user.games?.cs2 || {};

    // 2. Статистика — сначала прокси, потом браузер
    let lifetime = {};
    let segments = [];
    const statsUrl = `${STATS_API}/${user.id}/games/cs2`;

    // Пробуем прокси
    const proxies = [
      statsUrl,
      `https://api.allorigins.win/raw?url=${encodeURIComponent(statsUrl)}`,
      `https://corsproxy.io/?url=${encodeURIComponent(statsUrl)}`,
      `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(statsUrl)}`,
      `https://thingproxy.freeboard.io/fetch/${statsUrl}`,
      `https://cors.bridged.cc/${statsUrl}`,
    ];

    let gotStats = false;
    for (const url of proxies) {
      try {
        const statsJson = await fetchJson(url);
        if (statsJson && statsJson.lifetime) {
          lifetime = statsJson.lifetime;
          segments = statsJson.segments || [];
          console.log(`[${nickname}] ✅ статистика через прокси`);
          gotStats = true;
          break;
        }
      } catch (e) {
        console.log(`[${nickname}] прокси не ответил: ${url.slice(0, 40)}...`);
      }
    }

    // Если прокси не сработали — парсим через браузер
    if (!gotStats) {
      console.log(`[${nickname}] пробуем через браузер...`);
      const browserData = await scrapeStatsViaBrowser(statsUrl);
      if (browserData && browserData.lifetime) {
        lifetime = browserData.lifetime;
        segments = browserData.segments || [];
        console.log(`[${nickname}] ✅ статистика через браузер`);
      }
    }

    // Если всё равно нет статистики — возвращаем ошибку (не хардкод!)
    if (!lifetime.m1 && !lifetime.k5) {
      console.log(`[${nickname}] ❌ статистика недоступна`);
      return res.status(503).json({ error: 'FACEIT статистика недоступна' });
    }

    // Расшифровка
    const matches = parseInt(lifetime.m1, 10) || 0;
    const wins = parseInt(lifetime.m2, 10) || 0;
    const winrate = matches > 0 ? Math.round((wins / matches) * 100) : 0;

    let kills = 0;
    let deaths = 0;
    const comp = segments.find((s) => s._id?.segmentId === 'competitions');
    const compData = comp ? Object.values(comp.segments || {})[0] : null;
    if (compData) {
      kills = parseInt(compData.m3, 10) || 0;
      deaths = parseInt(compData.m4, 10) || 0;
    }
    const kd = deaths > 0 ? (kills / deaths).toFixed(2) : '0.00';
    const rating = (parseFloat(lifetime.k5) || parseFloat(compData?.k5) || 0).toFixed(2);

    const response = {
      search: { player_id: user.id, nickname: user.nickname },
      details: {
        avatar: user.avatar || null,
        country: (user.country || 'ru').toUpperCase(),
        games: {
          cs2: {
            faceit_elo: cs2.faceit_elo || 0,
            skill_level: cs2.skill_level || 1,
          },
        },
      },
      stats: {
        lifetime: {
          'Average K/D Ratio': kd,
          'Faceit Rating': rating,
          'Win Rate %': winrate,
          ADR: '0.0',
          Matches: matches,
        },
      },
    };

    console.log(`[${nickname}] ✅ ELO: ${cs2.faceit_elo} | LV: ${cs2.skill_level} | K/D: ${kd} | Rating: ${rating} | Win: ${winrate}% | матчей: ${matches}`);

    setCache(cacheKey, response);
    res.json(response);
  } catch (err) {
    console.error(`[${nickname}] ошибка:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'ok', cached: cache.size }));

app.listen(PORT, () => {
  console.log(`🚀 FACEIT Live API v7 → http://localhost:${PORT}`);
});

// === END OF FILE ===