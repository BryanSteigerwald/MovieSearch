// TMDB API helper functions used by the app.
// This module provides functions to interact with The Movie Database (TMDB) API
// for searching movies and fetching detailed movie information.

// TMDB API Configuration - read API key from environment (Vite)
const API_KEY = import.meta.env.VITE_MOVIE_API_KEY || ''
const BASE_URL = 'https://api.themoviedb.org/3'

// Generic helper function to make HTTP requests to TMDB API
// Handles authentication, error checking, and JSON parsing
const makeRequest = async (endpoint) => {
  if (!API_KEY) {
    throw new Error('Missing TMDB API key. Set VITE_MOVIE_API_KEY in your environment.')
  }

  const url = `${BASE_URL}${endpoint}&api_key=${API_KEY}`
  
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json;charset=utf-8'
      }
    })

    if (!response.ok) {
      console.error(`API Error: ${response.status} ${response.statusText}`)
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }

    return response.json()
  } catch (error) {
    console.error('API request error:', error.message)
    throw error
  }
}

// Search for movies by title query
// Returns array of movie objects with basic info (id, title, release_date, etc.)
export const searchMovie = async (query) => {
  if (!query || query.trim().length === 0) {
    throw new Error('Search query cannot be empty')
  }

  const data = await makeRequest(`/search/movie?query=${encodeURIComponent(query.trim())}&language=en-US&page=1`)
  return data.results || []
}

// Get detailed movie information by TMDB movie ID
// Returns complete movie object with all available data (cast, crew, ratings, etc.)
export const getMovieDetails = async (movieId) => {
  if (!movieId) {
    throw new Error('Movie ID is required')
  }

  const data = await makeRequest(`/movie/${movieId}?language=en-US`)
  return data
}

// Get movie genres (for future use)
export const getGenres = async () => {
  const data = await makeRequest('/genre/movie/list?language=en-US')
  return data.genres || []
}