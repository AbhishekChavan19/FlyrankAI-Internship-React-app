import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { deleteFavourite, loadFavourites } from './FavouritesModel'
import type { Movie } from '../../types/movie'

export function useFavouritesViewModel() {
  const { user } = useAuth()
  const [favourites, setFavourites] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function loadMovies() {
    if (!user?.uid) {
      setFavourites([])
      return
    }

    setLoading(true)
    setError(null)

    try {
      const nextFavourites = await loadFavourites(user.uid)
      setFavourites(nextFavourites)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }

  async function removeMovie(imdbID: string) {
    if (!user?.uid) {
      setError('A valid user ID is required.')
      return
    }

    try {
      await deleteFavourite(user.uid, imdbID)
      setFavourites((currentFavourites) => currentFavourites.filter((movie) => movie.imdbID !== imdbID))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.')
    }
  }

  useEffect(() => {
    void loadMovies()
  }, [user?.uid])

  return {
    favourites,
    loading,
    error,
    loadMovies,
    removeMovie,
  }
}
