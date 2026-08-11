# CinePick — Movie Comparison App

CinePick is a small React app (Vite) for searching and comparing movies. It provides a search form, comparison cards, and history, and includes tests using Vitest and Testing Library.

## Tech

- React + Vite
- Vitest + Testing Library
- Bootstrap for basic styles

## Prerequisites

- Node.js 16+ and npm

## Setup

Install dependencies:

```
npm install
```

Run the dev server:

```
npm run dev
```

Build for production:

```
npm run build
```

Preview the production build:

```
npm run preview
```

Run tests:

```
npm run test
```

Run Vitest interactive UI:

```
npm run test:ui
```

Lint the project:

```
npm run lint
```

## Project structure

- `index.html` — app entry
- `src/main.jsx` — app bootstrap
- `src/App.jsx` — top-level app
- `src/index.css` — global styles
- `src/classes/MovieAPI.js` — API helper
- `src/components/MovieSearchForm.jsx` — search form component
- `src/components/MovieComparisonCard.jsx` — comparison card component
- `src/components/Navbar.jsx` — navigation
- `src/pages/Home.jsx`, `src/pages/Compare.jsx`, `src/pages/History.jsx` — page views
- `tests/` — test suite (Vitest + Testing Library)

## Notes

- Uses `vite` dev server and build pipeline.
- Tests run with `vitest` and the Testing Library.

## Contributing

Open a PR with changes. Run tests and lint before submitting.

---

Created automatically.
# CinePick - Movie Comparison Tool

A React application that helps users compare movies side-by-side using real data from The Movie Database (TMDB) API.

## Prototype Status

This is a working prototype that demonstrates the core workflow:
- A user-facing form with movie title inputs
- Live integration with the TMDB API for movie search
- Validation for required user input and duplicate titles
- Unit tests covering form validation and API behavior
- Persisted comparison history via `localStorage`

## Features Implemented

### Form with User Input
- Two input fields for movie titles
- Real-time validation
- Submit button with loading states

### API Integration
- Integration with TMDB API using provided access token
- Search functionality for movie titles
- Fetch detailed movie information (rating, popularity, runtime, genres, release year)

### Input Validation
- Prevents empty movie title submissions
- Prevents duplicate movie comparisons
- Trims whitespace from inputs
- Graceful error handling for API failures

### Unit Tests
- Form validation tests (empty inputs, duplicate movies)
- API function tests (search, details fetching)
- Component rendering tests
- Error handling tests

## Project Structure

```
src/
├── App.jsx                    # Main application component
├── main.jsx                   # React entry point
├── index.css                  # Application styles
├── components/
│   ├── MovieSearchForm.jsx    # Form component for movie input
│   ├── MovieComparisonCard.jsx # Card component for displaying movie details
│   └── MovieSearchForm.test.jsx # Unit tests for form component
├── classes/
│   ├── MovieAPI.js            # TMDB API integration
│   └── MovieAPI.test.js       # Unit tests for API functions
└── test/
    └── setup.js               # Test configuration
```

## Key Components

### MovieSearchForm Component
- Handles user input for two movie titles
- Validates inputs before submission
- Shows loading state during API calls
- Prevents submission with invalid data

### MovieAPI Class
- `searchMovie(query)` - Searches for movies by title
- `getMovieDetails(movieId)` - Gets detailed movie information
- `getGenres()` - Gets available movie genres
- Proper error handling for API failures

### MovieComparisonCard Component
- Displays movie poster, title, and key stats
- Shows rating, popularity, runtime, release year, and genres
- Handles missing data gracefully
- Responsive design for mobile and desktop

## Validation Logic

The application implements comprehensive input validation:

1. **Empty Input Prevention**: Both movie title fields must be filled
2. **Duplicate Movie Prevention**: Users cannot compare the same movie twice
3. **API Error Handling**: Graceful handling of network failures and invalid movie searches
4. **Loading States**: UI feedback during API calls

## API Integration

Uses TMDB API v3 with the provided access token:
- Base URL: `https://api.themoviedb.org/3`
- Authentication: Bearer token authentication
- Endpoints used:
  - `/search/movie` - Search movies by title
  - `/movie/{id}` - Get movie details

## Testing

Unit tests cover:
- Form validation edge cases
- API function behavior
- Component rendering
- Error handling scenarios

## Recommendation Algorithm

Basic recommendation logic:
- Calculates score as: `rating × popularity`
- Recommends the movie with higher score
- Handles tie situations

## Responsive Design

- Mobile-first approach
- Grid layout for side-by-side comparison
- Flexible input form layout
- Optimized for both desktop and mobile viewing

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Vitest** - Testing framework
- **React Testing Library** - Component testing utilities
- **TMDB API** - Movie data source

## Setup Instructions

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Run tests: `npm test`

## MVP Features Completed

Search and select 2 movies using input
Form validation (empty inputs, duplicates)
TMDB API integration
Side-by-side movie comparison display
Key stats display (rating, popularity, genre, runtime, release year)
Basic recommendation system
Responsive design
Unit tests for validation and API functions
Error handling for API failures
End-to-end user flow