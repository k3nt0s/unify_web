const API_BASE = '/api';

export async function fetchPlayerFull(nickname) {
  const res = await fetch(
    `${API_BASE}/player-full/${encodeURIComponent(nickname)}?t=${Date.now()}`,
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error(`Failed to fetch ${nickname}`);
  return res.json();
}

export async function fetchAllPlayers(nicknames) {
  return Promise.allSettled(
    nicknames.map(async (nick) => {
      try {
        const data = await fetchPlayerFull(nick);
        return { nickname: nick, ...data, success: true };
      } catch (e) {
        return { nickname: nick, success: false, error: e.message };
      }
    })
  );
}

export function extractPlayerStats(fullData) {
  if (!fullData?.stats?.lifetime) return null;

  const lt = fullData.stats.lifetime;
  const elo = fullData.details?.games?.cs2?.faceit_elo || 0;
  const matches = parseInt(lt.Matches) || 0;

  if (!matches) return null;

  return {
    kd: (parseFloat(lt['Average K/D Ratio']) || 0).toFixed(2),
    rating: (parseFloat(lt['Faceit Rating']) || 0).toFixed(2),
    winrate: `${Math.round(parseFloat(lt['Win Rate %']) || 0)}%`,
    elo,
    matches,
    adr: (parseFloat(lt.ADR) || 0).toFixed(1),
    skillLevel: fullData.details?.games?.cs2?.skill_level || 1,
  };
}

// === END OF FILE ===