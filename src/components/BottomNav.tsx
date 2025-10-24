// src/components/BottomNav.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const path = usePathname();
  const items = [
    { href: '/home', label: 'Home' },
    { href: '/profile', label: 'Profile' },
    { href: '/rank', label: 'Rank' },
    { href: '/rewards', label: 'Rewards' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      left: 0, right: 0, bottom: 12,
      display: 'flex', justifyContent: 'center', pointerEvents: 'none'
    }}>
      <div style={{ pointerEvents: 'auto', background: '#0b0b0b', padding: 8, borderRadius: 999, display:'flex', gap:12 }}>
        {items.map(it => (
          <Link key={it.href} href={it.href}>
            <div style={{ padding:'8px 12px', borderRadius: 8, background: path === it.href ? 'rgba(127,90,240,0.12)' : 'transparent' }}>
              {it.label}
            </div>
          </Link>
        ))}
      </div>
    </nav>
  );
}
