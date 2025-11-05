import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  fetchMovies,
  deleteMovie,
  selectFilteredMovies,
  selectMoviesLoading,
  selectMoviesError,
  selectUniqueGenres,
  selectMoviesFilters,
  setGenreFilter,
  setSearchFilter,
  setSortBy,
  clearError
} from '../store/moviesSlice'
import MovieCard from './MovieCard'
import LoadingSpinner from './LoadingSpinner'

const MovieList = () => {
  const dispatch = useDispatch()
  const movies = useSelector(selectFilteredMovies)
  const loading = useSelector(selectMoviesLoading)
  const error = useSelector(selectMoviesError)
  const genres = useSelector(selectUniqueGenres)
  const filters = useSelector(selectMoviesFilters)

  useEffect(() => {
    dispatch(fetchMovies())
  }, [dispatch])

  useEffect(() => {
    if (error) {
      toast.error(error)
      dispatch(clearError())
    }
  }, [error, dispatch])

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await dispatch(deleteMovie(id)).unwrap()
        toast.success('Movie deleted successfully!')
      } catch (error) {
        toast.error('Failed to delete movie')
      }
    }
  }

  if (loading && movies.length === 0) {
    return <LoadingSpinner />
  }

  return (
    <div>
      {/* Controls Section */}
      <div className="controls">
        <div className="filter-controls">
          <input
            type="text"
            placeholder="Search movies..."
            value={filters.search}
            onChange={(e) => dispatch(setSearchFilter(e.target.value))}
          />
          
          <select
            value={filters.genre}
            onChange={(e) => dispatch(setGenreFilter(e.target.value))}
          >
            <option value="">All Genres</option>
            {genres.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
          
          <select
            value={filters.sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
          >
            <option value="title">Sort by Title</option>
            <option value="rating">Sort by Rating</option>
            <option value="genre">Sort by Genre</option>
          </select>
        </div>
        
        <Link to="/add" className="btn btn-primary">
          Add New Movie
        </Link>
      </div>

      {/* Error Display */}
      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {/* Movies Grid */}
      {movies.length === 0 && !loading ? (
        <div className="no-movies">
          <h3>No movies found</h3>
          <p>
            {filters.search || filters.genre 
              ? 'Try adjusting your filters or search terms.'
              : 'Start by adding your first movie!'
            }
          </p>
          <Link to="/add" className="btn btn-primary">
            Add Your First Movie
          </Link>
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Loading overlay for operations */}
      {loading && movies.length > 0 && (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      )}
    </div>
  )
}

export default MovieList
