/**
 * Interface text shared by every page (header, drawer, footer, language picker, treatment cards),
 * in English and in the two languages that have a hand-translated homepage (/ar and /ru).
 * Inner pages are English; visitors from /ar and /ru see them through the site translator.
 */
import type { HomeLocale } from '../data/languages';
import { medicalDisclaimer } from '../data/legal';

export type Chrome = {
  translate: string; popularLanguages: string; allLanguages: string;
  skip: string; topbarContext: string; brandTag: string; homeAria: string; mainNav: string; socialLabel: string;
  socialOn: (network: string) => string; whatsappAria: string; emailAria: (email: string) => string;
  nav: Record<string, string>;
  menuNote: string; allTreatments: string; viewAllTreatments: string;
  ctaLong: string; ctaShort: string; openMenu: string; closeMenu: string; siteMenu: string;
  language: string; followUs: string; getOpinion: string; whatsapp: string; email: string;
  footerCta: string; chatWhatsapp: string; footerAbout: string; explore: string; specialties: string; allSpecialties: string;
  contactUs: string; whatsappSuffix: string; office: string; officeValue: string; disclaimerLabel: string; disclaimer: string;
  rights: string; legalAria: string; legal: [string, string][]; floatMail: (email: string) => string; floatWa: string;
  explore1: string; explore2: string;
  /** Treatment names and card text by slug; English comes from src/data/treatments.ts. */
  treatments: Record<string, [name: string, description: string]>;
};

const en: Chrome = {
  translate: 'Translate this website', popularLanguages: 'Popular languages', allLanguages: 'All languages',
  skip: 'Skip to content', topbarContext: 'Medical travel coordination for international patients', brandTag: 'Medical travel · India',
  homeAria: 'Emjay Meditrip home', mainNav: 'Main navigation', socialLabel: 'Social media',
  socialOn: (network) => 'Emjay Meditrip on ' + network, whatsappAria: 'WhatsApp Emjay Meditrip', emailAria: (email) => 'Email ' + email,
  nav: {
    '/': 'Home', '/about': 'About us', '/treatments': 'Treatments', '/hospitals': 'Hospitals', '/doctors': 'Doctors',
    '/patient-services': 'Patient Services', '/partner-with-us': 'Partner With Us', '/contact': 'Contact',
    '/howwework': 'How We Work', '/faq': 'FAQ', '/free-medical-opinion': 'Free Medical Opinion',
  },
  menuNote: 'Not sure which specialty fits? We\'ll help you find the right one.', allTreatments: 'All treatments', viewAllTreatments: 'View all treatments',
  ctaLong: 'Free Medical Opinion', ctaShort: 'Free Opinion', openMenu: 'Open menu', closeMenu: 'Close menu', siteMenu: 'Site menu',
  language: 'Language', followUs: 'Follow us', getOpinion: 'Get Free Medical Opinion', whatsapp: 'WhatsApp', email: 'Email',
  footerCta: 'Planning treatment in India? Start with a free opinion.', chatWhatsapp: 'Chat on WhatsApp',
  footerAbout: 'Emjay Meditrip is an India-based medical tourism consultancy. We help international patients connect with suitable hospitals and specialists in India and coordinate their medical travel journey.',
  explore: 'Explore', specialties: 'Specialties', allSpecialties: 'All specialties →', contactUs: 'Contact us', whatsappSuffix: '(WhatsApp)',
  office: 'Office', officeValue: 'India', disclaimerLabel: 'Medical disclaimer:', disclaimer: medicalDisclaimer,
  rights: 'Emjay Meditrip. All rights reserved.', legalAria: 'Legal',
  legal: [['/privacy-policy', 'Privacy Policy'], ['/terms-and-conditions', 'Terms and Conditions'], ['/disclaimer', 'Medical Disclaimer'], ['/free-medical-opinion', 'Patient Enquiry'], ['/partner-with-us', 'Partner With Us']],
  floatMail: (email) => 'Email Emjay Meditrip at ' + email, floatWa: 'Chat with Emjay Meditrip on WhatsApp',
  explore1: 'Explore', explore2: 'treatment',
  treatments: {},
};

