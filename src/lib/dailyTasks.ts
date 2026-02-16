import { sentences } from '../data/sentences'
import { vocab } from '../data/vocab'
import { mulberry32, seedFromString, seededPick } from './prng'

export const getDailyTasks = (date = new Date()) => {
  const dateKey = date.toISOString().slice(0, 10)
  const rng = mulberry32(seedFromString(dateKey))
  const dailySentences = seededPick(sentences, rng, 3)
  const dailyVocab = seededPick(vocab, rng, 5)
  const quizSentence = seededPick(sentences, rng, 1)[0]
  const distractors = seededPick(
    sentences.filter((item) => item.id !== quizSentence.id),
    rng,
    2,
  ).map((item) => item.text)

  return {
    dateKey,
    sentences: dailySentences,
    vocab: dailyVocab,
    quiz: {
      question: 'Choose the correct sentence',
      choices: [quizSentence.text, ...distractors].sort(() => rng() - 0.5),
      answer: quizSentence.text,
    },
  }
}
