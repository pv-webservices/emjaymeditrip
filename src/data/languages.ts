/**
 * Languages offered by the site translator (Google Translate): [Google code, label]. English is the default.
 * `popular` is shown first; `all` follows, sorted by English name. Codes are Google's own (e.g. iw = Hebrew).
 */
export type Language = [code: string, label: string];

/** Languages with a hand-translated homepage at /<code>. The translator sends visitors there from the homepage. */
export const localizedHomes = { ar: '/ar', ru: '/ru' } as const;
export type HomeLocale = 'en' | keyof typeof localizedHomes;

export const popularLanguages: Language[] = [
  ['en', 'English'],
  ['ar', 'العربية (Arabic)'],
  ['ru', 'Русский (Russian)'],
  ['fr', 'Français (French)'],
  ['bn', 'বাংলা (Bengali)'],
  ['sw', 'Kiswahili (Swahili)'],
  ['am', 'አማርኛ (Amharic)'],
  ['so', 'Soomaali (Somali)'],
  ['uz', 'Oʻzbek (Uzbek)'],
  ['fa', 'فارسی (Persian)'],
  ['ne', 'नेपाली (Nepali)'],
  ['dv', 'ދިވެހި (Dhivehi)'],
];

const others: Language[] = [
  ['af', 'Afrikaans'], ['sq', 'Shqip (Albanian)'], ['hy', 'Հայերեն (Armenian)'], ['az', 'Azərbaycan (Azerbaijani)'],
  ['eu', 'Euskara (Basque)'], ['be', 'Беларуская (Belarusian)'], ['bs', 'Bosanski (Bosnian)'], ['bg', 'Български (Bulgarian)'],
  ['my', 'မြန်မာ (Burmese)'], ['ca', 'Català (Catalan)'], ['ceb', 'Cebuano'], ['zh-CN', '简体中文 (Chinese, Simplified)'],
  ['zh-TW', '繁體中文 (Chinese, Traditional)'], ['hr', 'Hrvatski (Croatian)'], ['cs', 'Čeština (Czech)'], ['da', 'Dansk (Danish)'],
  ['nl', 'Nederlands (Dutch)'], ['et', 'Eesti (Estonian)'], ['tl', 'Filipino'], ['fi', 'Suomi (Finnish)'],
  ['ka', 'ქართული (Georgian)'], ['de', 'Deutsch (German)'], ['el', 'Ελληνικά (Greek)'], ['gu', 'ગુજરાતી (Gujarati)'],
  ['ha', 'Hausa'], ['iw', 'עברית (Hebrew)'], ['hi', 'हिन्दी (Hindi)'], ['hu', 'Magyar (Hungarian)'],
  ['is', 'Íslenska (Icelandic)'], ['ig', 'Igbo'], ['id', 'Bahasa Indonesia (Indonesian)'], ['ga', 'Gaeilge (Irish)'],
  ['it', 'Italiano (Italian)'], ['ja', '日本語 (Japanese)'], ['kn', 'ಕನ್ನಡ (Kannada)'], ['kk', 'Қазақ (Kazakh)'],
  ['km', 'ខ្មែរ (Khmer)'], ['rw', 'Kinyarwanda'], ['ko', '한국어 (Korean)'], ['ku', 'Kurdî (Kurdish, Kurmanji)'],
  ['ckb', 'کوردی (Kurdish, Sorani)'], ['ky', 'Кыргызча (Kyrgyz)'], ['lo', 'ລາວ (Lao)'], ['lv', 'Latviešu (Latvian)'],
  ['ln', 'Lingála (Lingala)'], ['lt', 'Lietuvių (Lithuanian)'], ['mk', 'Македонски (Macedonian)'], ['mg', 'Malagasy'],
  ['ms', 'Bahasa Melayu (Malay)'], ['ml', 'മലയാളം (Malayalam)'], ['mt', 'Malti (Maltese)'], ['mr', 'मराठी (Marathi)'],
  ['mn', 'Монгол (Mongolian)'], ['no', 'Norsk (Norwegian)'], ['ny', 'Chichewa (Nyanja)'], ['or', 'ଓଡ଼ିଆ (Odia)'],
  ['om', 'Afaan Oromoo (Oromo)'], ['ps', 'پښتو (Pashto)'], ['pl', 'Polski (Polish)'], ['pt', 'Português (Portuguese)'],
  ['pa', 'ਪੰਜਾਬੀ (Punjabi)'], ['ro', 'Română (Romanian)'], ['sr', 'Српски (Serbian)'], ['sn', 'chiShona (Shona)'],
  ['sd', 'سنڌي (Sindhi)'], ['si', 'සිංහල (Sinhala)'], ['sk', 'Slovenčina (Slovak)'], ['sl', 'Slovenščina (Slovenian)'],
  ['es', 'Español (Spanish)'], ['sv', 'Svenska (Swedish)'], ['tg', 'Тоҷикӣ (Tajik)'], ['ta', 'தமிழ் (Tamil)'],
  ['tt', 'Татар (Tatar)'], ['te', 'తెలుగు (Telugu)'], ['th', 'ไทย (Thai)'], ['ti', 'ትግርኛ (Tigrinya)'],
  ['tr', 'Türkçe (Turkish)'], ['tk', 'Türkmen (Turkmen)'], ['uk', 'Українська (Ukrainian)'], ['ur', 'اردو (Urdu)'],
  ['ug', 'ئۇيغۇرچە (Uyghur)'], ['vi', 'Tiếng Việt (Vietnamese)'], ['cy', 'Cymraeg (Welsh)'], ['xh', 'isiXhosa (Xhosa)'],
  ['yo', 'Yorùbá (Yoruba)'], ['zu', 'isiZulu (Zulu)'],
];

const sortKey = (label: string): string => (label.match(/\(([^)]+)\)$/)?.[1] ?? label);
export const otherLanguages: Language[] = [...others].sort((a, b) => sortKey(a[1]).localeCompare(sortKey(b[1])));
