import type { Exercise, Level, Stage } from '../store/types'
import { sentences } from './sentences'
import { vocab } from './vocab'

const triviaBank = [
  {
    fact: 'English has many borrowed words from Hindi, like “pajama” and “shampoo”.',
    question: 'Which of these words comes from Hindi?',
    choices: ['pajama', 'window', 'garden'],
    answer: 'pajama',
  },
  {
    fact: 'The word “please” makes requests sound polite.',
    question: 'Which sentence is more polite?',
    choices: ['Give me water.', 'Please give me water.', 'Water now.'],
    answer: 'Please give me water.',
  },
  {
    fact: 'English sentences usually follow Subject-Verb-Object order.',
    question: 'Which sentence has correct order?',
    choices: ['I tea drink.', 'Drink I tea.', 'I drink tea.'],
    answer: 'I drink tea.',
  },
  {
    fact: 'Short questions in English often use “Do/Does”.',
    question: 'Choose the correct question.',
    choices: ['Do you like tea?', 'You like tea?', 'Like you tea?'],
    answer: 'Do you like tea?',
  },
  {
    fact: 'Polite English uses “Could you” for requests.',
    question: 'Which is more polite?',
    choices: ['Open the door.', 'Could you open the door?', 'Door open.'],
    answer: 'Could you open the door?',
  },
]

const pickSentenceSlice = (start: number, count: number) =>
  sentences.slice(start, start + count)

const pickVocabSlice = (start: number, count: number) => vocab.slice(start, start + count)

const buildMCQ = (sentenceText: string, distractors: string[]): Exercise => ({
  id: `mcq-${sentenceText.slice(0, 10)}-${Math.random().toString(36).slice(2, 6)}`,
  type: 'mcq',
  prompt: 'Choose the correct sentence.',
  choices: [sentenceText, ...distractors].sort(() => Math.random() - 0.5),
  answer: sentenceText,
})

const buildArrange = (sentenceText: string): Exercise => ({
  id: `arrange-${sentenceText.slice(0, 10)}-${Math.random().toString(36).slice(2, 6)}`,
  type: 'arrange',
  prompt: 'Arrange the words to make a correct sentence.',
  words: sentenceText.replace(/[.,!?]/g, '').split(' '),
  answer: sentenceText.replace(/[.,!?]/g, ''),
})

const buildFillBlank = (sentenceText: string): Exercise => {
  const cleaned = sentenceText.replace(/[.,!?]/g, '')
  const words = cleaned.split(' ')
  const target = words.find((word) => word.length > 3) ?? words[words.length - 1]
  const prompt = cleaned.replace(target, '_____')
  return {
    id: `blank-${sentenceText.slice(0, 10)}-${Math.random().toString(36).slice(2, 6)}`,
    type: 'fill-blank',
    prompt,
    blankWord: target,
    answer: target,
  }
}

const buildMatch = (vocabIds: string[]): Exercise => ({
  id: `match-${vocabIds.join('-')}`,
  type: 'match',
  prompt: 'Match the English word with the Hindi meaning.',
  vocabIds,
})

const buildListenRepeat = (sentenceId: string): Exercise => ({
  id: `listen-${sentenceId}`,
  type: 'listen-repeat',
  prompt: 'Listen and repeat the sentence.',
  sentenceId,
  tips: ['Speak clearly', 'Use slow mode if needed'],
})

const buildRealLife = (sentenceId: string): Exercise => ({
  id: `real-${sentenceId}`,
  type: 'real-life',
  prompt: 'Say this in real life today.',
  sentenceId,
})

const buildTrivia = (index: number): Exercise => ({
  id: `trivia-${index}`,
  type: 'trivia',
  prompt: 'Daily Trivia',
  trivia: triviaBank[index % triviaBank.length],
})

const buildLevel = (
  stageIndex: number,
  levelIndex: number,
  sentenceStart: number,
  vocabStart: number,
): Level => {
  const sentenceSlice = pickSentenceSlice(sentenceStart, 3)
  const vocabSlice = pickVocabSlice(vocabStart, 4)
  const sentence = sentenceSlice[0]
  const distractors = sentenceSlice.slice(1).map((item) => item.text)

  return {
    id: `stage-${stageIndex + 1}-level-${levelIndex + 1}`,
    title: `Level ${levelIndex + 1}`,
    requiredAccuracy: 0.75,
    exercises: [
      buildListenRepeat(sentence.id),
      buildMCQ(sentence.text, distractors),
      buildArrange(sentence.text),
      buildFillBlank(sentence.text),
      buildMatch(vocabSlice.map((item) => item.id)),
      levelIndex % 2 === 0 ? buildTrivia(levelIndex) : buildRealLife(sentence.id),
    ],
  }
}

const stageDefs = [
  {
    id: 'stage-1',
    title: 'Stage 1: Basics',
    description: 'Greetings, simple needs, and polite words.',
  },
  {
    id: 'stage-2',
    title: 'Stage 2: Home Routine',
    description: 'Daily home activities and helpful requests.',
  },
  {
    id: 'stage-3',
    title: 'Stage 3: Market & Travel',
    description: 'Shopping, directions, and travel essentials.',
  },
  {
    id: 'stage-4',
    title: 'Stage 4: Work & Phone',
    description: 'Workplace talk and phone conversations.',
  },
  {
    id: 'stage-5',
    title: 'Stage 5: Polite Conversation',
    description: 'Polite requests and social phrases.',
  },
]

export const stages: Stage[] = stageDefs.map((stage, stageIndex) => {
  const levels: Level[] = []
  for (let level = 0; level < 10; level += 1) {
    const globalIndex = stageIndex * 10 + level
    levels.push(buildLevel(stageIndex, level, globalIndex * 3, globalIndex * 4))
  }
  return { ...stage, levels }
})
