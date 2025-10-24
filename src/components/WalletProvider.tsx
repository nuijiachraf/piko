'use client';

import '@rainbow-me/rainbowkit/styles.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { getDefaultConfig, RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { WagmiProvider, useAccount } from 'wagmi';
import { base } from 'wagmi/chains';
import { http } from 'viem';
import React, { createContext, useContext } from 'react';

const queryClient = new QueryClient();

// Build wagmi/rainbowkit config
const config = getDefaultConfig({
  appName: 'Cubey Mini Game',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? '',
  chains: [base],
  transports: {
    [base.id]: http(),
  },
});

// Create Wallet Context
type WalletContextType = {
  walletAddress: string | null;
};
const WalletContext = createContext<WalletContextType>({ walletAddress: null });

// Hook to use wallet context
export const useWallet = () => useContext(WalletContext);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <WalletContextProvider>{children}</WalletContextProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

// Inner provider that tracks the connected wallet
function WalletContextProvider({ children }: { children: React.ReactNode }) {
  const { address } = useAccount(); // wagmi hook
  return (
    <WalletContext.Provider value={{ walletAddress: address ?? null }}>
      {children}
    </WalletContext.Provider>
  );
}
