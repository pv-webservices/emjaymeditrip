/**
 * Homepage text in English, Arabic and Russian. One template (src/components/HomePage.astro) renders all three:
 * / (English), /ar (Arabic, right-to-left) and /ru (Russian). Icons and photos stay in the template.
 */
import type { HomeLocale } from '../data/languages';
import { faqs, journey, pageInfo, support } from '../data/site';

type Pair = [string, string];
type Item = { title: string; text: string };
type FaqItem = { question: string; answer: string; link?: readonly string[] };

export type HomeContent = {
  meta: { title: string; description: string };
  /** Where "Get free medical opinion" buttons point: the English enquiry page, or the form on the same page. */
  enquiryHref: string;
  hero: {
    kicker: string; title: string; titleEm: string; lead: string; cta: string; whatsapp: string; air: string;
    emailPrefix: string; posterAlt: string; pauseVideo: string; cardTitle: string; cardText: string;
  };
  trustAria: string; trust: Pair[];
  air: {
    badge: string; title: string; titleEm: string; lead: string; points: string[]; request: string; email: string;
    figcaption: string; alt: string; whatsappText: string;
  };
  intro: { mainAlt: string; subAlt: string; badgeStrong: string; badgeText: string; eyebrow: string; title: string; titleEm: string; lead: string; learnMore: string };
  support: Item[];
  treatments: { eyebrow: string; title: string; text: string; viewAll: string; helpTitle: string; helpText: string; askWhatsapp: string; askEmail: string; emailSubject: string };
  journey: { eyebrow: string; title: string; titleEm: string; seeAll: string; step: string; steps: Item[] };
  care: { eyebrow: string; title: string; titleEm: string; lead: string; button: string; alt: string; figcaption: string };
  hospitals: { alt: string; eyebrow: string; title: string; titleEm: string; lead: string; criteria: Pair[]; logosAria: string; button: string; doctorsButton: string };
  faq: { eyebrow: string; title: string; items: FaqItem[]; viewAll: string };
  contact: { alt: string; title: string; text: string; whatsapp: string; email: string };
};

