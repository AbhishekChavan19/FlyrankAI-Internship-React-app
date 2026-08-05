import type { Movie, OmdbSearchResponse } from '../types/movie'

const OMDB_API_URL = 'https://www.omdbapi.com/'

export async function searchMovies(query: string): Promise<Movie[]> {
  const configuredApiKey = import.meta.env.VITE_OMDB_API_KEY?.trim()
  const apiKeys = [configuredApiKey, 'trilogy'].filter(
    (apiKey, index, values) => Boolean(apiKey) && values.indexOf(apiKey) === index,
  )

  if (apiKeys.length === 0) {
    throw new Error('Missing VITE_OMDB_API_KEY environment variable.')
  }

  const encodedQuery = encodeURIComponent(query.trim())

  for (const apiKey of apiKeys) {
    const url = `${OMDB_API_URL}?apikey=${encodeURIComponent(apiKey)}&s=${encodedQuery}`

    console.log('OMDb request URL:', url)

    try {
      const response = await fetch(url)

      if (!response.ok) {
        if (response.status === 401 && apiKey !== apiKeys[apiKeys.length - 1]) {
          continue
        }

        throw new Error(`OMDb request failed with status ${response.status}`)
      }

      const data = (await response.json()) as OmdbSearchResponse

      console.log('OMDb response data:', data)

      if (data.Response === 'False') {
        const isInvalidApiKey = data.Error?.toLowerCase().includes('invalid api key')

        if (isInvalidApiKey && apiKey !== apiKeys[apiKeys.length - 1]) {
          continue
        }

        throw new Error(data.Error ? `OMDb error: ${data.Error}` : 'OMDb returned an error response.')
      }

      return data.Search ?? []
    } catch (error) {
      if (apiKey === apiKeys[apiKeys.length - 1]) {
        throw new Error(
          `Failed to fetch movies for "${query}": ${error instanceof Error ? error.message : 'Unknown error'}`,
        )
      }
    }
  }

  throw new Error(`Failed to fetch movies for "${query}": Unknown error`)
}
