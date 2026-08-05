import { useEffect, useState } from 'react'
import { getMovies, initialMovies } from './HomeModel'
import type { Movie } from '../../types/movie'

export function useHomeViewModel() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [initialLoadVersion, setInitialLoadVersion] = useState(0)

  useEffect(() => {
    let isActive = true

    async function loadInitialMovies() {
      setLoading(true)
      setError(null)

      try {
        const nextMovies = await initialMovies()

        if (isActive) {
          setMovies(nextMovies)
        }
      } catch (err) {
        if (isActive) {
          setMovies([])
          setError(err instanceof Error ? err.message : 'An unexpected error occurred.')
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    void loadInitialMovies()

    return () => {
      isActive = false
    }
  }, [initialLoadVersion])

  async function handleSearch() {
    setLoading(true)
    setError(null)

    try {
      const nextMovies = await getMovies(query)
      setMovies(nextMovies)
    } catch (err) {
      setMovies([])
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }

  function resetHome() {
    setQuery('')
    setInitialLoadVersion((currentValue) => currentValue + 1)
  }

  return {
    query,
    setQuery,
    movies,
    loading,
    error,
    handleSearch,
    resetHome,
  }
}
