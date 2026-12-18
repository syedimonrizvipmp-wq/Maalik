import { Language } from '../types/letter';

export const UI_TEXT = {
  en: {
    brand: 'The Richest Treasure',
    nav: {
      overview: 'Overview',
      network: 'Network & Mind-Map',
      models: 'Mental Models',
      reader: 'Full Reader',
      practice: 'Daily Practice'
    },
    fontsAndLanguage: 'Language & Fonts',
    projectCredit: 'A community service project by Maulana Syed Imon Rizvi',
    workInProgress: 'Work in progress',
    footerTitle: 'The Richest Treasure · Imam Ali’s Letter 53 to Malik al-Ashtar · Translated by Rasheed Turabi',
    sourcePdfLink: 'Source PDF Document',
    fontSettingsLink: 'Language & Font Settings'
  },
  ur: {
    brand: 'سب سے قیمتی خزانہ',
    nav: {
      overview: 'جائزہ',
      network: 'نیٹ ورک اور نقشہ',
      models: 'فکری ماڈلز',
      reader: 'مکمل خط',
      practice: 'روزمرہ عمل'
    },
    fontsAndLanguage: 'زبان اور فونٹ',
    projectCredit: 'مولانا سید ایمون رضوی کی جانب سے ایک سماجی خدمت کا منصوبہ',
    workInProgress: 'کام جاری ہے',
    footerTitle: 'سب سے قیمتی خزانہ · امام علیؑ کا خط ۵۳ بنام مالک اشترؒ · اردو نستعلیق و انگریزی تجزیاتی مطالعہ',
    sourcePdfLink: 'اصل پی ڈی ایف دستاویز',
    fontSettingsLink: 'زبان اور فونٹ کی ترتیبات'
  }
} as const;

export function getUiText(lang: Language) {
  return UI_TEXT[lang];
}
