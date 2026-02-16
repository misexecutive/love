import type { Sentence } from '../store/types'

const subjects = [
  { en: 'I', hi: 'मैं' },
  { en: 'You', hi: 'आप' },
  { en: 'We', hi: 'हम' },
  { en: 'They', hi: 'वे' },
  { en: 'He', hi: 'वह' },
  { en: 'She', hi: 'वह' },
]

const objects = [
  { en: 'water', hi: 'पानी', keywords: ['water', 'drink'] },
  { en: 'tea', hi: 'चाय', keywords: ['tea'] },
  { en: 'help', hi: 'मदद', keywords: ['help'] },
  { en: 'rest', hi: 'आराम', keywords: ['rest'] },
  { en: 'a break', hi: 'एक ब्रेक', keywords: ['break'] },
  { en: 'an appointment', hi: 'एक अपॉइंटमेंट', keywords: ['appointment'] },
  { en: 'the key', hi: 'चाबी', keywords: ['key'] },
  { en: 'a taxi', hi: 'टैक्सी', keywords: ['taxi'] },
  { en: 'a ticket', hi: 'टिकट', keywords: ['ticket'] },
  { en: 'more time', hi: 'और समय', keywords: ['time'] },
  { en: 'some medicine', hi: 'कुछ दवा', keywords: ['medicine'] },
  { en: 'a phone call', hi: 'एक कॉल', keywords: ['call'] },
]

const templates = [
  {
    en: '{subject} need {object}.',
    hi: '{subjectHi} {objectHi} चाहिए।',
    category: 'Basics',
    difficulty: 1,
  },
  {
    en: '{subject} want {object}.',
    hi: '{subjectHi} {objectHi} चाहती/चाहता है।',
    category: 'Basics',
    difficulty: 1,
  },
  {
    en: '{subject} can get {object}.',
    hi: '{subjectHi} {objectHi} ले सकते हैं।',
    category: 'Market & Travel',
    difficulty: 2,
  },
  {
    en: '{subject} will arrange {object}.',
    hi: '{subjectHi} {objectHi} का इंतज़ाम करेंगे।',
    category: 'Work & Phone',
    difficulty: 2,
  },
  {
    en: '{subject} should share {object}.',
    hi: '{subjectHi} {objectHi} साझा करना चाहिए।',
    category: 'Polite Conversation',
    difficulty: 3,
  },
  {
    en: '{subject} like {object}.',
    hi: '{subjectHi} {objectHi} पसंद है।',
    category: 'Home Routine',
    difficulty: 1,
  },
]

const fixedSentences: Sentence[] = [
  {
    id: 'fixed-1',
    text: 'Please open the window.',
    hindiMeaning: 'कृपया खिड़की खोलिए।',
    category: 'Home Routine',
    difficulty: 1,
    keywords: ['open', 'window'],
  },
  {
    id: 'fixed-2',
    text: 'Where is the nearest market?',
    hindiMeaning: 'सबसे नज़दीकी बाज़ार कहाँ है?',
    category: 'Market & Travel',
    difficulty: 2,
    keywords: ['market', 'where'],
  },
  {
    id: 'fixed-3',
    text: 'I am learning English every day.',
    hindiMeaning: 'मैं रोज़ अंग्रेज़ी सीख रहा/रही हूँ।',
    category: 'Basics',
    difficulty: 1,
    keywords: ['english', 'learn'],
  },
  {
    id: 'fixed-4',
    text: 'Can you speak slowly?',
    hindiMeaning: 'क्या आप धीरे बोल सकते हैं?',
    category: 'Polite Conversation',
    difficulty: 2,
    keywords: ['slow', 'speak'],
  },
  {
    id: 'fixed-5',
    text: 'I have finished my work.',
    hindiMeaning: 'मैंने अपना काम पूरा कर लिया है।',
    category: 'Work & Phone',
    difficulty: 2,
    keywords: ['work', 'done'],
  },
  {
    id: 'fixed-6',
    text: 'Let us go to the doctor.',
    hindiMeaning: 'चलो डॉक्टर के पास चलते हैं।',
    category: 'Market & Travel',
    difficulty: 2,
    keywords: ['doctor'],
  },
  {
    id: 'fixed-7',
    text: 'Please turn off the light.',
    hindiMeaning: 'कृपया लाइट बंद करें।',
    category: 'Home Routine',
    difficulty: 1,
    keywords: ['light', 'off'],
  },
  {
    id: 'fixed-8',
    text: 'I am proud of you.',
    hindiMeaning: 'मुझे तुम पर गर्व है।',
    category: 'Polite Conversation',
    difficulty: 1,
    keywords: ['proud'],
  },
  {
    id: 'fixed-9',
    text: 'What time is it now?',
    hindiMeaning: 'अभी कितना बजा है?',
    category: 'Basics',
    difficulty: 1,
    keywords: ['time'],
  },
  {
    id: 'fixed-10',
    text: 'Please wait for me.',
    hindiMeaning: 'कृपया मेरा इंतज़ार करें।',
    category: 'Polite Conversation',
    difficulty: 1,
    keywords: ['wait'],
  },
]

const generated: Sentence[] = []
let counter = 1
for (const template of templates) {
  for (const subject of subjects) {
    for (const object of objects) {
      if (generated.length >= 330) break
      const text = template.en
        .replace('{subject}', subject.en)
        .replace('{object}', object.en)
      const hindiMeaning = template.hi
        .replace('{subjectHi}', subject.hi)
        .replace('{objectHi}', object.hi)
      generated.push({
        id: `gen-${counter}`,
        text,
        hindiMeaning,
        category: template.category,
        difficulty: template.difficulty as 1 | 2 | 3,
        keywords: [subject.en.toLowerCase(), object.en, ...object.keywords],
      })
      counter += 1
    }
  }
}

export const sentences: Sentence[] = [...fixedSentences, ...generated].slice(0, 340)
