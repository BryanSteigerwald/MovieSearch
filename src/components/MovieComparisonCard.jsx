import React from 'react'

// Card component that displays detailed movie information.
// Shows poster, title, stats, and user rating for movie comparison.
function MovieComparisonCard({ movie, userRating }) {
  if (!movie) return null

  // Format runtime from minutes to hours and minutes for display
  const formatRuntime = (minutes) => {
    if (!minutes) return 'N/A'
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  // Convert genre array to a comma-separated string for display
  const formatGenres = (genres) => {
    if (!genres || genres.length === 0) return 'N/A'
    return genres.map(genre => genre.name).join(', ')
  }

  // Get poster URL from TMDB or use fallback placeholder image
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/200x300?text=No+Poster'

  return (
    // Main movie card container using Bootstrap card
    <div className="movie-card card h-100">
      {/* Movie poster image with error fallback */}
      <img
        src={posterUrl}
        alt={`${movie.title} poster`}
        className="card-img-top movie-poster"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/200x300?text=No+Poster'
        }}
      />
      
      {/* Card body with movie information */}
      <div className="card-body">
        {/* Movie title */}
        <h2 className="card-title h5 mb-3">{movie.title}</h2>
        
        {/* Movie statistics container */}
        <div className="movie-stats">
          {/* TMDB rating */}
          <div className="stat d-flex justify-content-between mb-2">
            <span className="stat-label fw-bold">Rating:</span>
            <span className="stat-value">{movie.vote_average ? `${movie.vote_average}/10` : 'N/A'}</span>
          </div>
          
          {/* Popularity score */}
          <div className="stat d-flex justify-content-between mb-2">
            <span className="stat-label fw-bold">Popularity:</span>
            <span className="stat-value">{movie.popularity ? movie.popularity.toFixed(1) : 'N/A'}</span>
          </div>
          
          {/* Movie runtime */}
          <div className="stat d-flex justify-content-between mb-2">
            <span className="stat-label fw-bold">Runtime:</span>
            <span className="stat-value">{formatRuntime(movie.runtime)}</span>
          </div>
          
          {/* Release year */}
          <div className="stat d-flex justify-content-between mb-2">
            <span className="stat-label fw-bold">Release Year:</span>
            <span className="stat-value">{movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}</span>
          </div>
          
          {/* Movie genres */}
          <div className="stat d-flex justify-content-between mb-2">
            <span className="stat-label fw-bold">Genres:</span>
            <span className="stat-value">{formatGenres(movie.genres)}</span>
          </div>
          
          {/* User rating (only shown if user has rated this movie) */}
          {userRating && (
            <div className="stat d-flex justify-content-between mb-2">
              <span className="stat-label fw-bold">Your Rating:</span>
              <span className="stat-value">{userRating} ⭐</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MovieComparisonCard
