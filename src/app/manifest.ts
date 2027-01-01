import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Mahdi Mohammadi | Portfolio',
    short_name: 'mhdio64',
    description: 'Linux SysAdmin & AI Engineer portfolio and interactive terminal workspace.',
    start_url: '/',
    display: 'standalone',
    background_color: '#161e20',
    theme_color: '#c89068',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/favicon-64.png', sizes: '64x64', type: 'image/png' },
    ],
  };
}