const en: HomeContent = {
  meta: { title: pageInfo['/'][1], description: pageInfo['/'][2] },
  enquiryHref: '/free-medical-opinion',
  hero: {
    kicker: 'Medical travel coordination in India', title: 'Quality Healthcare in India.', titleEm: 'Personalized Guidance at Every Step.',
    lead: 'Emjay Meditrip helps international patients connect with suitable hospitals and specialists in India, while coordinating their medical travel journey.',
    cta: 'Get Free Medical Opinion', whatsapp: 'Chat on WhatsApp', air: 'Air ambulance facility available', emailPrefix: 'Prefer email? Write to',
    posterAlt: 'An Indian doctor and care coordinator discussing scan results with an international couple in a bright hospital consultation room',
    pauseVideo: 'Pause background video', cardTitle: 'From travel to treatment', cardText: 'Complete medical travel support under one roof.',
  },
  trustAria: 'How Emjay Meditrip supports you',
  trust: [
    ['India-based team', 'Local support across India'],
    ['Specialist opinions', 'Discuss care options in India'],
    ['Treatment planning', 'Request a preliminary estimate'],
    ['Medical travel support', 'From arrival to your appointment'],
  ],
  air: {
    badge: 'Air ambulance facility available', title: 'Too unwell to fly?', titleEm: 'We arrange an air ambulance.',
    lead: 'For critically ill patients who cannot travel on a scheduled flight, we help arrange an air ambulance with a medical team on board, from your city to the treating hospital in India.',
    points: ['Doctor or paramedic team on board', 'Ground ambulance to and from the aircraft', 'Admission coordinated with the hospital before you land'],
    request: 'Request an air ambulance', email: 'Email us', figcaption: 'Air ambulance with medical crew',
    alt: 'Air ambulance helicopter on a hospital helipad with a medical crew beside a stretcher',
    whatsappText: 'Hello Emjay Meditrip, I need help arranging an air ambulance.',
  },
  intro: {
    mainAlt: 'Indian doctor listening to a patient in a sunlit clinic', subAlt: 'Two international travellers with luggage in an airport arrivals hall',
    badgeStrong: 'One point of contact', badgeText: 'from enquiry to appointment', eyebrow: 'Medical tourism consultancy',
    title: 'Your journey to better care', titleEm: 'in India',
    lead: 'Emjay Meditrip is a medical tourism consultancy based in India. We help international patients request specialist opinions, plan hospital visits and coordinate travel in India.',
    learnMore: 'Learn more about us',
  },
  support: support.map(({ title, text }) => ({ title, text })),
  treatments: {
    eyebrow: 'Our treatments', title: 'Comprehensive care across key specialties',
    text: 'Find specialist care for a wide range of medical needs. We’ll help you arrange the right consultation in India.',
    viewAll: 'View all specialties', helpTitle: 'Not sure which specialty?', helpText: 'Tell us what you need and we’ll point you to the right team.',
    askWhatsapp: 'Ask on WhatsApp', askEmail: 'Ask by email', emailSubject: 'Which specialty do I need?',
  },
  journey: {
    eyebrow: 'How we work', title: 'Your patient journey,', titleEm: 'in four clear steps', seeAll: 'See every step', step: 'Step',
    steps: journey.map(({ title, text }) => ({ title, text })),
  },
  care: {
    eyebrow: 'International patient services', title: 'Care beyond', titleEm: 'the hospital',
    lead: 'From finding a place to stay to getting to an appointment, we help with practical arrangements throughout your visit.',
    button: 'Explore patient services', alt: 'Calm serviced-apartment living room with morning light, prepared for a patient and companion',
    figcaption: 'Stays near your appointments, planned around you and your companion',
  },
  hospitals: {
    alt: 'Illustrative view of a contemporary multispecialty hospital building', eyebrow: 'Hospitals & doctors',
    title: 'The right hospital and doctor', titleEm: 'for your care',
    lead: 'We help you explore multispecialty hospitals in India, ask about applicable accreditation and identify which facilities can support your specialist and travel needs.',
    criteria: [
      ['Specialty and care team', 'We direct your enquiry to the team suited to the consultation you need.'],
      ['Facility and accreditation', 'Ask about current accreditation for the specific campus and its services.'],
      ['Location and logistics', 'Weigh appointment availability, travel, accommodation and companion needs.'],
    ],
    logosAria: 'Leading hospitals in our network', button: 'Explore hospitals', doctorsButton: 'Find a doctor',
  },
  faq: { eyebrow: 'FAQ', title: 'Common questions', items: faqs.slice(0, 4), viewAll: 'View all FAQs' },
  contact: {
    alt: 'Emjay Meditrip patient-care coordinator smiling while on a call at her desk', title: 'Talk to our team in India',
    text: 'Questions about specialists, hospitals or travel? Reach us the way that suits you.', whatsapp: 'WhatsApp', email: 'Email',
  },
};

