export const areas = [
  { id: 'hayatabad', group: 'core', en: 'Hayatabad', ur: 'حیات آباد', aliases: ['hayatabad'] },
  { id: 'hayatabad-p12', group: 'core', en: 'Hayatabad Phase 1–2', ur: 'حیات آباد فیز 1–2', aliases: ['phase 1', 'phase 2', 'fiz'] },
  { id: 'hayatabad-p3', group: 'core', en: 'Hayatabad Phase 3', ur: 'حیات آباد فیز 3', aliases: ['phase 3'] },
  { id: 'hayatabad-p4', group: 'core', en: 'Hayatabad Phase 4', ur: 'حیات آباد فیز 4', aliases: ['phase 4'] },
  { id: 'hayatabad-p5', group: 'core', en: 'Hayatabad Phase 5', ur: 'حیات آباد فیز 5', aliases: ['phase 5'] },
  { id: 'hayatabad-p6', group: 'core', en: 'Hayatabad Phase 6', ur: 'حیات آباد فیز 6', aliases: ['phase 6'] },
  { id: 'hayatabad-p7', group: 'core', en: 'Hayatabad Phase 7', ur: 'حیات آباد فیز 7', aliases: ['phase 7'] },
  { id: 'university-town', group: 'core', en: 'University Town', ur: 'یونیورسٹی ٹاؤن', aliases: ['university', 'uni town'] },
  { id: 'saddar', group: 'core', en: 'Saddar', ur: 'صدر', aliases: ['saddar', 'sadar'] },
  { id: 'gulbahar', group: 'core', en: 'Gulbahar', ur: 'گل بہار', aliases: ['gulbahar', 'gul bahar'] },
  { id: 'tehkal', group: 'core', en: 'Tehkal', ur: 'تحکال', aliases: ['tehkal', 'tahkal'] },
  { id: 'cantt', group: 'core', en: 'Cantt', ur: 'کینٹ', aliases: ['cantt', 'cantonment'] },
  { id: 'board', group: 'core', en: 'Board Bazaar', ur: 'بورڈ بازار', aliases: ['board'] },
  { id: 'warsak-road', group: 'core', en: 'Warsak Road', ur: 'ورسک روڈ', aliases: ['warsak'] },
  { id: 'abdara', group: 'core', en: 'Abdara Road', ur: 'ابدارا روڈ', aliases: ['abdara'] },
  { id: 'danishabad', group: 'core', en: 'Danish Abad', ur: 'دانش آباد', aliases: ['danish'] },
  { id: 'nishtarabad', group: 'core', en: 'Nishtarabad', ur: 'نشتر آباد', aliases: ['nishtar', 'nishter'] },
  { id: 'officers-colony', group: 'core', en: 'Officers Colony', ur: 'آفیسرز کالونی', aliases: ['officers'] },
  { id: 'faqirabad', group: 'ask', en: 'Faqirabad', ur: 'فقیر آباد', aliases: ['faqir', 'fakir'] },
  { id: 'hashtnagri', group: 'ask', en: 'Hashtnagri', ur: 'ہشت نگری', aliases: ['hashtnagri', 'hashtnagari'] },
  { id: 'dabgari', group: 'ask', en: 'Dabgari', ur: 'ڈبگری', aliases: ['dabgari'] },
  { id: 'karkhano', group: 'ask', en: 'Karkhano Market', ur: 'کارخانہ مارکیٹ', aliases: ['karkhano'] },
  { id: 'regi', group: 'ask', en: 'Regi Model Town', ur: 'ریگی ماڈل ٹاؤن', aliases: ['regi'] },
  { id: 'arbab-road', group: 'ask', en: 'Arbab Road', ur: 'ارباب روڈ', aliases: ['arbab'] },
  { id: 'jamrud-road', group: 'ask', en: 'Jamrud Road', ur: 'جمرود روڈ', aliases: ['jamrud'] },
  { id: 'ring-road', group: 'ask', en: 'Ring Road', ur: 'رنگ روڈ', aliases: ['ring road'] },
  { id: 'chamkani', group: 'ask', en: 'Chamkani', ur: 'چمکنی', aliases: ['chamkani'] },
  { id: 'kohat-road', group: 'ask', en: 'Kohat Road', ur: 'کوہاٹ روڈ', aliases: ['kohat'] },
  { id: 'gt-road', group: 'ask', en: 'GT Road', ur: 'جی ٹی روڈ', aliases: ['gt road', 'g.t'] },
  { id: 'palosi', group: 'ask', en: 'Palosi', ur: 'پالوسی', aliases: ['palosi'] },
  { id: 'dalazak-road', group: 'ask', en: 'Dalazak Road', ur: 'دلزک روڈ', aliases: ['dalazak'] },
  { id: 'qissa-khwani', group: 'ask', en: 'Qissa Khwani', ur: 'قصہ خوانی', aliases: ['qissa', 'khwani'] },
];

export function areaName(area, locale) {
  return locale === 'ur' ? area.ur : area.en;
}

export function filterAreas(query) {
  const q = query.trim().toLowerCase();
  if (!q) return areas.filter((area) => area.group === 'core').slice(0, 6);
  return areas
    .filter((area) => {
      const haystack = [area.en, area.ur, area.id, ...(area.aliases || [])].join(' ').toLowerCase();
      return haystack.includes(q);
    })
    .slice(0, 7);
}
