import {useHistory} from 'react-router-dom'

import {IMAGE_URL} from '../../constants'

import './index.css'

const MovieCard = props => {
  const {movie} = props
  const history = useHistory()

  const movieId = movie.id
  const movieTitle = movie.title
  const posterPath = movie.poster_path
  const voteAverage = movie.vote_average

  const onClickViewDetails = () => {
    history.push(`/movies/${movieId}`)
  }

  return (
    <div className="movie-card">
      <img
        src={
          posterPath
            ? `${IMAGE_URL}${posterPath}`
            : 'https://via.placeholder.com/300x450?text=No+Image'
        }
        alt={movieTitle}
      />

      <div className="movie-card-content">
        <h3>{movieTitle}</h3>
        <p>⭐ {voteAverage} / 10</p>

        <button
          type="button"
          className="details-button"
          onClick={onClickViewDetails}
        >
          View Details
        </button>
      </div>
    </div>
  )
}

export default MovieCard