const ar: HomeContent = {
  meta: {
    title: 'شركة سياحة علاجية في الهند للمرضى الدوليين',
    description: 'إم جاي ميديتريب شركة سياحة علاجية في الهند: استشارة طبية مجانية، ومستشفيات معتمدة رائدة، وتقديرات للتكلفة، ومساعدة في التأشيرة الطبية، وخدمة الإسعاف الجوي.',
  },
  enquiryHref: '#enquiry',
  hero: {
    kicker: 'تنسيق السفر العلاجي في الهند', title: 'رعاية صحية عالية الجودة في الهند.', titleEm: 'إرشاد شخصي في كل خطوة.',
    lead: 'تساعد إم جاي ميديتريب المرضى الدوليين على التواصل مع المستشفيات والأطباء المتخصصين المناسبين في الهند، وتتولى تنسيق رحلتهم العلاجية.',
    cta: 'احصل على استشارة طبية مجانية', whatsapp: 'تحدث معنا عبر واتساب', air: 'خدمة الإسعاف الجوي متوفرة', emailPrefix: 'تفضّل البريد الإلكتروني؟ راسلنا على',
    posterAlt: 'طبيب هندي ومنسّقة رعاية يناقشان نتائج الفحوصات مع زوجين من المرضى الدوليين في غرفة استشارة مشرقة بالمستشفى',
    pauseVideo: 'إيقاف الفيديو مؤقتاً', cardTitle: 'من السفر إلى العلاج', cardText: 'دعم متكامل للسفر العلاجي تحت سقف واحد.',
  },
  trustAria: 'كيف تدعمك إم جاي ميديتريب',
  trust: [
    ['فريق مقره الهند', 'دعم محلي في جميع أنحاء الهند'],
    ['آراء الأطباء المتخصصين', 'ناقش خيارات العلاج في الهند'],
    ['تخطيط العلاج', 'اطلب تقديراً مبدئياً للتكلفة'],
    ['دعم السفر العلاجي', 'من وصولك حتى موعدك الطبي'],
  ],
  air: {
    badge: 'خدمة الإسعاف الجوي متوفرة', title: 'حالتك الصحية لا تسمح بالسفر؟', titleEm: 'نرتّب لك إسعافاً جوياً.',
    lead: 'للمرضى في الحالات الحرجة ممن لا يستطيعون السفر على رحلة جوية عادية، نساعد في ترتيب طائرة إسعاف مجهّزة بفريق طبي، من مدينتك إلى المستشفى المعالِج في الهند.',
    points: ['فريق من الأطباء أو المسعفين على متن الطائرة', 'سيارة إسعاف أرضية من الطائرة وإليها', 'تنسيق دخولك إلى المستشفى قبل الهبوط'],
    request: 'اطلب إسعافاً جوياً', email: 'راسلنا بالبريد', figcaption: 'إسعاف جوي مع طاقم طبي',
    alt: 'مروحية إسعاف جوي على مهبط مستشفى مع طاقم طبي بجانب نقالة',
    whatsappText: 'مرحباً إم جاي ميديتريب، أحتاج إلى مساعدة في ترتيب إسعاف جوي.',
  },
  intro: {
    mainAlt: 'طبيب هندي يستمع إلى مريض في عيادة مشمسة', subAlt: 'مسافران دوليان مع أمتعتهما في صالة الوصول بالمطار',
    badgeStrong: 'جهة تواصل واحدة', badgeText: 'من الاستفسار حتى الموعد', eyebrow: 'استشارات السياحة العلاجية',
    title: 'رحلتك نحو رعاية أفضل', titleEm: 'في الهند',
    lead: 'إم جاي ميديتريب شركة استشارات في السياحة العلاجية مقرها الهند. نساعد المرضى الدوليين على طلب آراء الأطباء المتخصصين، والتخطيط لزيارة المستشفى، وتنسيق السفر داخل الهند.',
    learnMore: 'تعرّف علينا أكثر',
  },
  support: [
    { title: 'تنسيق الرأي الطبي', text: 'نرسل تقاريرك الطبية إلى الأطباء المتخصصين المعنيين في الهند ونشاركك رأيهم المبدئي.' },
    { title: 'اختيار المستشفى', text: 'نساعدك على مقارنة المستشفيات المناسبة حسب التخصص والاعتماد والموقع واحتياجاتك العملية.' },
    { title: 'تقديرات التكلفة', text: 'ننسّق تقديرات تكلفة العلاج من المستشفيات ونساعدك على فهم ما يشمله كل تقدير.' },
    { title: 'مواعيد الأطباء', text: 'نرتّب الاستشارات مع الطبيب المختص ونؤكد لك المكان والموعد وما يجب إحضاره.' },
    { title: 'المساعدة في التأشيرة الطبية', text: 'نرشدك إلى مستندات التأشيرة الطبية وإجراءاتها، بما في ذلك خطاب الدعوة من المستشفى.' },
    { title: 'الاستقبال من المطار', text: 'ننسّق وصولك إلى الهند وانتقالك من المطار إلى مكان إقامتك أو إلى المستشفى.' },
    { title: 'الإقامة', text: 'نساعد في ترتيب إقامة مناسبة قرب المستشفى لك ولمرافقيك.' },
    { title: 'الترجمة', text: 'نوفّر المساعدة اللغوية لتتواصل بوضوح مع الأطباء وطاقم المستشفى.' },
    { title: 'المتابعة', text: 'ننسّق التواصل مع فريقك المعالج بعد العلاج، بما في ذلك بعد عودتك إلى بلدك.' },
  ],
  treatments: {
    eyebrow: 'علاجاتنا', title: 'رعاية شاملة في أهم التخصصات',
    text: 'اعثر على الرعاية المتخصصة لمجموعة واسعة من الاحتياجات الطبية، وسنساعدك على ترتيب الاستشارة المناسبة في الهند.',
    viewAll: 'عرض كل التخصصات', helpTitle: 'لست متأكداً من التخصص؟', helpText: 'أخبرنا بما تحتاجه وسنوجّهك إلى الفريق المناسب.',
    askWhatsapp: 'اسأل عبر واتساب', askEmail: 'اسأل عبر البريد', emailSubject: 'ما التخصص الذي أحتاجه؟',
  },
  journey: {
    eyebrow: 'كيف نعمل', title: 'رحلتك العلاجية', titleEm: 'في أربع خطوات واضحة', seeAll: 'اطّلع على كل الخطوات', step: 'الخطوة',
    steps: [
      { title: 'أرسل استفسارك', text: 'شاركنا بيانات التواصل ونوع الرعاية التي تبحث عنها.' },
      { title: 'مراجعة الطبيب المختص', text: 'نساعدك على طلب رأي طبي وخطة علاج وتقدير للتكلفة.' },
      { title: 'السفر إلى الهند', text: 'رتّب دعم السفر والإقامة وزيارتك للمستشفى.' },
      { title: 'قابل طبيبك المختص', text: 'احضر استشارتك وناقش الخطوات التالية مع فريق الرعاية.' },
    ],
  },
  care: {
    eyebrow: 'خدمات المرضى الدوليين', title: 'رعاية تتجاوز', titleEm: 'جدران المستشفى',
    lead: 'من إيجاد مكان للإقامة إلى الوصول إلى موعدك، نساعدك في الترتيبات العملية طوال فترة زيارتك.',
    button: 'استكشف خدمات المرضى', alt: 'غرفة معيشة هادئة في شقة فندقية بإضاءة الصباح، مهيّأة لمريض ومرافقه',
    figcaption: 'إقامة قريبة من مواعيدك، مخطط لها بما يناسبك ويناسب مرافقك',
  },
  hospitals: {
    alt: 'منظر توضيحي لمبنى مستشفى حديث متعدد التخصصات', eyebrow: 'المستشفيات والأطباء',
    title: 'المستشفى والطبيب المناسبان', titleEm: 'لرعايتك',
    lead: 'نساعدك على استكشاف المستشفيات متعددة التخصصات في الهند، والاستفسار عن الاعتمادات المعمول بها، وتحديد المنشآت القادرة على تلبية احتياجاتك العلاجية واحتياجات سفرك.',
    criteria: [
      ['التخصص وفريق الرعاية', 'نوجّه استفسارك إلى الفريق المناسب للاستشارة التي تحتاجها.'],
      ['المنشأة والاعتماد', 'استفسر عن الاعتماد الحالي للفرع المحدد وخدماته.'],
      ['الموقع والترتيبات', 'وازن بين توفر المواعيد والسفر والإقامة واحتياجات المرافقين.'],
    ],
    logosAria: 'مستشفيات رائدة ضمن شبكتنا', button: 'استكشف المستشفيات', doctorsButton: 'ابحث عن طبيب',
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة', title: 'أسئلة متكررة', viewAll: 'عرض كل الأسئلة الشائعة',
    items: [
      { question: 'كيف أطلب رأياً طبياً؟', answer: 'املأ نموذج الاستشارة الطبية المجانية أدناه أو تواصل مع فريقنا. شاركنا بيانات التواصل وبلدك والتخصص المطلوب ووصفاً موجزاً للدعم الذي تحتاجه.', link: ['#enquiry', 'نموذج الاستشارة المجانية'] },
      { question: 'هل يمكنني معرفة تكلفة العلاج قبل السفر؟', answer: 'يمكننا المساعدة في طلب تقدير مبدئي من المستشفى. اسأل عمّا يشمله التقدير، وضع في اعتبارك أنه قد يتغيّر إذا اختلف التقييم أو الفحوصات أو خطة العلاج بعد وصولك.' },
      { question: 'كيف تساعدونني في اختيار المستشفى؟', answer: 'نناقش معك التخصص والموقع المفضّل واحتياجاتك العملية، ونساعدك على الاستفسار عن فريق الرعاية المناسب والاعتمادات المعمول بها وتوفر المواعيد.', link: ['/hospitals', 'المستشفيات'] },
      { question: 'هل تساعدون في ترتيبات السفر؟', answer: 'يمكننا المساعدة في تنسيق الاستقبال من المطار والإقامة والتنقل المحلي حول مواعيدك. تحقّق من متطلبات السفر والدخول لدى الجهات المختصة قبل الحجز.', link: ['/patient-services', 'خدمات المرضى الدوليين'] },
    ],
  },
  contact: {
    alt: 'منسّقة رعاية المرضى في إم جاي ميديتريب تبتسم أثناء مكالمة على مكتبها', title: 'تحدث مع فريقنا في الهند',
    text: 'لديك أسئلة حول الأطباء أو المستشفيات أو السفر؟ تواصل معنا بالطريقة التي تناسبك.', whatsapp: 'واتساب', email: 'البريد الإلكتروني',
  },
};

