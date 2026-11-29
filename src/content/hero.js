// Top of the page.
export const hero = {
  eyebrow: { en: 'Applied Intelligence', ar: 'ذكاء اصطناعي تطبيقي' },
  buildPrefix: { en: 'I build', ar: 'أبني' },
  // Phrases that rotate after buildPrefix
  rotating: [
    { en: 'machine learning models', ar: 'نماذج تعلّم الآلة' },
    { en: 'computer vision systems', ar: 'أنظمة رؤية حاسوبية' },
    { en: 'LLM & RAG pipelines', ar: 'أنظمة نماذج لغوية و RAG' },
    { en: 'AI agents that do real work', ar: 'وكلاء ذكاء اصطناعي ينجزون عملاً حقيقياً' },
    { en: 'edge AI on tiny chips', ar: 'ذكاء اصطناعي على شرائح صغيرة' },
  ],
  lead: {
    en: 'AI Engineer in Amman. I turn models into working systems — from training and evaluation to agents, embedded devices and the cloud they run on.', ar: 'من عمّان، أحوّل النماذج إلى أنظمة تعمل فعلاً — من التدريب والتقييم إلى الوكلاء والأجهزة المدمجة والسحابة التي تعمل عليها.',
  },
  cta: {
    work: { en: 'View my work', ar: 'شاهد أعمالي' },
    contact: { en: 'Save contact', ar: 'احفظ جهة الاتصال' },
    cv: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
  },
  // Real, measured numbers only.
  stats: [
    { value: '99.71%', label: { en: 'Image classifier test accuracy', ar: 'دقة مصنّف الصور على بيانات الاختبار' } },
    { value: '~91%', label: { en: 'Stress classification, Rukon360°', ar: 'تصنيف التوتر، ركن360°' } },
    { value: '0.955', label: { en: 'AUC-ROC, GAN fraud detection', ar: 'AUC-ROC، كشف الاحتيال بشبكات GAN' } },
    { value: '3.73', label: { en: 'GPA, BSc Artificial Intelligence', ar: 'المعدل، بكالوريوس الذكاء الاصطناعي' } },
  ],
};
