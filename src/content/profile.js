// Personal details, links and navigation. Edit text here; the site updates automatically.
export const profile = {
  name: { en: 'Dyia Alqaisi', ar: 'Dyia Alqaisi' },   // the name is shown in Latin letters in both languages
  initials: 'DA',
  role: { en: 'AI Engineer & Cloud Solution Architect', ar: 'هندسة الذكاء الاصطناعي ومعمارية الحلول السحابية' },
  location: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' },
  cv: 'Dyia_Alqaisi_CV.pdf', // file in /public
  vcard: 'Dyia_Alqaisi.vcf', // file in /public
  links: {
    linkedin: 'https://www.linkedin.com/in/dyia-alqaisi',
    github: 'https://github.com/Dyia-Alqaisi',
    youtube: 'https://youtube.com/@alq-ai',
    email: 'dyiajob@gmail.com',
    whatsapp: 'https://wa.me/962786959679',
    phone: '+962786959679',
  },
};

// Order here = order in the menu. Only sections that exist on the page are shown.
export const nav = [
  { id: 'experience', label: { en: 'Experience', ar: 'الخبرات' } },
  { id: 'work', label: { en: 'Work', ar: 'الأعمال' } },
  { id: 'cloud', label: { en: 'Cloud', ar: 'السحابة' } },
  { id: 'skills', label: { en: 'Skills', ar: 'المهارات' } },
  { id: 'about', label: { en: 'About', ar: 'نبذة' } },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
];

// Small interface labels.
export const ui = {
  skip: { en: 'Skip to content', ar: 'انتقل إلى المحتوى' },
  menu: { en: 'Menu', ar: 'القائمة' },
  switchLang: { en: 'اقرأ بالعربية', ar: 'Read in English' },
  toLight: { en: 'Switch to light mode', ar: 'الوضع الفاتح' },
  toDark: { en: 'Switch to dark mode', ar: 'الوضع الداكن' },
};
