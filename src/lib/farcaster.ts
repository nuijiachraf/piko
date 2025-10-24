// src/lib/farcaster.ts
export async function getFarcasterDisplayName(address: string): Promise<string | null> {
  // Placeholder.
  // To integrate with Farcaster:
  // 1. Use Farcaster's public API (if available) or GraphQL to query the user by wallet address.
  // 2. If a user exists, return their displayName or username.
  //
  // Example pseudo:
  // const res = await fetch(`https://api.farcaster.xyz/whatever?address=${address}`);
  // if (res.ok) return (await res.json()).displayName || null;
  //
  // For now we return null so the UI will use address as the display name.
  return null;
}
