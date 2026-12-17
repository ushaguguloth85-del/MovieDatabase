import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'

import CastDetails from '../CastDetails'

import {API_KEY, IMAGE_URL, ORIGINAL_IMAGE_URL} from '../../constants'

import './index.css'

const MovieDetails = () => {
  const {id} = useParams()

  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const getMovieDetails = async () => {
      setIsLoading(true)
      setError(false)

      try {
        const detailsUrl = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`

        const castUrl = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`

        const [detailsResponse, castResponse] = await Promise.all([
          fetch(detailsUrl),
          fetch(castUrl),
        ])

        if (!detailsResponse.ok || !castResponse.ok) {
          throw new Error('Unable to fetch movie details')
        }

        const detailsData = await detailsResponse.json()
        const castData = await castResponse.json()

        setMovie(detailsData)
        setCast(castData.cast || [])
      } catch (err) {
        setError(true)
      } finally {
        setIsLoading(false)
      }
    }

    getMovieDetails()
  }, [id])

  if (isLoading) {
    return <div className="details-status">Loading movie details...</div>
  }

  if (error || !movie) {
    return <div className="details-status">Unable to load movie details.</div>
  }

  const {
    title,
    backdrop_path: backdropPath,
    poster_path: posterPath,
    vote_average: voteAverage,
    runtime,
    genres,
    release_date: releaseDate,
    overview,
  } = movie

  const image = backdropPath || posterPath

  return (
    <div className="movie-details-container">
      <div
        className="movie-banner"
        style={{
          backgroundImage: image
            ? `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.85)), url(${ORIGINAL_IMAGE_URL}${image})`
            : 'none',
        }}
      >
        <img
          className="details-poster"
          src={
            posterPath
              ? `${IMAGE_URL}${posterPath}`
              : 'https://via.placeholder.com/300x450?text=No+Image'
          }
          alt={title}
        />

        <div className="details-content">
          <h1>{title}</h1>

          <p>⭐ Rating: {voteAverage} / 10</p>

          <p>Duration: {runtime ? `${runtime} minutes` : 'Not available'}</p>

          <p>
            Genre:{' '}
            {genres && genres.length > 0
              ? genres.map(genre => genre.name).join(', ')
              : 'Not available'}
          </p>

          <p>Release Date: {releaseDate || 'Not available'}</p>

          <h3>Overview</h3>
          <p>{overview || 'No overview available.'}</p>
        </div>
      </div>

      <CastDetails cast={cast} />
    </div>
  )
}

export default MovieDetails
