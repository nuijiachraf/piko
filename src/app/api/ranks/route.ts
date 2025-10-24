// src/app/api/ranks/route.ts
import { NextRequest, NextResponse } from 'next/server';

// Use a global variable that persists during development
// In production, you should use a database
const globalForRanks = globalThis as unknown as {
  ranks: { address: string; score: number }[] | undefined;
};

if (!globalForRanks.ranks) {
  globalForRanks.ranks = [];
}

const ranks = globalForRanks.ranks;

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { address, score } = body;

  // replace existing score for same wallet if higher
  const existing = ranks.find(r => r.address === address);
  if (existing) {
    if (score > existing.score) existing.score = score;
  } else {
    ranks.push({ address, score });
  }

  // keep only top 10 scores
  ranks.sort((a, b) => b.score - a.score);
  if (ranks.length > 10) {
    ranks.splice(10); // Remove items after index 10 instead of reassigning
  }

  return NextResponse.json({ success: true });
}

export async function GET() {
  return NextResponse.json(ranks);
}
