import { phraseDictionary, wordDictionary } from '../data/dictionaries'
import type { TranslationQuality } from '../store/types'

const normalize = (value: string) => value.trim().toLowerCase()

const stripPunctuation = (token: string) => token.replace(/[.,!?]/g, '')

const restorePunctuation = (original: string, translated: string) => {
  const trailing = original.match(/[.,!?]+$/)?.[0] ?? ''
  return `${translated}${trailing}`
}

const wordEntries = Object.entries(wordDictionary)
const wordReverse = wordEntries.reduce<Record<string, string>>((acc, [en, hi]) => {
  acc[normalize(hi)] = en
  return acc
}, {})

export const translateToHindi = (
  text: string,
  overrides: Record<string, string> = {},
): { text: string; quality: TranslationQuality } => {
  const normalized = normalize(text)
  const override = overrides[normalized]
  if (override) return { text: override, quality: 'Exact' }
  const phrase = phraseDictionary[normalized]
  if (phrase) return { text: phrase, quality: 'Exact' }

  const tokens = text.split(/\s+/)
  let matched = 0
  const translated = tokens.map((token) => {
    const core = stripPunctuation(token)
    const lookup = wordDictionary[normalize(core)]
    if (lookup) matched += 1
    return restorePunctuation(token, lookup ?? core)
  })

  const quality: TranslationQuality = matched / tokens.length > 0.5 ? 'Approx' : 'Approx'
  return { text: translated.join(' '), quality }
}

export const translateToEnglish = (
  text: string,
  overrides: Record<string, string> = {},
): { text: string; quality: TranslationQuality } => {
  const normalized = normalize(text)
  const override = overrides[normalized]
  if (override) return { text: override, quality: 'Exact' }

  const phraseEntry = Object.entries(phraseDictionary).find(
    ([, value]) => normalize(value) === normalized,
  )
  if (phraseEntry) return { text: phraseEntry[0], quality: 'Exact' }

  const tokens = text.split(/\s+/)
  let matched = 0
  const translated = tokens.map((token) => {
    const core = stripPunctuation(token)
    const lookup = wordReverse[normalize(core)]
    if (lookup) matched += 1
    return restorePunctuation(token, lookup ?? core)
  })

  const quality: TranslationQuality = matched / tokens.length > 0.5 ? 'Approx' : 'Approx'
  return { text: translated.join(' '), quality }
}
