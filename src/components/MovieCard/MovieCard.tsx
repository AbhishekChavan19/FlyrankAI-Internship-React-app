import './MovieCard.css'
import { useNavigate } from 'react-router-dom'
import { saveFavourite } from '../../pages/Favourites/FavouritesModel'
import type { Movie } from '../../types/movie'
import { useAuth } from '../../context/AuthContext'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate()
  const { user } = useAuth()

  async function handleFavouriteClick() {
    if (!user?.uid) {
      navigate('/favourites')
      return
    }

    try {
      await saveFavourite(user.uid, movie)
    } catch (error) {
      console.error(error instanceof Error ? error.message : 'Failed to save favourite movie.')
    }
  }

  return (
    <li className="movie-card">
      {movie.Poster && movie.Poster !== 'N/A' ? (
        <img src={movie.Poster} alt={movie.Title} />
      ) : null}
      <h3>{movie.Title}</h3>
      <p>Year: {movie.Year}</p>
      <p>Type: {movie.Type}</p>
      <button type="button" onClick={() => { void handleFavouriteClick() }}>
        Favourite
      </button>
    </li>
  )
}

export default MovieCard
