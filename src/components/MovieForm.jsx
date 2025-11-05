import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  addMovie,
  updateMovie,
  selectAllMovies,
  selectMoviesLoading
} from '../store/moviesSlice'

const MovieForm = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams()
  const movies = useSelector(selectAllMovies)
  const loading = useSelector(selectMoviesLoading)
  
  const isEditing = Boolean(id)
  const movieToEdit = isEditing ? movies.find(movie => movie.id === parseInt(id)) : null

  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    rating: ''
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isEditing && movieToEdit) {
      setFormData({
        title: movieToEdit.title,
        genre: movieToEdit.genre,
        rating: movieToEdit.rating.toString()
      })
    }
  }, [isEditing, movieToEdit])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }

    if (!formData.genre.trim()) {
      newErrors.genre = 'Genre is required'
    }

    if (!formData.rating) {
      newErrors.rating = 'Rating is required'
    } else {
      const rating = parseFloat(formData.rating)
      if (isNaN(rating) || rating < 0 || rating > 10) {
        newErrors.rating = 'Rating must be a number between 0 and 10'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const movieData = {
      title: formData.title.trim(),
      genre: formData.genre.trim(),
      rating: parseFloat(formData.rating)
    }

    try {
      if (isEditing) {
        await dispatch(updateMovie({ 
          id: parseInt(id), 
          movieData 
        })).unwrap()
        toast.success('Movie updated successfully!')
      } else {
        await dispatch(addMovie(movieData)).unwrap()
        toast.success('Movie added successfully!')
      }
      navigate('/')
    } catch (error) {
      toast.error(isEditing ? 'Failed to update movie' : 'Failed to add movie')
    }
  }

  const genres = [
    'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime',
    'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror',
    'Music', 'Mystery', 'Romance', 'Sci-Fi', 'Sport', 'Thriller', 'War', 'Western'
  ]

  if (isEditing && !movieToEdit) {
    return (
      <div className="error">
        Movie not found. <Link to="/" className="btn btn-primary">Go Back</Link>
      </div>
    )
  }

  return (
    <div>
      <div className="movie-form">
        <h2>{isEditing ? 'Edit Movie' : 'Add New Movie'}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter movie title"
              className={errors.title ? 'error' : ''}
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="genre">Genre *</label>
            <select
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className={errors.genre ? 'error' : ''}
            >
              <option value="">Select a genre</option>
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
            {errors.genre && <span className="error-text">{errors.genre}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating (0-10) *</label>
            <input
              type="number"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              placeholder="Enter rating (0-10)"
              min="0"
              max="10"
              step="0.1"
              className={errors.rating ? 'error' : ''}
            />
            {errors.rating && <span className="error-text">{errors.rating}</span>}
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : (isEditing ? 'Update Movie' : 'Add Movie')}
            </button>
            <Link to="/" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MovieForm