const ru: HomeContent = {
  meta: {
    title: 'Медицинский туризм в Индии для иностранных пациентов',
    description: 'Emjay Meditrip — компания медицинского туризма в Индии: бесплатная консультация врача, ведущие аккредитованные клиники, расчёт стоимости, помощь с медицинской визой и санавиация.',
  },
  enquiryHref: '#enquiry',
  hero: {
    kicker: 'Организация лечения в Индии', title: 'Качественная медицина в Индии.', titleEm: 'Личное сопровождение на каждом шаге.',
    lead: 'Emjay Meditrip помогает иностранным пациентам найти подходящие клиники и специалистов в Индии и берёт на себя организацию медицинской поездки.',
    cta: 'Получить бесплатную консультацию', whatsapp: 'Написать в WhatsApp', air: 'Доступна санавиация', emailPrefix: 'Удобнее по почте? Пишите на',
    posterAlt: 'Индийский врач и координатор обсуждают результаты обследования с иностранной парой в светлом кабинете клиники',
    pauseVideo: 'Приостановить фоновое видео', cardTitle: 'От поездки до лечения', cardText: 'Полное сопровождение медицинской поездки в одном месте.',
  },
  trustAria: 'Как Emjay Meditrip вам помогает',
  trust: [
    ['Команда в Индии', 'Поддержка по всей стране'],
    ['Мнение специалистов', 'Обсудите варианты лечения в Индии'],
    ['Планирование лечения', 'Запросите предварительную смету'],
    ['Сопровождение поездки', 'От прилёта до приёма у врача'],
  ],
  air: {
    badge: 'Доступна санавиация', title: 'Не можете лететь обычным рейсом?', titleEm: 'Мы организуем санавиацию.',
    lead: 'Для пациентов в тяжёлом состоянии, которые не могут лететь регулярным рейсом, мы помогаем организовать медицинский самолёт с бригадой врачей на борту — из вашего города до клиники в Индии.',
    points: ['Врач или бригада парамедиков на борту', 'Наземная скорая помощь до самолёта и от него', 'Госпитализация согласована с клиникой до вашего прилёта'],
    request: 'Заказать санавиацию', email: 'Написать нам', figcaption: 'Санавиация с медицинской бригадой',
    alt: 'Вертолёт санавиации на больничной площадке, рядом медицинская бригада с носилками',
    whatsappText: 'Здравствуйте, Emjay Meditrip! Мне нужна помощь с организацией санавиации.',
  },
  intro: {
    mainAlt: 'Индийский врач слушает пациента в залитой солнцем клинике', subAlt: 'Двое иностранных путешественников с багажом в зале прилёта аэропорта',
    badgeStrong: 'Один контакт', badgeText: 'от заявки до приёма у врача', eyebrow: 'Консалтинг в медицинском туризме',
    title: 'Ваш путь к лучшему лечению', titleEm: 'в Индии',
    lead: 'Emjay Meditrip — консалтинговая компания в сфере медицинского туризма из Индии. Мы помогаем иностранным пациентам получить заключения специалистов, спланировать визит в клинику и организовать поездку по Индии.',
    learnMore: 'Подробнее о нас',
  },
  support: [
    { title: 'Заключения специалистов', text: 'Передаём ваши медицинские документы профильным специалистам в Индии и сообщаем вам их предварительное заключение.' },
    { title: 'Выбор клиники', text: 'Помогаем сравнить подходящие клиники по специализации, аккредитации, расположению и практическим потребностям.' },
    { title: 'Расчёт стоимости', text: 'Запрашиваем у клиник сметы на лечение и помогаем понять, что входит в каждую из них.' },
    { title: 'Запись к врачу', text: 'Организуем консультацию у специалиста и сообщаем, куда и когда прийти и что взять с собой.' },
    { title: 'Помощь с медицинской визой', text: 'Подскажем, какие документы нужны для медицинской визы, включая приглашение от клиники.' },
    { title: 'Встреча в аэропорту', text: 'Организуем вашу встречу в Индии и трансфер из аэропорта до жилья или клиники.' },
    { title: 'Проживание', text: 'Поможем подобрать жильё рядом с клиникой для вас и сопровождающих.' },
    { title: 'Перевод', text: 'Обеспечим языковую поддержку, чтобы вы свободно общались с врачами и персоналом клиники.' },
    { title: 'Наблюдение после лечения', text: 'Поддерживаем связь с вашими лечащими врачами после лечения, в том числе после возвращения домой.' },
  ],
  treatments: {
    eyebrow: 'Направления лечения', title: 'Комплексная помощь по ключевым направлениям',
    text: 'Специализированная помощь при самых разных заболеваниях. Мы поможем организовать нужную консультацию в Индии.',
    viewAll: 'Все направления', helpTitle: 'Не знаете, какое направление нужно?', helpText: 'Расскажите, что вам нужно, и мы подскажем подходящую команду врачей.',
    askWhatsapp: 'Спросить в WhatsApp', askEmail: 'Спросить по почте', emailSubject: 'Какое направление лечения мне подходит?',
  },
  journey: {
    eyebrow: 'Как мы работаем', title: 'Путь пациента —', titleEm: 'четыре понятных шага', seeAll: 'Все этапы', step: 'Шаг',
    steps: [
      { title: 'Отправьте заявку', text: 'Укажите контактные данные и какая помощь вам нужна.' },
      { title: 'Мнение специалиста', text: 'Мы поможем запросить заключение врача, план лечения и смету.' },
      { title: 'Поездка в Индию', text: 'Организуем поездку, проживание и визит в клинику.' },
      { title: 'Встреча с врачом', text: 'Пройдите консультацию и обсудите дальнейшие шаги с лечащей командой.' },
    ],
  },
  care: {
    eyebrow: 'Услуги для иностранных пациентов', title: 'Забота не только', titleEm: 'в стенах клиники',
    lead: 'От поиска жилья до поездки на приём — мы помогаем с практическими вопросами на протяжении всего визита.',
    button: 'Все услуги для пациентов', alt: 'Уютная гостиная в апартаментах в утреннем свете, подготовленная для пациента и сопровождающего',
    figcaption: 'Жильё рядом с клиникой — с учётом ваших потребностей и потребностей сопровождающего',
  },
  hospitals: {
    alt: 'Иллюстративный вид современного многопрофильного больничного здания', eyebrow: 'Клиники и врачи',
    title: 'Подходящая клиника и врач', titleEm: 'для вашего лечения',
    lead: 'Мы помогаем выбрать многопрофильную клинику в Индии, уточнить её аккредитацию и понять, какие учреждения подходят под ваши медицинские и бытовые потребности.',
    criteria: [
      ['Специализация и команда', 'Направляем запрос команде врачей, которая подходит для нужной вам консультации.'],
      ['Клиника и аккредитация', 'Уточняйте актуальную аккредитацию конкретного филиала и его услуг.'],
      ['Расположение и логистика', 'Учитываем сроки записи, дорогу, проживание и потребности сопровождающих.'],
    ],
    logosAria: 'Ведущие клиники нашей сети', button: 'Все клиники', doctorsButton: 'Найти врача',
  },
  faq: {
    eyebrow: 'Вопросы и ответы', title: 'Частые вопросы', viewAll: 'Все вопросы и ответы',
    items: [
      { question: 'Как получить заключение врача?', answer: 'Заполните форму бесплатной консультации ниже или свяжитесь с нашей командой. Укажите контактные данные, страну, нужное направление и кратко опишите, какая помощь вам требуется.', link: ['#enquiry', 'Форма заявки'] },
      { question: 'Можно ли узнать стоимость лечения до поездки?', answer: 'Мы поможем запросить у клиники предварительную смету. Уточните, что в неё входит, и учитывайте, что она может измениться после обследования, анализов или пересмотра плана лечения на месте.' },
      { question: 'Как вы помогаете выбрать клинику?', answer: 'Мы обсуждаем нужное направление, предпочтительный город и ваши практические потребности, помогаем узнать о профильной команде врачей, аккредитации и сроках записи.', link: ['/hospitals', 'Клиники'] },
      { question: 'Помогаете ли вы с организацией поездки?', answer: 'Мы поможем организовать встречу в аэропорту, проживание и транспорт к месту приёма. Перед бронированием уточните визовые и въездные требования в компетентных органах.', link: ['/patient-services', 'Услуги для иностранных пациентов'] },
    ],
  },
  contact: {
    alt: 'Координатор Emjay Meditrip улыбается во время звонка за рабочим столом', title: 'Свяжитесь с нашей командой в Индии',
    text: 'Есть вопросы о врачах, клиниках или поездке? Выберите удобный способ связи.', whatsapp: 'WhatsApp', email: 'Эл. почта',
  },
};

export const home: Record<HomeLocale, HomeContent> = { en, ar, ru };
