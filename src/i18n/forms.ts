/** Text for the free-opinion band and the enquiry form, in the three homepage languages. */
import type { HomeLocale } from '../data/languages';

export type OpinionText = {
  eyebrow: string; title: string; titleEm: string; text: string; steps: [string, string][]; photoAlt: string;
  start: string; chatWhatsapp: string; formTitle: string;
};

export type FormText = {
  note: string; legend: string; name: string; namePh: string; email: string; phone: string; phoneTitle: string; phonePh: string;
  country: string; countrySelect: string; specialty: string; specialtySelect: string; unsure: string; message: string; messagePh: string;
  consent: string; privacy: string; sendWhatsapp: string; sendEmail: string; sending: string;
  whatsappOpened: string; success: string; error: string;
};

export const opinionText: Record<HomeLocale, OpinionText> = {
  en: {
    eyebrow: 'Free medical opinion', title: 'Tell us what you need.', titleEm: 'We’ll take it from there.',
    text: 'Share your treatment requirements and we’ll help you request an opinion from an appropriate specialist in India.',
    steps: [
      ['Share a few details', 'Your country, preferred specialty and what you need.'],
      ['Specialist review', 'We help request a preliminary opinion and estimate.'],
      ['Plan your next step', 'Appointments, travel and stay — when you’re ready.'],
    ],
    photoAlt: 'Indian specialist reviewing medical scans and taking notes during a remote case review',
    start: 'Start your enquiry', chatWhatsapp: 'Chat on WhatsApp', formTitle: 'Request your free opinion',
  },
  ar: {
    eyebrow: 'استشارة طبية مجانية', title: 'أخبرنا بما تحتاجه.', titleEm: 'وسنتولى الباقي.',
    text: 'شاركنا احتياجاتك العلاجية وسنساعدك على طلب رأي من طبيب متخصص مناسب في الهند.',
    steps: [
      ['شاركنا بعض التفاصيل', 'بلدك والتخصص المطلوب وما تحتاجه.'],
      ['مراجعة الطبيب المختص', 'نساعدك على طلب رأي مبدئي وتقدير للتكلفة.'],
      ['خطط لخطوتك التالية', 'المواعيد والسفر والإقامة — متى كنت مستعداً.'],
    ],
    photoAlt: 'طبيب هندي متخصص يراجع صور الأشعة ويدوّن ملاحظاته أثناء مراجعة حالة عن بُعد',
    start: 'ابدأ استفسارك', chatWhatsapp: 'تحدث معنا عبر واتساب', formTitle: 'اطلب استشارتك المجانية',
  },
  ru: {
    eyebrow: 'Бесплатная консультация', title: 'Расскажите, что вам нужно.', titleEm: 'Остальное мы возьмём на себя.',
    text: 'Опишите, какое лечение вам нужно, и мы поможем получить заключение профильного специалиста в Индии.',
    steps: [
      ['Расскажите о себе', 'Страна, нужное направление и ваш запрос.'],
      ['Мнение специалиста', 'Поможем запросить предварительное заключение и смету.'],
      ['Следующий шаг', 'Запись, поездка и проживание — когда будете готовы.'],
    ],
    photoAlt: 'Индийский специалист изучает снимки и делает заметки при дистанционном разборе случая',
    start: 'Оставить заявку', chatWhatsapp: 'Написать в WhatsApp', formTitle: 'Запросите бесплатную консультацию',
  },
};

