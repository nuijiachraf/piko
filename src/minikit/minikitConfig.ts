// src/minikit/minikitConfig.ts
const ROOT_URL = process.env.NEXT_PUBLIC_NEXT_URL || 'https://piko-omega.vercel.app/';

export const minikitConfig = {
  accountAssociation: {
    header: '', // fill in server-signed header
    payload: '', // fill in base64 payload
    signature: '', // signature of payload
  },
  miniapp: {
    version: '1',
    name: 'Piko',
    subtitle: 'Runner',
    description: 'Runner game with wallet sign-in',
    screenshotUrls: [`${ROOT_URL}/screenshot-portrait.png`],
    iconUrl: `${ROOT_URL}/favicon.ico`,
    splashImageUrl: `${ROOT_URL}/splash.png`,
    splashBackgroundColor: '#000000',
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: 'games',
    tags: ['game','runner','base','farcaster'],
    heroImageUrl: `${ROOT_URL}/splash.png`,
    tagline: '',
    ogTitle: 'Cubey Runner',
    ogDescription: 'Play the Cubey runner!',
    ogImageUrl: `${ROOT_URL}/splash.png`,
  },
} as const;
