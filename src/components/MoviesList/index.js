import {useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'

import MovieCard from '../MovieCard'
import Pagination from '../Pagination'

import {API_KEY} from '../../constants'

import './index.css'

const MoviesList = props => {
  const {type} = props
  const location = useLocation()

  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  const query = new URLSearchParams(location.search).get('query')

  useEffect(() => {
    setPage(1)
  }, [type, query])

  useEffect(() => {
    const getMovies = async () => {
      setIsLoading(true)
      setError(false)

      try {
        let url = ''

        if (type === 'search') {
          if (!query) {
            setMovies([])
            setTotalPages(1)
            setIsLoading(false)
            return
          }

          url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
            query,
          )}&page=${page}`
        } else {
          url = `https://api.themoviedb.org/3/movie/${type}?api_key=${API_KEY}&language=en-US&page=${page}`
        }

        const response = await fetch(url)

        if (!response.ok) {
          throw new Error('Unable to fetch movies')
        }

        const data = await response.json()

        setMovies(data.results || [])
        setTotalPages(Math.min(data.total_pages || 1, 500))
      } catch (err) {
        setError(true)
        setMovies([])
      } finally {
        setIsLoading(false)
      }
    }

    getMovies()
  }, [type, page, query])

  const getHeading = () => {
    if (type === 'popular') {
      return 'Movies'
    }

    if (type === 'top_rated') {
      return 'Top Rated Movies'
    }

    if (type === 'upcoming') {
      return 'Upcoming Movies'
    }

    return `Search Results for "${query || ''}"`
  }

  const changePage = newPage => {
    setPage(newPage)
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  let content = null

  if (isLoading) {
    content = (
      <div className="status-container">
        <p>Loading movies...</p>
      </div>
    )
  } else if (error) {
    content = (
      <div className="status-container">
        <h2>Something went wrong</h2>
        <p>Please try again later.</p>
      </div>
    )
  } else if (movies.length === 0) {
    content = (
      <div className="status-container">
        <h2>No Movies Found</h2>
        <p>Try searching with another movie name.</p>
      </div>
    )
  } else {
    content = (
      <>
        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={changePage}
        />
      </>
    )
  }

  return (
    <div className="movies-container">
      <h1 className="page-heading">{getHeading()}</h1>
      {content}
    </div>
  )
}

export default MoviesList
