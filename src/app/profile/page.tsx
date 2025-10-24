// src/app/profile/page.tsx
'use client';

import React from 'react';
import BottomNav from '../../components/BottomNav';
import { useAccount } from 'wagmi';
import { getFarcasterDisplayName } from '../../lib/farcaster';

export default function ProfilePage() {
  const { address, isConnected } = useAccount();
  const [displayName, setDisplayName] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function lookup() {
      if (!address) return;
      const name = await getFarcasterDisplayName(address);
      setDisplayName(name);
    }
    lookup();
  }, [address]);

  return (
    <div style={{ minHeight: '100vh', padding: 20 }}>
      <header style={{ padding: 20 }}>
        <h2>Profile</h2>
      </header>

      <main style={{ padding: 20 }}>
        {!isConnected ? (
          <div>Connect wallet to see profile</div>
        ) : (
          <div style={{ maxWidth: 720, background: '#0b0b0b', padding: 16, borderRadius: 12 }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{displayName ?? address}</div>
            <div style={{ color: '#bdbdbd', marginTop: 6 }}>{address}</div>
            <div style={{ marginTop: 12 }}>
              {/* More profile details could go here */}
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
