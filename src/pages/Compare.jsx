import React from 'react'
import MovieSearchForm from '../components/MovieSearchForm'
import MovieComparisonCard from '../components/MovieComparisonCard'

// Compare page layout shows the search form, status, and comparison result.
// This is the main page where users enter movies and see the comparison.
function Compare({ onCompare, movies, loading, error, recommendation, ratings, onRateMovie }) {
  return (
    // Main section container
    <section>
      {/* Page title */}
      <h2 className="mb-4">Compare Movies</h2>
      
      {/* Movie search form component */}
      <MovieSearchForm onCompare={onCompare} />

      {/* Loading indicator shown during API calls */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading movie data...</span>
          </div>
          <p className="mt-2">Loading movie data...</p>
        </div>
      )}
      
      {/* Error message display */}
      {error && (
        <div className="alert alert-danger my-3" role="alert">
          {error}
        </div>
      )}

      {/* Movie comparison display - only shown when we have 2 movies */}
      {movies.length === 2 && (
        <>
          {/* Side-by-side movie cards */}
          <div className="movie-comparison row g-4 my-4">
            <div className="col-md-6">
              <MovieComparisonCard movie={movies[0]} userRating={ratings[movies[0]?.id]} />
            </div>
            <div className="col-md-6">
              <MovieComparisonCard movie={movies[1]} userRating={ratings[movies[1]?.id]} />
            </div>
          </div>
          
          {/* Recommendation text based on algorithm */}
          <div className="recommendation card p-3 mb-4">
            <h3 className="card-title h5">Our Recommendation</h3>
            <p className="card-text mb-0">{recommendation}</p>
          </div>
          
          {/* User rating section - allows rating both movies */}
          <div className="rating-section card p-3">
            <h3 className="card-title h5 mb-3">Rate These Movies</h3>
            <div className="rating-forms row g-3">
              {/* Rating form for each movie */}
              {movies.map(movie => (
                <div key={movie.id} className="rating-form col-md-6">
                  <label className="form-label fw-bold">{movie.title}</label>
                  <select
                    className="form-select"
                    value={ratings[movie.id] || ''}
                    onChange={(e) => onRateMovie(movie.id, parseInt(e.target.value))}
                  >
                    <option value="">Rate (1-5)</option>
                    <option value="1">1 Star ⭐</option>
                    <option value="2">2 Stars ⭐⭐</option>
                    <option value="3">3 Stars ⭐⭐⭐</option>
                    <option value="4">4 Stars ⭐⭐⭐⭐</option>
                    <option value="5">5 Stars ⭐⭐⭐⭐⭐</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  )
}

export default Compare
