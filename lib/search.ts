export type SearchableDoc = {
  id: string
  title: string
  description: string
  tags: string[]
}

const K1 = 1.2
const B = 0.75
const FIELD_WEIGHTS = { title: 3, tags: 2, description: 1 } as const
const MIN_PREFIX_LENGTH = 2

const STOPWORDS = new Set([
  'a', 'al', 'con', 'de', 'del', 'el', 'en', 'la', 'las', 'lo', 'los',
  'o', 'para', 'por', 'se', 'sin', 'su', 'sus', 'un', 'una', 'y', 'que',
])

export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function tokenize(text: string): string[] {
  return normalize(text)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 0 && !STOPWORDS.has(token))
}

type IndexedDoc = { id: string; termFreq: Map<string, number>; length: number }

function indexDoc(doc: SearchableDoc): IndexedDoc {
  const termFreq = new Map<string, number>()
  let length = 0
  const add = (text: string, weight: number) => {
    for (const token of tokenize(text)) {
      termFreq.set(token, (termFreq.get(token) ?? 0) + weight)
      length += weight
    }
  }
  add(doc.title, FIELD_WEIGHTS.title)
  add(doc.tags.join(' '), FIELD_WEIGHTS.tags)
  add(doc.description, FIELD_WEIGHTS.description)
  return { id: doc.id, termFreq, length }
}

function matchesTerm(docTerm: string, queryTerm: string): boolean {
  if (docTerm === queryTerm) return true
  if (queryTerm.length < MIN_PREFIX_LENGTH) return false
  return docTerm.startsWith(queryTerm)
}

/**
 * BM25 ranking over title, tags and description. Query terms match document
 * terms by prefix (e.g. "propi" -> "propina") and accents are ignored.
 */
export function searchBM25<T extends SearchableDoc>(docs: T[], query: string): T[] {
  const queryTerms = Array.from(new Set(tokenize(query)))
  if (queryTerms.length === 0) return docs

  const indexed = docs.map(indexDoc)
  const avgLength =
    indexed.reduce((sum, doc) => sum + doc.length, 0) / Math.max(indexed.length, 1)
  const totalDocs = indexed.length

  const scores = indexed.map((doc) => {
    let score = 0
    for (const queryTerm of queryTerms) {
      let tf = 0
      for (const [term, freq] of doc.termFreq) {
        if (matchesTerm(term, queryTerm)) tf += freq
      }
      if (tf === 0) continue

      const docFreq = indexed.filter((d) =>
        Array.from(d.termFreq.keys()).some((term) => matchesTerm(term, queryTerm)),
      ).length
      const idf = Math.log(1 + (totalDocs - docFreq + 0.5) / (docFreq + 0.5))
      const norm = tf + K1 * (1 - B + (B * doc.length) / avgLength)
      score += idf * ((tf * (K1 + 1)) / norm)
    }
    return score
  })

  return docs
    .map((doc, index) => ({ doc, score: scores[index] }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.doc)
}
