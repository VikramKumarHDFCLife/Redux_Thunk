import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API_URL = 'http://localhost:4000/movies'

// Async thunks
export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error('Failed to fetch movies')
      }
      const data = await response.json()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const addMovie = createAsyncThunk(
  'movies/addMovie',
  async (movieData, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieData),
      })
      if (!response.ok) {
        throw new Error('Failed to add movie')
      }
      const data = await response.json()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const updateMovie = createAsyncThunk(
  'movies/updateMovie',
  async ({ id, movieData }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieData),
      })
      if (!response.ok) {
        throw new Error('Failed to update movie')
      }
      const data = await response.json()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteMovie = createAsyncThunk(
  'movies/deleteMovie',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Failed to delete movie')
      }
      return id
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  movies: [],
  loading: false,
  error: null,
  filters: {
    genre: '',
    search: '',
    sortBy: 'title'
  }
}

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setGenreFilter: (state, action) => {
      state.filters.genre = action.payload
    },
    setSearchFilter: (state, action) => {
      state.filters.search = action.payload
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload
    },
    clearError: (state) => {
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch movies
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false
        state.movies = action.payload
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Add movie
      .addCase(addMovie.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addMovie.fulfilled, (state, action) => {
        state.loading = false
        state.movies.push(action.payload)
      })
      .addCase(addMovie.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Update movie
      .addCase(updateMovie.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateMovie.fulfilled, (state, action) => {
        state.loading = false
        const index = state.movies.findIndex(movie => movie.id === action.payload.id)
        if (index !== -1) {
          state.movies[index] = action.payload
        }
      })
      .addCase(updateMovie.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Delete movie
      .addCase(deleteMovie.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.loading = false
        state.movies = state.movies.filter(movie => movie.id !== action.payload)
      })
      .addCase(deleteMovie.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { setGenreFilter, setSearchFilter, setSortBy, clearError } = moviesSlice.actions

// Selectors
export const selectAllMovies = (state) => state.movies.movies
export const selectMoviesLoading = (state) => state.movies.loading
export const selectMoviesError = (state) => state.movies.error
export const selectMoviesFilters = (state) => state.movies.filters

export const selectFilteredMovies = (state) => {
  const movies = selectAllMovies(state)
  const { genre, search, sortBy } = selectMoviesFilters(state)
  
  let filteredMovies = movies
  
  // Filter by genre
  if (genre) {
    filteredMovies = filteredMovies.filter(movie => 
      movie.genre.toLowerCase() === genre.toLowerCase()
    )
  }
  
  // Filter by search term
  if (search) {
    filteredMovies = filteredMovies.filter(movie =>
      movie.title.toLowerCase().includes(search.toLowerCase())
    )
  }
  
  // Sort movies
  filteredMovies = [...filteredMovies].sort((a, b) => {
    if (sortBy === 'rating') {
      return b.rating - a.rating
    } else if (sortBy === 'title') {
      return a.title.localeCompare(b.title)
    } else if (sortBy === 'genre') {
      return a.genre.localeCompare(b.genre)
    }
    return 0
  })
  
  return filteredMovies
}

export const selectUniqueGenres = (state) => {
  const movies = selectAllMovies(state)
  const genres = movies.map(movie => movie.genre)
  return [...new Set(genres)].sort()
}

export default moviesSlice.reducer
