import type { Locale } from '../i18n/locales.ts';

export function chatLocale(question: string): Locale | undefined {
  // shortcut: EN/ID word clues fall back to the page language, add language detection if more locales ship.
  const indonesian = question.match(/\b(?:apa|apakah|siapa|mana|bagaimana|kenapa|tolong|bisa|jelaskan|ceritakan|ringkas(?:kan)?|bandingkan|perbedaan|dengan|yang|dan|saya|untuk|sebutkan|daftar|tampilkan|pengalaman|proyek)\b/gi)?.length ?? 0;
  const english = question.match(/\b(?:what|which|who|how|why|can|could|please|tell|explain|summari[sz]e|compare|difference|between|about|does|is|are|the|and|list|show)\b/gi)?.length ?? 0;
  return /\b(?:in english|bahasa inggris)\b/i.test(question) ? 'en'
    : /\b(?:in indonesian|bahasa indonesia)\b/i.test(question) ? 'id'
    : indonesian === english ? undefined : indonesian > english ? 'id' : 'en';
}

export function chatActivity(question: string) {
  const kind = /\b(?:compare|comparison|versus|vs|difference|bandingkan|perbandingan|perbedaan|bedanya)\b/i.test(question) ? 'compare'
    : /\b(?:summari[sz]e|summary|ringkas(?:kan|an)?|rangkum(?:kan|an)?)\b/i.test(question) ? 'summarize'
    : /\b(?:explain|how (?:does|do|did)|jelaskan|bagaimana|cara kerja)\b/i.test(question) ? 'explain'
    : 'answer';
  return { locale: chatLocale(question), kind } as const;
}

export function formatChatSeconds(milliseconds: number, locale: Locale) {
  return new Intl.NumberFormat(locale, { style: 'unit', unit: 'second', unitDisplay: 'long', maximumFractionDigits: 1 }).format(milliseconds / 1000);
}
