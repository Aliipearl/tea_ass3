export const KN = { ld: 'صعوبات التعلم', deaf: 'الصم والبكم', blind: 'المكفوفون', autism: 'طيف التوحد' };
export const TN = { lesson: 'الشرح', games: 'الألعاب', tasks: 'الواجبات المنزلية', exam: 'الامتحان' };

export const LINKS = {
  form: 'https://docs.google.com/forms/d/e/1FAIpQLSfLbt5KDW3C108RSE4d7n_JZ5oC7KWbRAyALdEXYbWQyjX2nQ/viewform?usp=publish-editor',
  games: [
    ['🎲 لعبة ١', 'https://wordwall.net/ar/resource/111368977?wwmethod=link&wwref=pv0wptkxv8urdgv2ny1i'],
    ['🧩 لعبة ٢', 'https://wordwall.net/ar/resource/111368111?wwmethod=link&wwref=68gs1fqhrgg44q8zoj99'],
    ['🎯 لعبة ٣', 'https://wordwall.net/ar/resource/111367243?wwmethod=link&wwref=8jvw5icqtoyc0j2j28no'],
  ],
};

export const ANIMALS = [['🐱', 'قطة'], ['🐶', 'كلب'], ['🐘', 'فيل'], ['🐟', 'سمكة'], ['🐦', 'عصفور'], ['🐄', 'بقرة']];
export const QUIZ = [
  { q: 'أين تعيش السمكة؟', o: ['في الماء', 'في الشجرة', 'في السماء'], a: 0 },
  { q: 'أي حيوان يقول «مواء»؟', o: ['الكلب', 'القطة', 'البقرة'], a: 1 },
  { q: 'أي حيوان له خرطوم طويل؟', o: ['العصفور', 'الفيل', 'القطة'], a: 1 },
];

// Teacher password is stored as a SHA-256 hash (not plain text). NOTE: this is a client-side check only.
export const TPH = '10903aa00a8cb0312639814cf589f610a52133e19e1339c899f8fc7cf82638ac';
export const TEACHERS = ['الأستاذ الدكتور عباس الجنزوري (مشرف عام)', 'دكتورة زينب ياسين (مشرف عام)'];

// Full class names so Tailwind can detect them
export const COLORS = {
  ld: 'border-green-400', deaf: 'border-red-400', blind: 'border-sky-400', autism: 'border-yellow-400',
};

export const TRACKS = {
  ld: { icon: '🧠', name: 'صعوبات التعلم', lesson: 'cards', games: 'links', exam: 'form',
    intro: 'أحيانًا نحتاج وقتًا أطول لنتعلم، وهذا لا بأس به! سنتعلم خطوة خطوة بألوان وصور وتكرار ممتع.',
    activity: ['🖍️ لوّن الحيوان الذي تحبه واذكر اسمه.', '✂️ قصّ صور الحيوانات وصنّفها: ماء / أرض / سماء.', '🔁 كرّر اسم كل حيوان ٣ مرات بصوت مرتفع.'] },
  deaf: { icon: '🤟', name: 'الصم والبكم', lesson: 'visual', games: 'memory', exam: 'quiz',
    intro: 'هنا نتعلم بالصور والألوان والكتابة والإشارة، دون الحاجة إلى صوت.',
    activity: ['📷 صوّر فيديو قصيرًا بلغة الإشارة لاسم حيوان.', '🎭 مثّل حركة حيوان وخمّن زملاؤك الاسم.', '🖼️ اربط كل كلمة مكتوبة بصورتها.'] },
  blind: { icon: '👂', name: 'المكفوفون', lesson: 'audio', games: 'memory', exam: 'quiz',
    intro: 'كل شيء هنا يُقرأ بصوت عالٍ. استخدم زر Tab للتنقل وزر Enter للاختيار.',
    activity: ['🎧 استمع إلى الشرح ثم أعد الجملة بصوتك.', '👋 المس مجسّمات الحيوانات وخمّن أسماءها.', '🎵 اسمع صوت الحيوان وقل اسمه.'] },
  autism: { icon: '🧩', name: 'طيف التوحد', lesson: 'autism', games: 'memory', exam: 'quiz',
    intro: 'نتعلم بهدوء وبروتين ثابت وجدول بالصور. كل شيء واضح ومتوقع وبلا إزعاج.',
    activity: ['🗓️ رتّب بطاقات جدول يومك بالصور.', '🧸 العب لعبة الدور مع شخص تثق به.', '🎨 لوّن حيوانًا بلونه الحقيقي ثم سمّه.', '🫧 تمرين هدوء: تنفّس ببطء وعدّ حتى ٤.'] },
};

