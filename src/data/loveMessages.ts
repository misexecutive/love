export type LoveMessage = {
  id: string
  english: string
  hindi: string
}

const baseMessages: LoveMessage[] = [
  { id: 'base-1', english: 'You are my calm in a busy day.', hindi: 'व्यस्त दिन में तुम मेरी शांति हो।' },
  { id: 'base-2', english: 'Your smile makes my home brighter.', hindi: 'तुम्हारी मुस्कान मेरे घर को रोशन करती है।' },
  { id: 'base-3', english: 'Every day with you feels gentle.', hindi: 'तुम्हारे साथ हर दिन सुकूनभरा लगता है।' },
  { id: 'base-4', english: 'Thank you for being my partner and friend.', hindi: 'मेरी साथी और दोस्त बनने के लिए धन्यवाद।' },
  { id: 'base-5', english: 'You make ordinary moments special.', hindi: 'तुम साधारण पलों को खास बना देती हो।' },
  { id: 'base-6', english: 'I am proud of your learning journey.', hindi: 'तुम्हारी सीखने की यात्रा पर मुझे गर्व है।' },
  { id: 'base-7', english: 'You are stronger than any doubt.', hindi: 'तुम किसी भी संदेह से ज्यादा मजबूत हो।' },
  { id: 'base-8', english: 'Your effort inspires me every day.', hindi: 'तुम्हारी मेहनत मुझे रोज़ प्रेरित करती है।' },
  { id: 'base-9', english: 'Together we grow, together we shine.', hindi: 'हम साथ बढ़ते हैं, साथ चमकते हैं।' },
  { id: 'base-10', english: 'I love the way you care for everyone.', hindi: 'मुझे पसंद है कि तुम सबका ख्याल रखती हो।' },
  { id: 'base-11', english: 'You are my favorite hello.', hindi: 'तुम मेरा पसंदीदा नमस्ते हो।' },
  { id: 'base-12', english: 'Your kindness is my daily comfort.', hindi: 'तुम्हारी दयालुता मेरा रोज़ का सुकून है।' },
  { id: 'base-13', english: 'I am lucky to learn life with you.', hindi: 'तुम्हारे साथ जीवन सीखना मेरे लिए सौभाग्य है।' },
  { id: 'base-14', english: 'You make our dreams feel possible.', hindi: 'तुम हमारे सपनों को संभव बनाती हो।' },
  { id: 'base-15', english: 'Your voice feels like home.', hindi: 'तुम्हारी आवाज़ घर जैसी लगती है।' },
  { id: 'base-16', english: 'Every small step you take matters.', hindi: 'तुम्हारा हर छोटा कदम मायने रखता है।' },
  { id: 'base-17', english: 'You are my forever teammate.', hindi: 'तुम मेरी हमेशा की टीममेट हो।' },
  { id: 'base-18', english: 'I love watching you grow in confidence.', hindi: 'तुम्हें आत्मविश्वास में बढ़ते देखना मुझे अच्छा लगता है।' },
  { id: 'base-19', english: 'Your laughter is my favorite music.', hindi: 'तुम्हारी हँसी मेरा पसंदीदा संगीत है।' },
  { id: 'base-20', english: 'You are the soft light in my day.', hindi: 'तुम मेरे दिन की नरम रोशनी हो।' },
]

const adjectives = [
  { en: 'brave', hi: 'बहादुर' },
  { en: 'gentle', hi: 'कोमल' },
  { en: 'bright', hi: 'उज्ज्वल' },
  { en: 'kind', hi: 'दयालु' },
  { en: 'strong', hi: 'मजबूत' },
  { en: 'graceful', hi: 'सौम्य' },
  { en: 'patient', hi: 'धैर्यवान' },
  { en: 'beautiful', hi: 'सुंदर' },
  { en: 'steady', hi: 'स्थिर' },
  { en: 'loving', hi: 'प्यार करने वाली' },
]

const nouns = [
  { en: 'heartbeat', hi: 'धड़कन' },
  { en: 'sunshine', hi: 'धूप' },
  { en: 'peace', hi: 'शांति' },
  { en: 'home', hi: 'घर' },
  { en: 'joy', hi: 'खुशी' },
  { en: 'strength', hi: 'ताकत' },
  { en: 'smile', hi: 'मुस्कान' },
  { en: 'dream', hi: 'सपना' },
  { en: 'hope', hi: 'उम्मीद' },
  { en: 'comfort', hi: 'सुकून' },
]

const generated: LoveMessage[] = []
let idCounter = 1
for (const adj of adjectives) {
  for (const noun of nouns) {
    if (generated.length >= 110) break
    generated.push({
      id: `gen-${idCounter}`,
      english: `You are my ${adj.en} ${noun.en}.`,
      hindi: `तुम मेरा ${adj.hi} ${noun.hi} हो।`,
    })
    idCounter += 1
  }
}

export const loveMessages: LoveMessage[] = [...baseMessages, ...generated].slice(0, 120)
