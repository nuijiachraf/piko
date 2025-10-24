// src/app/home/page.tsx
'use client';

import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useBalance } from 'wagmi';
import { formatEther } from 'viem';
import GameCanvas from '../../components/GameCanvas';
import BottomNav from '../../components/BottomNav';
import { useState } from 'react';
import { ethers } from 'ethers';

export default function HomePage() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });
  const [playAuth, setPlayAuth] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  const ethBalance = balance ? parseFloat(formatEther(balance.value)) : 0;

  async function payThxAndPlay() {
    // send a tiny ETH transaction to NEXT_PUBLIC_THX_RECEIVER and wait for confirmation
    if (!window.ethereum) {
      alert('No wallet found');
      return;
    }
    try {
      const provider = new ethers.BrowserProvider(window.ethereum as any);
      const signer = await provider.getSigner();
      const to = (process as any).env.NEXT_PUBLIC_THX_RECEIVER;
      if (!to) {
        alert('Set NEXT_PUBLIC_THX_RECEIVER in .env.local');
        return;
      }

      // amount to send (very small)
      const value = ethers.parseEther('0.00001'); // adjust if desired
      const tx = await signer.sendTransaction({ to, value });
      setTxHash(tx.hash);
      await tx.wait();
      setPlayAuth(true);
      setPlaying(true);
    } catch (err: any) {
      console.error(err);
      alert(err?.message ?? 'Transaction failed or rejected');
    }
  }

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 120 }}>
      <header style={{ padding: 20, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div>
          <h1 style={{ margin: 0 }}>PIKOO</h1>
          <div style={{ color: '#bdbdbd', fontSize: 13 }}>PIKO Runner</div>
        </div>
        <div style={{ display:'flex', gap: 12, alignItems:'center' }}>
          <ConnectButton />
        </div>
      </header>

      <main style={{ display:'grid', placeItems:'center', padding: 20 }}>
        {!playing ? (
          <div style={{ textAlign:'center', width: 920 }}>
            <h2>Play the Runner</h2>
            <p style={{ color:'#bdbdbd' }}>Jump small obstacles and crawl under tall ones. Speed increases over time.</p>

            <div style={{ marginTop: 24 }}>
              {!isConnected ? (
                <div style={{ color:'#ffb86b' }}>Connect your wallet to play</div>
              ) : (
                <>
                  <div style={{ marginBottom:12 }}>
                    <strong>{address}</strong>
                    <div style={{ color:'#bdbdbd', fontSize:13 }}>
                      Balance: {ethBalance.toFixed(6)} ETH
                    </div>
                  </div>

                  <button
                    style={{
                      minWidth: 240,
                      padding: '12px 18px',
                      borderRadius: 999,
                      background: 'linear-gradient(90deg,#0b84ff,#7f5af0)',
                      border: 'none',
                      color:'#fff',
                      fontWeight:700,
                      cursor:'pointer'
                    }}
                    onClick={payThxAndPlay}
                  >
                     Play 
                  </button>

                  {txHash && (
                    <div style={{ marginTop: 10, color: '#bdbdbd', fontSize: 13 }}>
                      TX: {txHash}
                    </div>
                  )}
                </>
              )}
            </div>

            <div style={{ marginTop: 32 }}>
              <Link href="/profile">Go to Profile</Link> · <Link href="/rank">Rank</Link> · <Link href="/rewards">Rewards</Link>
            </div>
          </div>
        ) : (
          <div style={{ width: '100%', maxWidth: 960 }}>
            <GameCanvas onGameOver={() => { setPlaying(false); setPlayAuth(false); }} />
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
