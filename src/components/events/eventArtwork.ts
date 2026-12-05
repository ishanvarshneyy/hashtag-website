import type { EventArtwork } from './EventGallery'

const artwork: Record<string, [string, string][]> = {
  hacktivate2: [
    ['hacktivate2-1st.webp', 'Hacktivate 2.0 winners · Dev Matrix'],
    ['hacktivate2-2nd.webp', 'First runner-up · Subway Coders'],
    ['hacktivate2-3rd.webp', 'Second runner-up · The Future'],
  ],
  'wizards-quest': [['wizards-quest-winners.webp', 'Wizard’s Quest champions']],
  'brand-brawl': [
    ['brandbrawl25-1st.webp', 'Brand Brawl 2025 winners · Team Tech Twins'],
    ['brandbrawl25-2nd.webp', 'First runner-up · Team Gryffin Coders'],
    ['brandbrawl25-3rd.webp', 'Second runner-up · Team Phoenix'],
  ],
  'prompt-a-thon': [
    ['promptathon-1st.webp', 'Prompt-a-Thon winners · Team AM'],
    ['promptathon-2nd.webp', 'First runner-up · Prompt Fusion'],
    ['promptathon-3rd.webp', 'Second runner-up · CodeVibe'],
    ['promptathon-special.webp', 'Special mention · Data Crafters'],
  ],
  troubleshoot: [
    ['troubleshoot-1st.webp', 'TroubleShoot winners · White Wings'],
    ['troubleshoot-2nd.webp', 'First runner-up · Team MEDIQ'],
    ['troubleshoot-3rd.webp', 'Second runner-up · Team 404 Founders'],
  ],
  codetrek: [
    ['codetrek25-1st.webp', 'CodeTrek January 2025 winners · Team Queue'],
    ['codetrek25-2nd.webp', 'First runners-up · Team Tech Titans and Team CodeBusters'],
    ['codetrek25-3rd.webp', 'Second runner-up · Team TrioCode'],
  ],
  'hacktivate-1': [
    ['hacktivate1-1st.jpg', 'Hacktivate 1.0 winners · GDEC ELITES'],
    ['hacktivate1-2nd.jpg', 'First runner-up · CODE HUNTER'],
    ['hacktivate1-3rd.jpg', 'Second runner-up · FARZI'],
  ],
  'hack-battle': [
    ['valorant-showdown.jpg', 'Valorant showdown'],
    ['vct-action.jpg', 'A match in progress'],
    ['players.jpg', 'Players at the tournament'],
  ],
}

export function getEventArtwork(id: string, title: string, poster?: string): EventArtwork[] {
  return [
    ...(poster ? [{ src: poster, caption: `${title} event poster` }] : []),
    ...(artwork[id] ?? []).map(([file, caption]) => ({ src: `/images/Blogs/${file}`, caption })),
  ]
}