const ar: Chrome = {
  translate: 'ترجمة الموقع', popularLanguages: 'اللغات الشائعة', allLanguages: 'كل اللغات',
  skip: 'انتقل إلى المحتوى', topbarContext: 'تنسيق السفر العلاجي للمرضى الدوليين', brandTag: 'السفر العلاجي · الهند',
  homeAria: 'الصفحة الرئيسية لإم جاي ميديتريب', mainNav: 'القائمة الرئيسية', socialLabel: 'وسائل التواصل الاجتماعي',
  socialOn: (network) => 'إم جاي ميديتريب على ' + network, whatsappAria: 'راسل إم جاي ميديتريب عبر واتساب', emailAria: (email) => 'راسلنا على ' + email,
  nav: {
    '/': 'الرئيسية', '/about': 'من نحن', '/treatments': 'العلاجات', '/hospitals': 'المستشفيات', '/doctors': 'الأطباء',
    '/patient-services': 'خدمات المرضى', '/partner-with-us': 'كن شريكاً لنا', '/contact': 'اتصل بنا',
    '/howwework': 'كيف نعمل', '/faq': 'الأسئلة الشائعة', '/free-medical-opinion': 'استشارة طبية مجانية',
  },
  menuNote: 'لست متأكداً من التخصص المناسب؟ سنساعدك في اختياره.', allTreatments: 'كل العلاجات', viewAllTreatments: 'عرض كل العلاجات',
  ctaLong: 'استشارة طبية مجانية', ctaShort: 'استشارة مجانية', openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة', siteMenu: 'قائمة الموقع',
  language: 'اللغة', followUs: 'تابعنا', getOpinion: 'احصل على استشارة طبية مجانية', whatsapp: 'واتساب', email: 'البريد الإلكتروني',
  footerCta: 'تخطط للعلاج في الهند؟ ابدأ باستشارة مجانية.', chatWhatsapp: 'تحدث معنا عبر واتساب',
  footerAbout: 'إم جاي ميديتريب شركة استشارات في السياحة العلاجية مقرها الهند. نساعد المرضى الدوليين على التواصل مع المستشفيات والأطباء المتخصصين المناسبين في الهند، وننسّق رحلتهم العلاجية.',
  explore: 'تصفّح', specialties: 'التخصصات', allSpecialties: 'كل التخصصات ←', contactUs: 'تواصل معنا', whatsappSuffix: '(واتساب)',
  office: 'المكتب', officeValue: 'الهند', disclaimerLabel: 'إخلاء المسؤولية الطبية:',
  disclaimer: 'تقدّم إم جاي ميديتريب خدمات استشارية في السياحة العلاجية وتنسيق رحلات المرضى. يتخذ التشخيص الطبي وتوصيات العلاج والإجراءات والقرارات السريرية حصرياً أخصائيو الرعاية الصحية المؤهلون والمستشفيات المعالِجة.',
  rights: 'إم جاي ميديتريب. جميع الحقوق محفوظة.', legalAria: 'روابط قانونية',
  legal: [['/privacy-policy', 'سياسة الخصوصية'], ['/terms-and-conditions', 'الشروط والأحكام'], ['/disclaimer', 'إخلاء المسؤولية الطبية'], ['/free-medical-opinion', 'استفسار المرضى'], ['/partner-with-us', 'كن شريكاً لنا']],
  floatMail: (email) => 'راسل إم جاي ميديتريب على ' + email, floatWa: 'تحدث مع إم جاي ميديتريب عبر واتساب',
  explore1: 'اكتشف', explore2: 'العلاج',
  treatments: {
    cardiology: ['أمراض القلب وجراحة القلب', 'آراء أطباء القلب المتخصصين، وتقييم عمليات تحويل مسار الشرايين (المجازة)، وتقييم مشكلات القلب البنيوية.'],
    'heart-transplant': ['زراعة القلب', 'آراء طبية حول زراعة القلب للبالغين والأطفال، وتنسيق التقييم في مراكز الزراعة لحالات قصور القلب المتقدم.'],
    orthopedics: ['جراحة العظام واستبدال المفاصل', 'استبدال مفصلي الورك والركبة، وأمراض العظام والمفاصل، ومشكلات العضلات والغضاريف.'],
    oncology: ['علاج الأورام والسرطان', 'استشارات أطباء الأورام حول الجراحة والعلاج الإشعاعي والكيميائي والمناعي.'],
    'prostate-cancer': ['علاج سرطان البروستاتا', 'آراء طبية حول سرطان البروستاتا تشمل الجراحة الروبوتية والعلاج الإشعاعي والهرموني.'],
    nephrology: ['أمراض الكلى ورعايتها', 'استشارات أمراض الكلى، وتخطيط العلاج، وتنسيق زراعة الكلى.'],
    'liver-transplant': ['زراعة الكبد والكلى', 'آراء طبية حول زراعة الكبد والكلى، وتنسيق التقييم في مراكز الزراعة.'],
    'multivisceral-transplant': ['زراعة الأعضاء البطنية المتعددة', 'آراء طبية حول زراعة الأمعاء وزراعة الأعضاء البطنية المتعددة للحالات المعقدة.'],
    'bone-marrow-transplant': ['زراعة نخاع العظم', 'آراء طبية حول زراعة نخاع العظم والخلايا الجذعية لأمراض الدم وسرطاناته.'],
    neurosurgery: ['جراحة المخ والأعصاب والعمود الفقري', 'آراء أخصائيي الدماغ والعمود الفقري والأعصاب، بما في ذلك تقييم جراحات العمود الفقري.'],
    gastroenterology: ['أمراض الجهاز الهضمي', 'صحة الجهاز الهضمي، واستشارات التنظير، وتقييم الأعراض المستمرة.'],
    urology: ['المسالك البولية', 'استشارات متخصصة لحصوات الكلى والبروستاتا والمسالك البولية.'],
    pulmonology: ['أمراض الرئة والجهاز التنفسي', 'آراء أخصائيي الرئة والتنفس، بما في ذلك أمراض الرئة المزمنة.'],
    'fertility-ivf': ['الخصوبة وأطفال الأنابيب', 'استشارات أخصائيي الخصوبة، وتخطيط أطفال الأنابيب والعلاجات المرتبطة به.'],
    'dental-ent': ['طب الأسنان والأنف والأذن والحنجرة', 'العناية بالأسنان وتقييم أخصائيي الأنف والأذن والحنجرة، بما في ذلك مشكلات السمع والجيوب الأنفية.'],
  },
};

