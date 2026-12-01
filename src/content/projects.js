// Work. `cases` = full case studies (top of the page). `more` = three supporting projects.
// `archive` = compact list. Results always say how they were measured.
export const projects = {
  eyebrow: { en: '02 / Selected work', ar: '02 / أعمال مختارة' },
  title: { en: 'Selected work', ar: 'أعمال مختارة' },
  intro: { en: 'Two systems end to end — what they do, how they were evaluated, and where they fall short.', ar: 'نظامان من البداية إلى النهاية — ماذا يفعلان، وكيف قُيّما، وأين حدودهما.' },
  codeLabel: { en: 'Code', ar: 'الكود' },
  demoLabel: { en: 'Demo', ar: 'تجربة' },
  replay: { en: 'Replay', ar: 'إعادة' },
  enlarge: { en: 'Enlarge screenshot', ar: 'تكبير الصورة' },
  annotation: { en: 'Damage 1 outlined on the car is line 1 of the estimate (real app screen, demo prices).', ar: 'الضرر 1 المحدد على السيارة هو البند 1 في التقدير (شاشة حقيقية من التطبيق، أسعار تجريبية).' },
  close: { en: 'Close', ar: 'إغلاق' },
  labels: {
    flow: { en: 'How it works', ar: 'كيف يعمل' },
    results: { en: 'Results', ar: 'النتائج' },
    limits: { en: 'Honest limits', ar: 'حدود صريحة' },
    stack: { en: 'Stack', ar: 'التقنيات' },
    model: { en: 'Model', ar: 'النموذج' },
    task: { en: 'Task', ar: 'المهمة' },
    score: { en: 'Test result', ar: 'نتيجة الاختبار' },
  },

  cases: [
    {
      id: 'muayin',
      name: 'Mu’ayin · مُعاين',
      kicker: { en: 'TJDEED internship final project · Deployed', ar: 'مشروع التدريب النهائي في تجديد · منشور' },
      title: { en: 'AI car-damage inspection for motor insurance', ar: 'فحص أضرار السيارات بالذكاء الاصطناعي لتأمين المركبات' },
      text: {
        en: 'A customer photographs the damage; three vision models find the damage and the damaged part; written rules turn that into repair-or-replace and a cost range in Jordanian dinars; a person at the insurer reviews the evidence and decides. Built end to end — models, API, app and deployment — in English and Arabic.',
        ar: 'يصوّر العميل الضرر؛ تحدد ثلاثة نماذج رؤية الضرر والقطعة المتضررة؛ ثم تحوّل قواعد مكتوبة ذلك إلى قرار إصلاح أو استبدال ونطاق كلفة بالدينار الأردني؛ ويراجع موظف شركة التأمين الأدلة ويتخذ القرار. بُني من البداية إلى النهاية — النماذج والواجهة البرمجية والتطبيق والنشر — بالعربية والإنجليزية.',
      },
      images: [
        { src: 'projects/muayin/estimate_story_en.jpg', alt: { en: 'Estimate view: damage number 1 on the car is line 1 of the estimate', ar: 'عرض التقدير: الضرر رقم 1 على السيارة هو البند 1 في التقدير' } },
        { src: 'projects/muayin/landing_en.jpg', srcAr: 'projects/muayin/landing_ar.jpg', alt: { en: 'Mu’ayin landing page with a 3D point-cloud car and one outlined damage', ar: 'الصفحة الرئيسية لمُعاين مع سيارة ثلاثية الأبعاد وضرر محدد' } },
      ],
      actions: [
        { kind: 'video', label: { en: 'Watch the 2-minute demo', ar: 'شاهد العرض (دقيقتان)' }, href: 'https://drive.google.com/file/d/11qF4tMD89bKdGFq8MVzGbBJ_Kf12uDvx/view?usp=sharing' },
        { kind: 'demo', label: { en: 'Live demo', ar: 'التجربة الحية' }, href: 'https://dyiaalqaisi99--muayin.us-east.modal.run', note: { en: 'Live demo: sign-in required · demo accounts on request · first load ~30–60 s', ar: 'التجربة الحية: يتطلب تسجيل الدخول · حسابات تجريبية عند الطلب · أول تحميل 30–60 ثانية' } },
        { kind: 'code', label: { en: 'Code', ar: 'الكود' }, href: 'https://github.com/Dyia-Alqaisi/car-damage-ai' },
      ],
      flow: [
        { en: 'Photos', ar: 'الصور' },
        { en: 'Photo check: damage types (M1)', ar: 'فحص الصورة: أنواع الضرر (M1)' },
        { en: 'Damage + part outlines (M2, M3)', ar: 'تحديد الضرر والقطعة (M2، M3)' },
        { en: 'Repair or replace rules', ar: 'قواعد الإصلاح أو الاستبدال' },
        { en: 'JOD estimate', ar: 'تقدير بالدينار' },
        { en: 'Insurer review + PDF', ar: 'مراجعة شركة التأمين + PDF' },
      ],
      results: {
        note: { en: 'Held-out test split of CarDD (frozen stratified split, not the official one): 440 photos for M1 — 281 damaged, 159 clean. AUC is the mean over 6 damage classes. Models were chosen on validation only; the test split was used once per model.', ar: 'مجموعة اختبار منفصلة من CarDD (تقسيم طبقي ثابت، ليس الرسمي): 440 صورة لـ M1 — 281 متضررة و159 سليمة. قيمة AUC هي المتوسط على 6 أنواع ضرر. اختيرت النماذج على مجموعة التحقق فقط، واستُخدمت مجموعة الاختبار مرة واحدة لكل نموذج.' },
        rows: [
          { model: 'M1 · EfficientNet-B0', task: { en: 'Photo check: damage types (multi-label)', ar: 'فحص الصورة: أنواع الضرر (متعدد التسميات)' }, score: 'mean AUC 0.961' },
          { model: 'M2 · YOLO26m-seg', task: { en: 'Outline 6 damage types', ar: 'تحديد 6 أنواع ضرر' }, score: 'mask mAP50 0.710' },
          { model: 'M3 · YOLO26m-seg', task: { en: 'Outline 23 car parts', ar: 'تحديد 23 قطعة' }, score: 'mask mAP50 0.878' },
        ],
      },
      limits: [
        { en: 'Trained on public research photos (CarDD), not Jordanian cars yet', ar: 'مدرّب على صور بحثية عامة (CarDD) وليس على سيارات أردنية بعد' },
        { en: 'Prices are demonstration values, labelled DEMO', ar: 'الأسعار قيم تجريبية ومُعلَّمة بـ DEMO' },
        { en: 'Visible surface damage only; dents and scratches are the hardest', ar: 'الأضرار الظاهرة فقط؛ الانبعاجات والخدوش هي الأصعب' },
        { en: 'The AI never approves or rejects a claim — a person does', ar: 'الذكاء الاصطناعي لا يوافق ولا يرفض أي مطالبة — الإنسان يقرر' },
      ],
      stack: ['PyTorch', 'EfficientNet', 'YOLO-seg', 'FastAPI', 'React', 'TypeScript', 'Three.js', 'Modal'],
    },
    {
      id: 'rukon',
      name: 'Rukon360°',
      kicker: { en: 'Graduation project · Qualified in GJU 3030', ar: 'مشروع تخرج · تأهّل في GJU 3030' },
      title: { en: 'Stress-aware VR military training with Arabic AI reports', ar: 'تدريب عسكري بالواقع الافتراضي يقيس التوتر مع تقارير عربية بالذكاء الاصطناعي' },
      text: {
        en: 'Classifies trainee stress from VR performance plus ECG, EDA, EMG and respiration signals, then writes an Arabic after-action report for each trainee with a local LLM and retrieval.',
        ar: 'يصنّف توتر المتدرّب من أدائه في الواقع الافتراضي ومن إشارات ECG و EDA و EMG والتنفس، ثم يكتب تقريراً عربياً بعد التدريب لكل متدرّب باستخدام نموذج لغوي محلي مع الاسترجاع.',
      },
      metric: { value: '~91%', label: { en: 'stress classification accuracy', ar: 'دقة تصنيف التوتر' } },
      pipeline: [
        { k: { en: 'Inputs', ar: 'المدخلات' }, v: { en: 'VR performance + ECG · EDA · EMG · respiration', ar: 'الأداء في VR + ‏ECG · EDA · EMG · التنفس' } },
        { k: { en: 'Model', ar: 'النموذج' }, v: { en: 'Multimodal deep learning stress classifier', ar: 'مصنّف توتر بالتعلّم العميق متعدد الوسائط' } },
        { k: { en: 'Reasoning', ar: 'الاستدلال' }, v: { en: 'Local LLM with retrieval (RAG)', ar: 'نموذج لغوي محلي مع الاسترجاع (RAG)' } },
        { k: { en: 'Output', ar: 'المخرجات' }, v: { en: 'Arabic after-action report per trainee', ar: 'تقرير ما بعد التدريب بالعربية لكل متدرّب' } },
      ],
      stack: ['Multimodal DL', 'Biosignals', 'Local LLM', 'RAG', 'FastAPI', 'Unity VR'],
      actions: [{ kind: 'code', label: { en: 'Code', ar: 'الكود' }, href: 'https://github.com/Dyia-Alqaisi/military-system' }],
    },
  ],

  moreEyebrow: { en: '04 / More work', ar: '04 / أعمال أخرى' },
  moreTitle: { en: 'More engineering work', ar: 'أعمال هندسية أخرى' },
  more: [
    {
      name: 'Agentic OS',
      kicker: { en: 'AI agents · MCP', ar: 'وكلاء ذكاء اصطناعي · MCP' },
      text: { en: 'One shared skills and memory library for Claude Code, ChatGPT, Gemini and Copilot over MCP, with an Electron control center.', ar: 'مكتبة مهارات وذاكرة مشتركة لـ Claude Code و ChatGPT و Gemini و Copilot عبر MCP، مع لوحة تحكم Electron.' },
      tags: ['MCP', 'Python', 'Electron'],
      visual: 'graph',
      links: [],
    },
    {
      name: 'ESP32-S3 TinyML EmotionCam',
      kicker: { en: 'Edge AI · Computer vision', ar: 'ذكاء طرفي · رؤية حاسوبية' },
      text: { en: 'Real-time, on-device emotion recognition with an INT8 MobileNetV2 on TensorFlow Lite Micro, FreeRTOS tasks and a live web dashboard.', ar: 'تعرّف لحظي على تعابير الوجه على الجهاز نفسه باستخدام MobileNetV2 بدقة INT8 على TensorFlow Lite Micro، مع مهام FreeRTOS ولوحة ويب مباشرة.' },
      tags: ['TinyML', 'TFLite Micro', 'ESP-IDF'],
      visual: 'chip',
      links: [{ label: 'GitHub', href: 'https://github.com/Dyia-Alqaisi/esp32s3-tinyml-emotion-cam' }],
    },
    {
      name: 'Natural Images Classifier',
      kicker: { en: 'Computer vision · Transfer learning', ar: 'رؤية حاسوبية · التعلّم بالنقل' },
      text: { en: 'MobileNetV2 transfer learning on 8 classes, with EXIF-rotation fixes and aspect-ratio padding. 99.71% on the test set.', ar: 'تعلّم بالنقل باستخدام MobileNetV2 على 8 فئات، مع تصحيح دوران EXIF والحشو بحسب نسبة الأبعاد. دقة 99.71% على مجموعة الاختبار.' },
      tags: ['MobileNetV2', 'TensorFlow', 'Keras'],
      visual: 'grid',
      links: [{ label: 'GitHub', href: 'https://github.com/Dyia-Alqaisi/Natural-Images-Project' }],
    },
  ],

  archiveTitle: { en: 'Archive', ar: 'الأرشيف' },
  archive: [
    { name: { en: 'Face Sense — face recognition (DWT + RBF-SVM)', ar: 'Face Sense — التعرّف على الوجوه (DWT + RBF-SVM)' }, href: 'https://github.com/Dyia-Alqaisi/FaceSense-Recognition' },
    { name: { en: 'Fraud detection with GAN oversampling (CTGAN, WGAN-GP) — AUC-ROC 0.955', ar: 'كشف الاحتيال مع توليد العيّنات بـ GAN (CTGAN، WGAN-GP) — AUC-ROC 0.955' } },
    { name: { en: 'XO Arm robot (Niryo, ROS2) — shown to the Minister of Digital Economy', ar: 'ذراع XO الروبوتية (Niryo، ROS2) — عُرضت على وزير الاقتصاد الرقمي' } },
  ],
};
