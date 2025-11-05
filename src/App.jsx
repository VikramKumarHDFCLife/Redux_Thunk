import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MovieList from './components/MovieList'
import MovieForm from './components/MovieForm'
import './App.css'

function App() {
  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>🎬 Movie Explorer</h1>
          <p>Discover, Add, and Manage Your Favorite Movies</p>
        </header>
        
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/add" element={<MovieForm />} />
          <Route path="/edit/:id" element={<MovieForm />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
