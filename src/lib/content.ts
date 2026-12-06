export type Lang = 'en' | 'ar';

export const APP_URL = 'https://omegahq.github.io/omega-app/';
export const APK_URL = 'https://github.com/omegahq/omega-app/releases/latest/download/omega-latest.apk';
export const RELEASES_URL = 'https://github.com/omegahq/omega-app/releases';
export const REPO_URL = 'https://github.com/omegahq/omega-app';
export const SITE_URL = 'https://omegahq.github.io';

/** Page paths per language. The toggle swaps between these, so it stays on the same page. */
export const paths: Record<Lang, string> = { en: '/', ar: '/ar/' };

type Item = { title: string; body: string };

export type Copy = {
  metaTitle: string;
  metaDescription: string;
  skip: string;
  nav: { who: string; features: string; how: string };
  toggleLabel: string;
  toggleAria: string;
  theme: { label: string; light: string; dark: string; system: string };
  hero: { eyebrow: string; title: string; titleAccent: string; lead: string; download: string; tryNow: string; note: string; releases: string };
  about: { title: string; body: string; body2: string };
  skills: { title: string; items: string[] };
  who: { title: string; lead: string; items: Item[] };
  features: { title: string; lead: string; items: Item[] };
  shots: { title: string; lead: string; captions: string[]; placeholder: string };
  how: { title: string; lead: string; steps: Item[] };
  closing: { title: string; body: string };
  disclaimer: string;
  footer: { source: string; rights: string };
};

