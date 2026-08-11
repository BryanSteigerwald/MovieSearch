import React, { useState, useEffect, useRef, useCallback } from 'react'
import { searchMovie } from '../classes/MovieAPI'

// Form component for entering two movie titles and triggering compare logic.
// Includes autocomplete suggestions and form validation.
function MovieSearchForm({ onCompare }) {
  // State for first movie input value
  const [movie1, setMovie1] = useState('')
  
  // State for second movie input value
  const [movie2, setMovie2] = useState('')
  
  // State for autocomplete suggestions for first movie
  const [suggestions1, setSuggestions1] = useState([])
  
  // State for autocomplete suggestions for second movie
  const [suggestions2, setSuggestions2] = useState([])
  
  // State to control visibility of suggestions dropdown for first movie
  const [showSuggestions1, setShowSuggestions1] = useState(false)
  
  // State to control visibility of suggestions dropdown for second movie
  const [showSuggestions2, setShowSuggestions2] = useState(false)
  
  // State for keyboard navigation in suggestions (first movie)
  const [selectedIndex1, setSelectedIndex1] = useState(-1)
  
  // State for keyboard navigation in suggestions (second movie)
  const [selectedIndex2, setSelectedIndex2] = useState(-1)
  
  // State to prevent multiple simultaneous submissions
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Refs for DOM elements (input fields and suggestion lists)
  const inputRef1 = useRef(null)
  const inputRef2 = useRef(null)
  const suggestionsRef1 = useRef(null)
  const suggestionsRef2 = useRef(null)

  // Debounced search function to avoid excessive API calls while typing
  // Waits 300ms after user stops typing before making API request
  const debouncedSearch = useCallback(
    debounce(async (query, setSuggestions, setShowSuggestions) => {
      if (query.length < 2) {
        setSuggestions([])
        setShowSuggestions(false)
        return
      }

      try {
        const results = await searchMovie(query)
        setSuggestions(results.slice(0, 5)) // Limit to 5 suggestions
        setShowSuggestions(true)
      } catch (error) {
        console.error('Search error:', error)
        setSuggestions([])
        setShowSuggestions(false)
      }
    }, 300),
    []
  )

  // Handle input changes and trigger debounced search
  const handleInputChange = (value, setMovie, setSuggestions, setShowSuggestions, setSelectedIndex) => {
    setMovie(value)
    setSelectedIndex(-1)
    debouncedSearch(value, setSuggestions, setShowSuggestions)
  }

  // Handle when user clicks on a suggestion or presses Enter
  const handleSuggestionSelect = (suggestion, setMovie, setShowSuggestions, setSelectedIndex) => {
    setMovie(suggestion.title)
    setShowSuggestions(false)
    setSelectedIndex(-1)
  }

  // Handle form submission - prevent default and call parent onCompare function
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await onCompare(movie1, movie2)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Effect to handle clicking outside suggestions to close them
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        (inputRef1.current && !inputRef1.current.contains(event.target) && suggestionsRef1.current && !suggestionsRef1.current.contains(event.target)) ||
        (inputRef2.current && !inputRef2.current.contains(event.target) && suggestionsRef2.current && !suggestionsRef2.current.contains(event.target))
      ) {
        setShowSuggestions1(false)
        setShowSuggestions2(false)
        setSelectedIndex1(-1)
        setSelectedIndex2(-1)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Form validation - both inputs must have text and form not currently submitting
  const isFormValid = movie1.trim() && movie2.trim() && !isSubmitting

  return (
    // Main form element with Bootstrap form classes
    <form onSubmit={handleSubmit} className="movie-form">
      {/* Container for movie input fields and submit button */}
      <div className="movie-input-group row g-3 align-items-end">
        {/* First movie input with autocomplete suggestions */}
        <div className="movie-input-wrapper col-md-5 position-relative">
          <label className="form-label">First Movie</label>
          <input
            ref={inputRef1}
            type="text"
            className="form-control"
            placeholder="Enter first movie title..."
            value={movie1}
            onChange={(e) => handleInputChange(e.target.value, setMovie1, setSuggestions1, setShowSuggestions1, setSelectedIndex1)}
            onKeyDown={(e) => handleKeyDown(e, suggestions1, showSuggestions1, selectedIndex1, setSelectedIndex1, setMovie1, setShowSuggestions1)}
            disabled={isSubmitting}
            autoComplete="off"
          />
          {/* Suggestions dropdown for first movie */}
          {showSuggestions1 && suggestions1.length > 0 && (
            <ul className="suggestions-list list-group position-absolute w-100">
              {suggestions1.map((movie, index) => (
                <li
                  key={movie.id}
                  className={`list-group-item ${index === selectedIndex1 ? 'active' : ''}`}
                  onClick={() => handleSuggestionSelect(movie, setMovie1, setShowSuggestions1, setSelectedIndex1)}
                >
                  {movie.title} {movie.release_date && `(${movie.release_date.split('-')[0]})`}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Second movie input with autocomplete suggestions */}
        <div className="movie-input-wrapper col-md-5 position-relative">
          <label className="form-label">Second Movie</label>
          <input
            ref={inputRef2}
            type="text"
            className="form-control"
            placeholder="Enter second movie title..."
            value={movie2}
            onChange={(e) => handleInputChange(e.target.value, setMovie2, setSuggestions2, setShowSuggestions2, setSelectedIndex2)}
            onKeyDown={(e) => handleKeyDown(e, suggestions2, showSuggestions2, selectedIndex2, setSelectedIndex2, setMovie2, setShowSuggestions2)}
            disabled={isSubmitting}
            autoComplete="off"
          />
          {/* Suggestions dropdown for second movie */}
          {showSuggestions2 && suggestions2.length > 0 && (
            <ul className="suggestions-list list-group position-absolute w-100">
              {suggestions2.map((movie, index) => (
                <li
                  key={movie.id}
                  className={`list-group-item ${index === selectedIndex2 ? 'active' : ''}`}
                  onClick={() => handleSuggestionSelect(movie, setMovie2, setShowSuggestions2, setSelectedIndex2)}
                >
                  {movie.title} {movie.release_date && `(${movie.release_date.split('-')[0]})`}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Submit button - disabled when form is invalid or submitting */}
        <div className="col-md-2">
          <button type="submit" disabled={!isFormValid} className="btn btn-primary w-100">
            {isSubmitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Comparing...
              </>
            ) : (
              'Compare Movies'
            )}
          </button>
        </div>
      </div>
    </form>
  )
}

// Utility function to delay function execution (prevents excessive API calls while typing)
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export default MovieSearchForm
