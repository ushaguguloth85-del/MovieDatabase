import {IMAGE_URL} from '../../constants'

import './index.css'

const CastDetails = props => {
  const {cast} = props

  return (
    <div className="cast-container">
      <h2>Cast Details</h2>

      {cast.length === 0 ? (
        <p>No cast details available.</p>
      ) : (
        <div className="cast-grid">
          {cast.slice(0, 20).map(person => (
            <div className="cast-card" key={person.id}>
              <img
                src={
                  person.profile_path
                    ? `${IMAGE_URL}${person.profile_path}`
                    : 'https://via.placeholder.com/200x250?text=No+Image'
                }
                alt={person.name}
              />

              <div className="cast-info">
                <h3>{person.original_name}</h3>
                <p>As {person.character || 'Unknown Character'}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CastDetails
