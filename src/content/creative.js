// Creative work: video reels (files in /public/media) and live web builds.
// To add a reel: put name.mp4 + name.jpg (poster) in public/media and add an item.
// silent: true hides the sound button for videos without audio.
export const creative = {
  eyebrow: { en: '04 / Creative', ar: '04 / الإبداع' },
  title: { en: 'Creative & motion work', ar: 'أعمال إبداعية وموشن' },
  intro: { en: 'Ads, reels and websites I make with code and AI — Remotion, GSAP, Three.js and an agentic video pipeline. Real client work for Sport Island and others.', ar: 'إعلانات وريلز ومواقع أصنعها بالبرمجة والذكاء الاصطناعي — Remotion و GSAP و Three.js ونظام فيديو وكيلي. أعمال حقيقية لعملاء مثل Sport Island وغيرهم.' },
  reels: [
    { src: 'media/sport-island-delivery-reel.mp4', poster: 'media/sport-island-delivery-reel.jpg', title: { en: 'Delivery reel', ar: 'ريل التوصيل' }, client: 'Sport Island', note: { en: 'Arabic voiceover, motion graphics', ar: 'تعليق صوتي عربي وموشن جرافيك' } },
    { src: 'media/sport-island-last-day.mp4', poster: 'media/sport-island-last-day.jpg', title: { en: 'Last-day offer', ar: 'عرض اليوم الأخير' }, client: 'Sport Island', note: { en: 'Pre-White-Friday campaign', ar: 'حملة ما قبل الوايت فرايدي' } },
    { src: 'media/sport-island-brand-intro.mp4', poster: 'media/sport-island-brand-intro.jpg', title: { en: 'Brand intro', ar: 'مقدمة العلامة' }, client: 'Sport Island', note: { en: 'Logo animation in Remotion', ar: 'تحريك الشعار بـ Remotion' }, silent: true },
  ],
  web: {
    label: { en: 'Web builds', ar: 'مواقع ويب' },
    items: [
      { name: 'UC-Tech', text: { en: 'Company website for a cloud provider', ar: 'موقع شركة مزوّد خدمات سحابية' }, href: 'https://uc-tech.cloud' },
      { name: 'Kunooz Al-Sharq', text: { en: 'Cinematic 3D jewellery site, AR/EN', ar: 'موقع مجوهرات سينمائي ثلاثي الأبعاد، عربي/إنجليزي' }, href: 'https://dyia-alqaisi.github.io/kunooz-alsharq-portfolio/' },
      { name: 'Ashraf Al Qaisse', text: { en: 'Cardiac specialist portfolio + NFC card', ar: 'موقع طبيب قلب + بطاقة NFC' }, href: 'https://dyia-alqaisi.github.io/ashraf-alqaisse-portfolio/' },
      { name: 'Jewelry Showcase', text: { en: 'Two-theme bilingual showcase', ar: 'معرض ثنائي اللغة بنمطين' }, href: 'https://dyia-alqaisi.github.io/jewelry-showcase/' },
    ],
  },
  tools: ['Remotion', 'GSAP', 'Three.js', 'DaVinci Resolve', 'Runway', 'Canva', 'Adobe', 'FFmpeg'],
  sound: { on: { en: 'Sound on', ar: 'الصوت يعمل' }, off: { en: 'Muted', ar: 'صامت' } },
};
