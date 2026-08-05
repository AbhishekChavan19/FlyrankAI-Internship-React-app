import { type Dispatch, type FormEvent, type MouseEvent, type SetStateAction } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import './Header.css'

interface HeaderProps {
  query: string
  setQuery: Dispatch<SetStateAction<string>>
  onSearch: () => void
  onHomeClick: () => void
}

function Header({ query, setQuery, onSearch, onHomeClick }: HeaderProps) {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch()
  }

  function handleHomeClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    onHomeClick()
    navigate('/')
  }

  async function handleLogout() {
    await logout()
    navigate('/auth')
  }

  return (
    <header className="header">
      <nav className="nav-links" aria-label="Primary navigation">
        <Link className="nav-link" to="/" onClick={handleHomeClick}>
          Home
        </Link>
        <Link className="nav-link" to="/favourites">
          Favourites
        </Link>
      </nav>

      <div className="header-actions">
        <form className="search-form" role="search" onSubmit={handleSubmit}>
          <input
            type="search"
            placeholder="Search"
            aria-label="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        {user && (
          <button type="button" className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  )
}

export default Header