export const formText: Record<HomeLocale, FormText> = {
  en: {
    note: 'Fields marked * are required. Send your enquiry on WhatsApp or by email, whichever suits you.',
    legend: 'Your enquiry details', name: 'Full name', namePh: 'Your full name', email: 'Email address',
    phone: 'Phone / WhatsApp with country code', phoneTitle: 'Start with + and include your country code.', phonePh: '+44 7700 900123',
    country: 'Your country', countrySelect: 'Select country', specialty: 'Preferred treatment specialty', specialtySelect: 'Select a specialty',
    unsure: 'Other / Not sure yet', message: 'Message', messagePh: 'Briefly tell us what support you need',
    consent: 'I agree to be contacted about this enquiry and to my details being shared with the specialists reviewing my case.',
    privacy: 'Privacy Policy', sendWhatsapp: 'Send via WhatsApp', sendEmail: 'Send via Email', sending: 'Sending…',
    whatsappOpened: 'WhatsApp has opened with your enquiry. Press send in WhatsApp to share it with our team.',
    success: 'Thank you. Your enquiry has reached our team by email. We will contact you about next steps.',
    error: 'We could not send your enquiry by email. Your details are still here. Please try again, or press “Send via WhatsApp”.',
  },
  ar: {
    note: 'الحقول المعلّمة بـ * مطلوبة. أرسل استفسارك عبر واتساب أو البريد الإلكتروني، أيهما يناسبك.',
    legend: 'تفاصيل استفسارك', name: 'الاسم الكامل', namePh: 'اسمك الكامل', email: 'البريد الإلكتروني',
    phone: 'الهاتف / واتساب مع رمز الدولة', phoneTitle: 'ابدأ بعلامة + وأضف رمز الدولة.', phonePh: '+971 50 123 4567',
    country: 'بلدك', countrySelect: 'اختر البلد', specialty: 'التخصص العلاجي المطلوب', specialtySelect: 'اختر التخصص',
    unsure: 'أخرى / لست متأكداً بعد', message: 'الرسالة', messagePh: 'أخبرنا باختصار بالدعم الذي تحتاجه',
    consent: 'أوافق على التواصل معي بشأن هذا الاستفسار، وعلى مشاركة بياناتي مع الأطباء الذين يراجعون حالتي.',
    privacy: 'سياسة الخصوصية', sendWhatsapp: 'إرسال عبر واتساب', sendEmail: 'إرسال عبر البريد', sending: 'جارٍ الإرسال…',
    whatsappOpened: 'تم فتح واتساب مع استفسارك. اضغط على إرسال في واتساب ليصل إلى فريقنا.',
    success: 'شكراً لك. وصل استفسارك إلى فريقنا عبر البريد الإلكتروني، وسنتواصل معك بشأن الخطوات التالية.',
    error: 'تعذّر إرسال استفسارك عبر البريد. بياناتك ما زالت محفوظة هنا. حاول مرة أخرى، أو اضغط على «إرسال عبر واتساب».',
  },
  ru: {
    note: 'Поля, отмеченные *, обязательны. Отправьте заявку в WhatsApp или по электронной почте — как вам удобнее.',
    legend: 'Данные заявки', name: 'Полное имя', namePh: 'Ваше полное имя', email: 'Электронная почта',
    phone: 'Телефон / WhatsApp с кодом страны', phoneTitle: 'Начните с + и укажите код страны.', phonePh: '+7 900 123-45-67',
    country: 'Ваша страна', countrySelect: 'Выберите страну', specialty: 'Нужное направление лечения', specialtySelect: 'Выберите направление',
    unsure: 'Другое / пока не знаю', message: 'Сообщение', messagePh: 'Кратко опишите, какая помощь вам нужна',
    consent: 'Я согласен(на), чтобы со мной связались по этой заявке и передали мои данные специалистам, изучающим мой случай.',
    privacy: 'Политика конфиденциальности', sendWhatsapp: 'Отправить в WhatsApp', sendEmail: 'Отправить по почте', sending: 'Отправка…',
    whatsappOpened: 'WhatsApp открыт, заявка уже заполнена. Нажмите «Отправить» в WhatsApp, чтобы она пришла нашей команде.',
    success: 'Спасибо! Ваша заявка поступила нашей команде по электронной почте. Мы свяжемся с вами.',
    error: 'Не удалось отправить заявку по почте. Ваши данные сохранены в форме. Попробуйте ещё раз или нажмите «Отправить в WhatsApp».',
  },
};
