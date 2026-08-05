import type { Movie } from '../../types/movie'
import MovieCard from '../../components/MovieCard/MovieCard'
import './HomeView.css'

interface HomeViewProps {
  movies: Movie[]
  loading: boolean
  error: string | null
}

function HomeView({ movies, loading, error }: HomeViewProps) {
  return (
    <section>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <ul className="movie-list">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </ul>
    </section>
  )
}

export default HomeView