export const TASKS = {
  ld: ['قصّ بالمقص ٦ بطاقات من ورقة، واكتب على كل بطاقة اسم حيوان، ثم رتّبها: يعيش في الماء / على الأرض / يطير، وصوّرها وارفعها.', 'ارسم بالقلم حيوانين على ورقة، واكتب اسم كل حيوان تحت رسمه، ثم ارفع الصورة.', 'الصق صورة حيوان مقصوصة من جريدة على ورقة، واكتب تحتها ٣ جمل عنه، ثم ارفعها.'],
  deaf: ['قل كلمة «أسد» بلغة الإشارة أمام الهاتف، وصوّر فيديو قصيرًا وارفعه.', 'اكتب بالقلم على ورقة ٥ أسماء حيوانات، وارسم بجانب كل اسم صورته، ثم صوّر الورقة وارفعها.', 'قصّ بالمقص ٤ بطاقات، واكتب على كل بطاقة كلمة وضع تحتها صورتها، وارفع صورة البطاقات.'],
  blind: ['اكتب كلمة «باب» بخط برايل على ورقة سميكة أو كرتون: اضغط النقاط من الخلف بقلم جاف، بمساعدة شخص بالغ، ثم صوّر الورقة وارفعها.', 'اصنع خلية برايل من كرتونة بيض: قصّ مكانًا لـ 6 نقاط (٢×٣) والصق حبوب فول أو عدس لتكوين حرف الألف، ثم ارفع صورتها.', 'سجّل بصوتك على الهاتف ٣ جمل عن حيوان تحبه، وارفع التسجيل الصوتي.'],
  autism: ['قصّ ٥ صور من جريدة أو ارسمها بالقلم، والصقها بالترتيب على ورقة لتصنع جدول يومك (استيقاظ، أكل، دراسة، لعب، نوم)، وارفع صورة الجدول.', 'ارسم بالقلم والورق نمطًا من ٦ أشكال متكررة (دائرة، مربع، دائرة، مربع ...) وأكمله، ثم ارفعه.', 'ارسم حيوانًا تحبه بالألوان واكتب اسمه، واحكِ عنه لشخص تثق به، ثم ارفع الرسمة.'],
};

export const GEN = [
  'افتح بوابة «ولي الأمر» واكتب اسمك واسم ابنك، وتأكد أن اسم ابنك مطابق تمامًا لما يكتبه عند دخوله.',
  'اختر إعاقة ابنك من القائمة ليظهر لك المحتوى المناسب له فقط.',
  'اجلس مع ابنك في أول جلسة، ثم اتركه يتعلم تدريجيًا، وتابع تقدمه من هذه اللوحة.',
];
export const TIPS = {
  ld: ['قسّم المهمة إلى خطوات صغيرة وكافئ كل خطوة.', 'اشرح المعلومة بأكثر من طريقة: صورة وصوت وحركة.', 'اجعل الجلسة قصيرة (حوالي ١٥ دقيقة) مع راحة.', 'امدح مجهوده وليس النتيجة فقط.'],
  deaf: ['انظر إليه وتحدث بوضوح واستخدم الإشارة والصور.', 'اكتب الكلمة بجانب الصورة دائمًا.', 'تأكد من إضاءة جيدة ليرى وجهك ويديك.', 'شجعه على التعبير بالرسم والإشارة والكتابة.'],
  blind: ['صف له الأشياء بالكلام والملمس والصوت.', 'ضع أدواته في أماكن ثابتة ليعتمد على نفسه.', 'على المنصة استخدم السماعات وزر Tab وزر Enter.', 'درّبه على مجسمات وأشياء حقيقية يلمسها.'],
  autism: ['حافظ على روتين يومي ثابت وأخبره قبل أي تغيير.', 'استخدم جدولًا بالصور وجملًا قصيرة وواضحة.', 'قلل الضوضاء والمشتتات أثناء التعلم.', 'امنحه وقتًا للهدوء وامدح كل تقدم صغير.'],
};

// Arabic Braille (letter followed by its Unicode braille cell). Dot numbers are computed from the cell.
const BR = 'ا⠁ب⠃ت⠞ث⠹ج⠚ح⠱خ⠭د⠙ذ⠮ر⠗ز⠵س⠎ش⠩ص⠯ض⠫ط⠾ظ⠿ع⠷غ⠣ف⠋ق⠟ك⠅ل⠇م⠍ن⠝ه⠓و⠺ي⠊';
export const BL = Array.from({ length: BR.length / 2 }, (_, i) => [BR[2 * i], BR[2 * i + 1]]);
export const dotsOf = (c) => { const n = c.codePointAt(0) - 0x2800; return [1, 2, 3, 4, 5, 6].filter((d) => n & (1 << (d - 1))); };

export function speak(t) {
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'ar-SA'; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) {}
}

// Progress log (stored in this browser only)
export function getLog() { try { return JSON.parse(localStorage.getItem('taallam_log') || '[]'); } catch (e) { return []; } }
export function log(user, k, t, d) {
  if (!user || user.role !== 'student') return;
  try { localStorage.setItem('taallam_log', JSON.stringify([...getLog(), { n: user.name, k, t, d, ts: Date.now() }].slice(-500))); } catch (e) {}
}
export const clearLog = () => { try { localStorage.removeItem('taallam_log'); } catch (e) {} };