const ru: Chrome = {
  translate: 'Перевести сайт', popularLanguages: 'Популярные языки', allLanguages: 'Все языки',
  skip: 'Перейти к содержанию', topbarContext: 'Организация лечения в Индии для иностранных пациентов', brandTag: 'Лечение в Индии',
  homeAria: 'Emjay Meditrip — главная', mainNav: 'Главное меню', socialLabel: 'Социальные сети',
  socialOn: (network) => 'Emjay Meditrip в ' + network, whatsappAria: 'Написать Emjay Meditrip в WhatsApp', emailAria: (email) => 'Написать на ' + email,
  nav: {
    '/': 'Главная', '/about': 'О компании', '/treatments': 'Лечение', '/hospitals': 'Клиники', '/doctors': 'Врачи',
    '/patient-services': 'Услуги', '/partner-with-us': 'Партнёрам', '/contact': 'Контакты',
    '/howwework': 'Как мы работаем', '/faq': 'Вопросы и ответы', '/free-medical-opinion': 'Бесплатная консультация',
  },
  menuNote: 'Не знаете, какое направление вам нужно? Мы поможем выбрать.', allTreatments: 'Все направления', viewAllTreatments: 'Все направления лечения',
  ctaLong: 'Бесплатная консультация', ctaShort: 'Консультация', openMenu: 'Открыть меню', closeMenu: 'Закрыть меню', siteMenu: 'Меню сайта',
  language: 'Язык', followUs: 'Мы в соцсетях', getOpinion: 'Получить бесплатную консультацию', whatsapp: 'WhatsApp', email: 'Эл. почта',
  footerCta: 'Планируете лечение в Индии? Начните с бесплатной консультации.', chatWhatsapp: 'Написать в WhatsApp',
  footerAbout: 'Emjay Meditrip — консалтинговая компания в сфере медицинского туризма из Индии. Мы помогаем иностранным пациентам найти подходящие клиники и специалистов в Индии и организуем их медицинскую поездку.',
  explore: 'Разделы', specialties: 'Направления', allSpecialties: 'Все направления →', contactUs: 'Контакты', whatsappSuffix: '(WhatsApp)',
  office: 'Офис', officeValue: 'Индия', disclaimerLabel: 'Медицинская оговорка:',
  disclaimer: 'EMJAY Meditrip оказывает консультационные услуги в сфере медицинского туризма и координирует поездки пациентов. Диагноз, рекомендации по лечению, процедуры и клинические решения принимают исключительно квалифицированные медицинские специалисты и лечащие клиники.',
  rights: 'Emjay Meditrip. Все права защищены.', legalAria: 'Правовая информация',
  legal: [['/privacy-policy', 'Политика конфиденциальности'], ['/terms-and-conditions', 'Условия использования'], ['/disclaimer', 'Медицинская оговорка'], ['/free-medical-opinion', 'Заявка пациента'], ['/partner-with-us', 'Партнёрам']],
  floatMail: (email) => 'Написать Emjay Meditrip на ' + email, floatWa: 'Написать Emjay Meditrip в WhatsApp',
  explore1: 'Подробнее', explore2: 'о лечении',
  treatments: {
    cardiology: ['Кардиология и кардиохирургия', 'Консультации кардиологов, оценка показаний к шунтированию и обследование при структурных заболеваниях сердца.'],
    'heart-transplant': ['Трансплантация сердца', 'Консультации по трансплантации сердца у взрослых и детей и организация обследования в трансплантационном центре при тяжёлой сердечной недостаточности.'],
    orthopedics: ['Ортопедия и эндопротезирование', 'Эндопротезирование тазобедренного и коленного суставов, заболевания костей и суставов, проблемы мышц и хрящей.'],
    oncology: ['Онкология и лечение рака', 'Консультации онкологов по хирургическому лечению, лучевой терапии, химиотерапии и иммунотерапии.'],
    'prostate-cancer': ['Лечение рака простаты', 'Консультации при раке простаты: роботизированная хирургия, лучевая и гормональная терапия.'],
    nephrology: ['Нефрология и лечение почек', 'Консультации при заболеваниях почек, планирование лечения и организация трансплантации почки.'],
    'liver-transplant': ['Трансплантация печени и почки', 'Консультации по трансплантации печени и почки и организация обследования в трансплантационных центрах.'],
    'multivisceral-transplant': ['Мультивисцеральная трансплантация', 'Консультации по трансплантации кишечника и мультивисцеральной трансплантации при сложных заболеваниях брюшной полости.'],
    'bone-marrow-transplant': ['Трансплантация костного мозга', 'Консультации по трансплантации костного мозга и стволовых клеток при заболеваниях крови и онкогематологии.'],
    neurosurgery: ['Нейрохирургия и хирургия позвоночника', 'Консультации специалистов по заболеваниям головного мозга, позвоночника и нервов, включая оценку показаний к операции.'],
    gastroenterology: ['Гастроэнтерология', 'Здоровье пищеварительной системы, эндоскопические консультации и обследование при длительных симптомах.'],
    urology: ['Урология', 'Консультации урологов при мочекаменной болезни, заболеваниях простаты и мочевыводящих путей.'],
    pulmonology: ['Пульмонология', 'Консультации пульмонологов, в том числе при хронических заболеваниях лёгких.'],
    'fertility-ivf': ['Лечение бесплодия и ЭКО', 'Консультации репродуктологов, планирование ЭКО и сопутствующее лечение.'],
    'dental-ent': ['Стоматология и ЛОР', 'Стоматологическая помощь и консультации ЛОР-врачей, в том числе при нарушениях слуха и заболеваниях пазух носа.'],
  },
};

export const chrome: Record<HomeLocale, Chrome> = { en, ar, ru };

/** A treatment's name and card text in the given locale (English falls back to the treatment data). */
export function treatmentText(locale: HomeLocale, item: { slug: string; name: string; description: string }): { name: string; description: string } {
  const entry = chrome[locale].treatments[item.slug];
  return entry ? { name: entry[0], description: entry[1] } : { name: item.name, description: item.description };
}