export const copy: Record<Lang, Copy> = {
  en: {
    metaTitle: 'Omega: cognitive training and memory care',
    metaDescription:
      'Omega helps adults keep their thinking sharp, helps parents follow a child’s progress, and helps families care for someone with memory loss. Arabic and English.',
    skip: 'Skip to content',
    nav: { who: 'Who it is for', features: 'What it does', how: 'How it works' },
    toggleLabel: 'العربية',
    toggleAria: 'Read this page in Arabic',
    theme: { label: 'Theme', light: 'Light', dark: 'Dark', system: 'System' },
    hero: {
      eyebrow: 'Cognitive training and memory care',
      title: 'Keep your mind sharp.',
      titleAccent: 'Look after the people who matter.',
      lead: 'Omega checks and trains memory, attention, problem solving, visual and reasoning skills. It also gives families a quiet, structured way to care for someone with memory loss.',
      download: 'Download',
      tryNow: 'Try now',
      note: 'Download the Android app, or try it in your browser with nothing to install.',
      releases: 'All releases'
    },
    about: {
      title: 'What Omega is',
      body: 'Omega is a cognitive and memory-care app. It helps adults keep their thinking sharp, and helps families and carers look after someone with memory loss.',
      body2: 'It is Arabic-first with full right-to-left layout and an English option, and it runs on Android, iOS, Linux and the web from one codebase.'
    },
    skills: {
      title: 'Five skills, assessed and trained',
      items: ['Memory', 'Attention', 'Problem solving', 'Visual skills', 'Reasoning']
    },
    who: {
      title: 'Built for three kinds of people',
      lead: 'One account can hold several people, so you can switch between yourself and the people you look after.',
      items: [
        { title: 'Individuals', body: 'Check where your memory, attention and reasoning stand, then train them with short games.' },
        { title: 'Parents', body: 'Set up a profile for your child and follow their progress from a parent dashboard.' },
        { title: 'Carers and families', body: 'Build a memory bank of photos and stories for someone with memory loss, and run guided recall sessions together.' }
      ]
    },
    features: {
      title: 'What Omega does',
      lead: 'Everything is in one app, with the same layout in Arabic and English.',
      items: [
        { title: 'Skill assessments', body: 'Five assessments, three short games each. Omega scores accuracy and works out reaction time from your answers.' },
        { title: 'A profile and a plan', body: 'After an assessment you get a cognitive profile, a personalized plan and a weekly schedule.' },
        { title: 'Training games', body: 'Practice the same five skills with clear instructions, levels for each skill and a summary when you finish.' },
        { title: 'Progress and parent dashboard', body: 'A weekly chart and a history for each skill. Follow a child or a care profile from the dashboard.' },
        { title: 'Parent and child profiles', body: 'One account holds several people. Switch between yourself, your child and the people you care for.' },
        { title: 'Memory bank', body: 'Keep photos and notes for each person. Photos are stored privately and only shown to the signed-in owner of the account.' },
        { title: 'Voice companion', body: 'A spoken recall session: it shows one memory at a time, asks short prompts, and you answer out loud.' },
        { title: 'Arabic and English', body: 'Arabic with full right-to-left layout, and English. Every string in the app has both.' }
      ]
    },
    shots: {
      title: 'See the app',
      lead: 'A look at Omega on a phone.',
      captions: ['Home', 'Progress', 'Memory bank', 'Games hub'],
      placeholder: 'Screenshot'
    },
    how: {
      title: 'How it works',
      lead: 'A simple loop you can repeat each week.',
      steps: [
        { title: 'Assess', body: 'Take a short assessment in the skill you want to understand.' },
        { title: 'Understand', body: 'See your cognitive profile and the plan Omega builds from it.' },
        { title: 'Train', body: 'Play the training games on your weekly schedule.' },
        { title: 'Follow progress', body: 'Watch the weekly chart and each skill’s history over time.' }
      ]
    },
    closing: {
      title: 'Try Omega in your browser',
      body: 'Download the app for Android, or open the web version and create an account with email and password or Google. No install needed.'
    },
    disclaimer: 'Omega is a training and tracking tool. Its results are not a medical diagnosis.',
    footer: { source: 'Source code on GitHub', rights: 'Omega' }
  },
  ar: {
    metaTitle: 'أوميغا: تدريب إدراكي ورعاية للذاكرة',
    metaDescription:
      'أوميغا تساعد البالغين على الحفاظ على حدة تفكيرهم، وتساعد الأهل على متابعة تقدّم أطفالهم، وتساعد العائلات في رعاية من يعاني من فقدان الذاكرة. بالعربية والإنجليزية.',
    skip: 'تخطَّ إلى المحتوى',
    nav: { who: 'لمن هو؟', features: 'ماذا يقدّم؟', how: 'كيف يعمل؟' },
    toggleLabel: 'English',
    toggleAria: 'اقرأ هذه الصفحة بالإنجليزية',
    theme: { label: 'السمة', light: 'فاتح', dark: 'داكن', system: 'النظام' },
    hero: {
      eyebrow: 'تدريب إدراكي ورعاية للذاكرة',
      title: 'حافظ على حدّة ذهنك.',
      titleAccent: 'واعتنِ بمن يهمّونك.',
      lead: 'أوميغا تقيس مهارات الذاكرة والانتباه وحل المشكلات والمهارات البصرية والتفكير المنطقي وتدرّبها. كما تمنح العائلات طريقة هادئة ومنظّمة لرعاية من يعاني من فقدان الذاكرة.',
      download: 'تحميل',
      tryNow: 'جرّب الآن',
      note: 'حمّل تطبيق أندرويد، أو جرّبه في المتصفح دون تثبيت.',
      releases: 'كل الإصدارات'
    },
    about: {
      title: 'ما هي أوميغا؟',
      body: 'أوميغا تطبيق للتدريب الإدراكي ورعاية الذاكرة. يساعد البالغين على الحفاظ على حدّة تفكيرهم، ويساعد العائلات ومقدّمي الرعاية في العناية بمن يعاني من فقدان الذاكرة.',
      body2: 'التطبيق بالعربية أولاً بتخطيط كامل من اليمين إلى اليسار مع خيار الإنجليزية، ويعمل على أندرويد وiOS ولينكس والويب من قاعدة شيفرة واحدة.'
    },
    skills: {
      title: 'خمس مهارات، تُقاس وتُدرَّب',
      items: ['الذاكرة', 'الانتباه', 'حل المشكلات', 'المهارات البصرية', 'التفكير المنطقي']
    },
    who: {
      title: 'مصمَّم لثلاث فئات',
      lead: 'يمكن لحساب واحد أن يضم عدة أشخاص، فتنتقل بين نفسك ومن تعتني بهم.',
      items: [
        { title: 'الأفراد', body: 'اعرف مستوى ذاكرتك وانتباهك وتفكيرك، ثم درّبها بألعاب قصيرة.' },
        { title: 'الأهل', body: 'أنشئ ملفاً لطفلك وتابع تقدّمه من لوحة متابعة خاصة بالأهل.' },
        { title: 'مقدّمو الرعاية والعائلات', body: 'ابنِ بنك ذكريات من الصور والقصص لمن يعاني من فقدان الذاكرة، وأجروا معاً جلسات تذكّر موجَّهة.' }
      ]
    },
    features: {
      title: 'ماذا تقدّم أوميغا؟',
      lead: 'كل شيء في تطبيق واحد، بالتخطيط نفسه بالعربية والإنجليزية.',
      items: [
        { title: 'تقييم المهارات', body: 'خمسة تقييمات، في كل منها ثلاث ألعاب قصيرة. تحتسب أوميغا الدقة وتستخلص زمن الاستجابة من إجاباتك.' },
        { title: 'ملف ذهني وخطة', body: 'بعد التقييم تحصل على ملف إدراكي وخطة مخصّصة وجدول أسبوعي.' },
        { title: 'ألعاب تدريب', body: 'تدرّب على المهارات الخمس نفسها بتعليمات واضحة ومستويات لكل مهارة وملخّص عند الانتهاء.' },
        { title: 'التقدّم ولوحة الأهل', body: 'رسم بياني أسبوعي وسجل لكل مهارة. تابع طفلاً أو ملف رعاية من لوحة المتابعة.' },
        { title: 'ملفات للأهل والأطفال', body: 'حساب واحد يضم عدة أشخاص. انتقل بين نفسك وطفلك ومن تعتني بهم.' },
        { title: 'بنك الذكريات', body: 'احتفظ بالصور والملاحظات لكل شخص. تُخزَّن الصور بشكل خاص ولا يراها إلا صاحب الحساب المسجَّل دخوله.' },
        { title: 'رفيق صوتي', body: 'جلسة تذكّر بالصوت: تعرض ذكرى واحدة في كل مرة وتطرح أسئلة قصيرة، وتجيب أنت بصوتك.' },
        { title: 'العربية والإنجليزية', body: 'العربية بتخطيط كامل من اليمين إلى اليسار، والإنجليزية. لكل نص في التطبيق نسختان.' }
      ]
    },
    shots: {
      title: 'شاهد التطبيق',
      lead: 'لمحة عن أوميغا على الهاتف.',
      captions: ['الرئيسية', 'التقدّم', 'بنك الذكريات', 'مركز الألعاب'],
      placeholder: 'لقطة شاشة'
    },
    how: {
      title: 'كيف يعمل؟',
      lead: 'دورة بسيطة يمكنك تكرارها كل أسبوع.',
      steps: [
        { title: 'قيِّم', body: 'أجرِ تقييماً قصيراً في المهارة التي تريد فهمها.' },
        { title: 'افهم', body: 'اطّلع على ملفك الإدراكي والخطة التي تبنيها أوميغا منه.' },
        { title: 'تدرّب', body: 'العب ألعاب التدريب وفق جدولك الأسبوعي.' },
        { title: 'تابع التقدّم', body: 'راقب الرسم البياني الأسبوعي وسجل كل مهارة مع الوقت.' }
      ]
    },
    closing: {
      title: 'جرّب أوميغا من متصفحك',
      body: 'حمّل تطبيق أندرويد، أو افتح نسخة الويب وأنشئ حساباً بالبريد وكلمة المرور أو عبر جوجل. لا حاجة إلى تثبيت.'
    },
    disclaimer: 'أوميغا أداة للتدريب والمتابعة، ونتائجها ليست تشخيصاً طبياً.',
    footer: { source: 'الشيفرة المصدرية على GitHub', rights: 'أوميغا' }
  }
};
