import { searchMovies } from '../../services/omdbMovieService'
import type { Movie } from '../../types/movie'

const seedKeywords = [
  'Batman',
  'Avengers',
  'Harry Potter',
  'Star Wars',
  'Spider-Man',
  'Marvel',
  'Disney',
  'Matrix',
  'Lord of the Rings',
  'Fast',
  'Mission Impossible',
  'Pixar',
  'Horror',
  'Comedy',
  'Action',
]

function shuffleItems<T>(items: T[]): T[] {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const temp = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = temp
  }

  return shuffled
}

export async function getMovies(query: string): Promise<Movie[]> {
  const cleanedQuery = query.trim()

  if (cleanedQuery.length < 2) {
    throw new Error('Query must contain at least two characters.')
  }

  return searchMovies(cleanedQuery)
}

export async function initialMovies(): Promise<Movie[]> {
  const selectedKeywords = shuffleItems(seedKeywords).slice(0, 10)
  const responses = await Promise.all(selectedKeywords.map((keyword) => searchMovies(keyword)))
  const mergedMovies = responses.flat()
  const uniqueMovies = mergedMovies.filter(
    (movie, index, allMovies) => allMovies.findIndex((item) => item.imdbID === movie.imdbID) === index,
  )

  if (uniqueMovies.length <= 20) {
    return shuffleItems(uniqueMovies)
  }

  return shuffleItems(uniqueMovies).slice(0, 20)
}
