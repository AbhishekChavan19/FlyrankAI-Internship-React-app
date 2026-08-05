import MovieCard from '../../components/MovieCard/MovieCard'
import './FavouritesView.css'
import { useFavouritesViewModel } from './useFavouritesViewModel'

function FavouritesView() {
  const { favourites, loading, error, removeMovie } = useFavouritesViewModel()

  return (
    <section>
      {loading && <p>Loading favourites...</p>}
      {error && <p>{error}</p>}

      {!loading && favourites.length === 0 && !error ? <p>No favourites yet.</p> : null}

      <ul className="movie-list">
        {favourites.map((movie) => (
          <li key={movie.imdbID}>
            <MovieCard movie={movie} />
            <button
              type="button"
              className="favourites-remove-button"
              onClick={() => void removeMovie(movie.imdbID)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FavouritesView
