import React from 'react'
import { Link } from 'react-router-dom'

const MovieCard = ({ movie, onDelete }) => {
  return (
    <div className="movie-card">
      <h3>{movie.title}</h3>
      <div className="genre">{movie.genre}</div>
      <p className="rating">⭐ {movie.rating}/10</p>
      
      <div className="movie-actions">
        <Link to={`/edit/${movie.id}`} className="btn btn-secondary">
          Edit
        </Link>
        <button
          onClick={() => onDelete(movie.id, movie.title)}
          className="btn btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default MovieCard
