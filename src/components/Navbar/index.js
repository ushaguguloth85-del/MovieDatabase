import {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'

import './index.css'

const Navbar = () => {
  const [searchInput, setSearchInput] = useState('')
  const history = useHistory()

  const onSearch = event => {
    event.preventDefault()

    if (searchInput.trim() !== '') {
      history.push(`/search?query=${encodeURIComponent(searchInput.trim())}`)
      setSearchInput('')
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <h1>movieDB</h1>
      </Link>

      <div className="nav-links">
        <Link to="/">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>
      </div>

      <form className="search-form" onSubmit={onSearch}>
        <input
          type="text"
          placeholder="Search Movies"
          value={searchInput}
          onChange={event => setSearchInput(event.target.value)}
        />

        <button type="submit">Search</button>
      </form>
    </nav>
  )
}

export default Navbar
