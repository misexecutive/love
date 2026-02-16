export const seedFromString = (value: string) => {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

export const mulberry32 = (seed: number) => {
  let t = seed
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

export const seededPick = <T,>(items: T[], rng: () => number, count: number) => {
  const picks: T[] = []
  const pool = [...items]
  while (picks.length < count && pool.length > 0) {
    const index = Math.floor(rng() * pool.length)
    picks.push(pool.splice(index, 1)[0])
  }
  return picks
}
