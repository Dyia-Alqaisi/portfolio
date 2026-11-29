// Creative work: video reels (files in /public/media) and live web builds.
// To add a reel: put name.mp4 + name.jpg (poster) in public/media and add an item.
// silent: true hides the sound button for videos without audio.
export const creative = {
  eyebrow: { en: '04 / Creative' },
  title: { en: 'Creative & motion work' },
  intro: { en: 'Ads, reels and websites I make with code and AI — Remotion, GSAP, Three.js and an agentic video pipeline. Real client work for Sport Island and others.' },
  reels: [
    { src: 'media/sport-island-delivery-reel.mp4', poster: 'media/sport-island-delivery-reel.jpg', title: { en: 'Delivery reel' }, client: 'Sport Island', note: { en: 'Arabic voiceover, motion graphics' } },
    { src: 'media/sport-island-last-day.mp4', poster: 'media/sport-island-last-day.jpg', title: { en: 'Last-day offer' }, client: 'Sport Island', note: { en: 'Pre-White-Friday campaign' } },
    { src: 'media/sport-island-brand-intro.mp4', poster: 'media/sport-island-brand-intro.jpg', title: { en: 'Brand intro' }, client: 'Sport Island', note: { en: 'Logo animation in Remotion' }, silent: true },
  ],
  web: {
    label: { en: 'Web builds' },
    items: [
      { name: 'UC-Tech', text: { en: 'Company website for a cloud provider' }, href: 'https://uc-tech.cloud' },
      { name: 'Kunooz Al-Sharq', text: { en: 'Cinematic 3D jewellery site, AR/EN' }, href: 'https://dyia-alqaisi.github.io/kunooz-alsharq-portfolio/' },
      { name: 'Ashraf Al Qaisse', text: { en: 'Cardiac specialist portfolio + NFC card' }, href: 'https://dyia-alqaisi.github.io/ashraf-alqaisse-portfolio/' },
      { name: 'Jewelry Showcase', text: { en: 'Two-theme bilingual showcase' }, href: 'https://dyia-alqaisi.github.io/jewelry-showcase/' },
    ],
  },
  tools: ['Remotion', 'GSAP', 'Three.js', 'DaVinci Resolve', 'Runway', 'Canva', 'Adobe', 'FFmpeg'],
  sound: { on: { en: 'Sound on' }, off: { en: 'Muted' } },
};
