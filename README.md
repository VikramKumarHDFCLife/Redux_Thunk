# Movie Explorer 🎬

A modern Movie Explorer app built with React, Redux Toolkit, and JSON Server. Browse, add, update, and delete movies with a beautiful, responsive interface.

## Features

- ✨ **Full CRUD Operations**: Add, read, update, and delete movies
- 🔍 **Advanced Filtering**: Filter by genre and search by title
- 📊 **Smart Sorting**: Sort movies by title, rating, or genre
- 🎨 **Modern UI**: Beautiful glassmorphism design with smooth animations
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🚀 **Redux Toolkit**: Efficient state management with createAsyncThunk
- 📡 **JSON Server**: Full REST API simulation
- 🎯 **React Router**: Seamless navigation between pages
- 🔔 **Toast Notifications**: User-friendly success and error messages
- ⚡ **Loading States**: Smooth loading indicators for better UX

## Tech Stack

- **Frontend**: React 18, Redux Toolkit, React Router
- **Backend**: JSON Server (REST API simulation)
- **Styling**: Modern CSS with glassmorphism effects
- **Build Tool**: Vite
- **State Management**: Redux Toolkit with createAsyncThunk
- **Notifications**: React Toastify

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Redux_Thunk
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the JSON Server** (in one terminal)
   ```bash
   npm run server
   ```
   This will start the JSON Server on `http://localhost:4000`

4. **Start the React app** (in another terminal)
   ```bash
   npm run dev
   ```
   This will start the React app on `http://localhost:3000`

5. **Open your browser** and navigate to `http://localhost:3000`

## API Endpoints

The JSON Server provides the following endpoints:

- `GET /movies` - Fetch all movies
- `POST /movies` - Add a new movie
- `PUT /movies/:id` - Update a movie
- `DELETE /movies/:id` - Delete a movie

## Project Structure

```
Redux_Thunk/
├── src/
│   ├── components/
│   │   ├── MovieList.jsx      # Main movies display component
│   │   ├── MovieCard.jsx      # Individual movie card
│   │   ├── MovieForm.jsx      # Add/Edit movie form
│   │   └── LoadingSpinner.jsx # Loading component
│   ├── store/
│   │   ├── store.js           # Redux store configuration
│   │   └── moviesSlice.js     # Movies slice with async thunks
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # App entry point
│   ├── index.css              # Global styles
│   └── App.css                # App-specific styles
├── db.json                    # JSON Server database
├── package.json               # Project dependencies
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## Redux Store Structure

```javascript
{
  movies: {
    movies: [],          // Array of movie objects
    loading: false,      // Loading state for async operations
    error: null,         // Error message if any operation fails
    filters: {
      genre: '',         // Genre filter
      search: '',        // Search filter
      sortBy: 'title'    // Sort preference
    }
  }
}
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON Server
- `npm run lint` - Run ESLint

## Features in Detail

### Movie Management
- **Add Movies**: Complete form with validation for title, genre, and rating
- **Edit Movies**: Update existing movie details
- **Delete Movies**: Remove movies with confirmation dialog
- **View Movies**: Display all movies in an attractive card layout

### Filtering & Sorting
- **Genre Filter**: Filter movies by specific genres
- **Search**: Search movies by title (case-insensitive)
- **Sort Options**: Sort by title (A-Z), rating (high to low), or genre (A-Z)

### User Experience
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Toast Notifications**: Success and error notifications
- **Responsive Design**: Works on all device sizes
- **Form Validation**: Client-side validation with helpful error messages

## Database Schema

Each movie object has the following structure:

```javascript
{
  "id": 1,
  "title": "Movie Title",
  "genre": "Genre Name",
  "rating": 8.5
}
```

## Customization

### Adding New Genres
Edit the `genres` array in `src/components/MovieForm.jsx`:

```javascript
const genres = [
  'Action', 'Adventure', 'Animation', // ... add your genres here
]
```

### Styling
The app uses modern CSS with custom properties. Main styles are in:
- `src/index.css` - Global styles and component styles
- `src/App.css` - App-specific styles

### API Configuration
Change the API URL in `src/store/moviesSlice.js`:

```javascript
const API_URL = 'http://localhost:4000/movies' // Change this URL
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built with [React](https://reactjs.org/)
- State management with [Redux Toolkit](https://redux-toolkit.js.org/)
- Mock API with [JSON Server](https://github.com/typicode/json-server)
- Bundled with [Vite](https://vitejs.dev/)
- Icons from various emoji sets
- Design inspired by modern glassmorphism trends

---

**Happy Movie Exploring! 🍿**
