import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Header from './Header'
import AuthView from './pages/Auth/AuthView'
import FavouritesView from './pages/Favourites/FavouritesView'
import HomeView from './pages/Home/HomeView'
import { useHomeViewModel } from './pages/Home/useHomeViewModel'

function AppRoutes() {
  const { user, authLoading } = useAuth()
  const { query, setQuery, movies, loading, error, handleSearch, resetHome } = useHomeViewModel()

  if (authLoading) {
    return <p>Loading authentication...</p>
  }

  return (
    <>
      <Header query={query} setQuery={setQuery} onSearch={handleSearch} onHomeClick={resetHome} />
      <Routes>
        <Route path="/" element={<HomeView movies={movies} loading={loading} error={error} />} />
        <Route
          path="/favourites"
          element={user ? <FavouritesView /> : <Navigate to="/auth" replace />}
        />
        <Route path="/auth" element={user ? <Navigate to="/" replace /> : <AuthView />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
