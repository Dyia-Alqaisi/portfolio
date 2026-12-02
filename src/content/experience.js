// Work experience, newest first. Add a new object at the top for a new role.
// `caseId` links a role to a case study in projects.js.
export const experience = {
  eyebrow: { en: '01 / Experience', ar: '01 / الخبرات' },
  title: { en: 'Experience', ar: 'الخبرات' },
  intro: { en: 'AI engineering and cloud solution work, in parallel.', ar: 'هندسة الذكاء الاصطناعي وحلول السحابة، جنباً إلى جنب.' },
  seeCase: { en: 'See the case study', ar: 'شاهد دراسة الحالة' },
  items: [
    {
      company: 'TJDEED Technology',
      role: { en: 'Artificial Intelligence Engineer Intern', ar: 'تدريب في هندسة الذكاء الاصطناعي' },
      date: { en: 'Oct 2026 — Present', ar: 'تشرين الأول 2026 — الآن' },
      text: {
        en: 'Built Mu’ayin, an AI car-damage inspection app for motor insurance: three vision models, a rule-based price engine in JOD and an insurer review workflow, deployed with a live demo. Structured training in ML, deep learning, LLMs and agentic AI.',
        ar: 'بنيت مُعاين، تطبيق فحص أضرار السيارات بالذكاء الاصطناعي لتأمين المركبات: ثلاثة نماذج رؤية، ومحرك تسعير بالقواعد بالدينار، وسير مراجعة لشركة التأمين، منشور مع تجربة حية. إلى جانب تدريب منظّم في تعلّم الآلة والتعلّم العميق والنماذج اللغوية والذكاء الوكيلي.',
      },
      tags: ['Computer Vision', 'YOLO-seg', 'FastAPI', 'React', 'Modal'],
      caseId: 'muayin',
    },
    {
      company: 'United Cloud Technologies (UC-Tech)',
      role: { en: 'Cloud Solution Architect — Part-time', ar: 'معمارية الحلول السحابية — دوام جزئي' },
      date: { en: 'Jul 2026 — Present', ar: 'تموز 2026 — الآن' },
      text: { en: 'Design server architectures and pricing for clients, handle client meetings and follow-up. Built the company website, uc-tech.cloud.', ar: 'تصميم معماريات الخوادم وتسعيرها للعملاء، وإدارة اجتماعات العملاء ومتابعتهم. بنيت موقع الشركة uc-tech.cloud.' },
      tags: ['Cloud Architecture', 'Huawei Cloud', 'Pricing', 'Client meetings'],
      link: 'https://uc-tech.cloud',
      caseId: 'cloud',
    },
    {
      company: 'AugentisAI',
      role: { en: 'AI Agents & Automation Intern', ar: 'تدريب في وكلاء الذكاء الاصطناعي والأتمتة' },
      date: { en: 'May 2026 — Jun 2026', ar: 'أيار 2026 — حزيران 2026' },
      text: { en: 'Built and tested Power Platform and Dataverse automation flows, connected data sources, and documented business process automations.', ar: 'بناء واختبار تدفقات أتمتة على Power Platform و Dataverse، وربط مصادر البيانات، وتوثيق أتمتة العمليات.' },
      tags: ['Power Platform', 'Dataverse', 'Automation'],
    },
  ],
};
