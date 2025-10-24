// src/app/layout.tsx
import './globals.css';
import { WalletProvider } from '../components/WalletProvider';

export const metadata = {
  title: 'Cubey Mini Game',
  description: 'Mini runner game with wallet login (Base/Farcaster)',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ 
        backgroundImage: 'url(/images/background-main.png)', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        margin: 0,
        padding: 0
      }}>
        <WalletProvider>{children}</WalletProvider>
      </body>
    </html>
  );
}
