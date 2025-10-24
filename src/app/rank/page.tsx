// src/app/rank/page.tsx
'use client';
import { useEffect, useState } from 'react';
import BottomNav from '../../components/BottomNav';

type RankEntry = {
  address: string;
  score: number;
};

export default function RankPage() {
  const [ranks, setRanks] = useState<RankEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRanks() {
      try {
        const res = await fetch('/api/ranks');
        if (!res.ok) throw new Error('Failed to fetch');
        const data: RankEntry[] = await res.json();

        // sort by score descending
        data.sort((a, b) => b.score - a.score);

        setRanks(data);
      } catch (err) {
        console.error('Failed to fetch ranks', err);
        // Keep existing ranks on error instead of clearing them
      } finally {
        setLoading(false);
      }
    }

    fetchRanks();

    // optional: refresh leaderboard every 10 seconds
    const interval = setInterval(() => {
      // Don't show loading on refresh, just update silently
      fetchRanks();
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ minHeight: '100vh', padding: 20 }}>
      <header>
        <h2>Leaderboard</h2>
      </header>
      <main style={{ padding: 20 }}>
        {loading ? (
          <div style={{ color: '#bdbdbd' }}>Loading scores...</div>
        ) : ranks.length === 0 ? (
          <div style={{ color: '#bdbdbd' }}>No scores yet. Play the game to be listed!</div>
        ) : (
          <ol>
            {ranks.map((r, i) => (
              <li key={i}>
                {r.address.length > 10 ? r.address.slice(0, 6) + '...' + r.address.slice(-4) : r.address} — Score {r.score}
              </li>
            ))}
          </ol>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
