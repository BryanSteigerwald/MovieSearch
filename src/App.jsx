import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Compare from './pages/Compare'
import History from './pages/History'
import { searchMovie, getMovieDetails } from './classes/MovieAPI'
import './index.css'

// Main application component that manages page state, comparisons, and local history.
function App() {
  // State for current page navigation (home, compare, history)
  const [activePage, setActivePage] = useState('home')
  
  // State for movies currently being compared (array of 2 movie objects)
  const [movies, setMovies] = useState([])
  
  // State for the recommendation text displayed after comparison
  const [recommendation, setRecommendation] = useState('')
  
  // State for comparison history (array of past comparison objects)
  const [history, setHistory] = useState([])
  
  // State for user ratings (object with movie IDs as keys, ratings as values)
  const [ratings, setRatings] = useState({})
  
  // State for error messages displayed to user
  const [error, setError] = useState('')
  
  // State for loading indicator during API calls
  const [loading, setLoading] = useState(false)

  // Load saved data from localStorage when app starts
  useEffect(() => {
    const savedHistory = localStorage.getItem('cinepickHistory')
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch {
        localStorage.removeItem('cinepickHistory')
      }
    }
    const savedRatings = localStorage.getItem('cinepickRatings')
    if (savedRatings) {
      try {
        setRatings(JSON.parse(savedRatings))
      } catch {
        localStorage.removeItem('cinepickRatings')
      }
    }
  }, [])

  // Automatically save history to localStorage whenever history state changes
  useEffect(() => {
    localStorage.setItem('cinepickHistory', JSON.stringify(history))
  }, [history])

  // Automatically save ratings to localStorage whenever ratings state changes
  useEffect(() => {
    localStorage.setItem('cinepickRatings', JSON.stringify(ratings))
  }, [ratings])

// Function to rate a movie (1-5 stars) and update ratings state
  const rateMovie = (movieId, rating) => {
    setRatings(prev => ({ ...prev, [movieId]: rating }))
  }

  // Function to import history and ratings data from CSV
  const importData = (importedHistory, importedRatings) => {
    setHistory(prev => [...prev, ...importedHistory])
    setRatings(prev => ({ ...prev, ...importedRatings }))
  }

// Algorithm to determine movie recommendation based on rating and popularity scores
  const createRecommendation = (movie1, movie2) => {
    const movie1Score = movie1.vote_average * movie1.popularity
    const movie2Score = movie2.vote_average * movie2.popularity

    if (movie1Score > movie2Score) {
      return `${movie1.title} is recommended! It has a higher combined score based on rating and popularity.`
    }

    if (movie2Score > movie1Score) {
      return `${movie2.title} is recommended! It has a higher combined score based on rating and popularity.`
    }

    return 'Both movies are equally good! Choose based on your personal preference.'
  }

  // Main function to handle movie comparison workflow
  // Validates input, calls TMDB API, updates state, saves to history
  const handleCompare = async (movie1Title, movie2Title) => {
    if (!movie1Title.trim() || !movie2Title.trim()) {
      setError('Please enter both movie titles')
      return
    }

    if (movie1Title.toLowerCase().trim() === movie2Title.toLowerCase().trim()) {
      setError('Please enter two different movies')
      return
    }

    setLoading(true)
    setError('')
    setMovies([])
    setRecommendation('')

    try {
      const movie1Results = await searchMovie(movie1Title)
      const movie2Results = await searchMovie(movie2Title)

      if (movie1Results.length === 0) {
        throw new Error(`Movie "${movie1Title}" not found`)
      }
      if (movie2Results.length === 0) {
        throw new Error(`Movie "${movie2Title}" not found`)
      }

      const movie1Details = await getMovieDetails(movie1Results[0].id)
      const movie2Details = await getMovieDetails(movie2Results[0].id)

      setMovies([movie1Details, movie2Details])
      const recommendationText = createRecommendation(movie1Details, movie2Details)
      setRecommendation(recommendationText)

      setHistory((previousHistory) => [
        {
          id: `${movie1Details.id}-${movie2Details.id}-${Date.now()}`,
          date: new Date().toLocaleString(),
          movie1: movie1Details.title,
          movie2: movie2Details.title,
          recommendation: recommendationText,
        },
        ...previousHistory,
      ])

      if (activePage !== 'compare') {
        setActivePage('compare')
      }
    } catch (fetchError) {
      setError(fetchError.message || 'An error occurred while fetching movie data')
    } finally {
      setLoading(false)
    }
  }

  // Function to handle page navigation and clear errors
  const handleNavigate = (page) => {
    setError('')
    setActivePage(page)
  }

  return (
    // Main app container with Bootstrap container and gradient background
    <div className="app container-fluid">
      {/* Navigation bar component */}
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      {/* Main content area that changes based on active page */}
      <main className="page-content">
        {/* Conditional rendering for different pages */}
        {activePage === 'home' && <Home />}
        {activePage === 'compare' && (
          <Compare
            onCompare={handleCompare}
            movies={movies}
            loading={loading}
            error={error}
            recommendation={recommendation}
            ratings={ratings}
            onRateMovie={rateMovie}
          />
        )}
        {activePage === 'history' && <History history={history} ratings={ratings} onImportData={importData} />}
      </main>
    </div>
  )
}

export default App