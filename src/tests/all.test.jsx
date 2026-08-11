// Comprehensive test suite for CinePick movie comparison app
// Tests API functions, components, and user interactions
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { searchMovie, getMovieDetails } from '../classes/MovieAPI'
import MovieSearchForm from '../components/MovieSearchForm'
import History from '../pages/History'
import MovieComparisonCard from '../components/MovieComparisonCard'

// Mock global fetch for API tests
global.fetch = vi.fn()

// Mock file-saver library for export tests
vi.mock('file-saver', () => ({
  saveAs: vi.fn()
}))

// Duplicate fetch mock (cleanup needed)
global.fetch = vi.fn()

// Test suite for MovieAPI functions
describe('MovieAPI', () => {
  // Clear mocks before each test
  beforeEach(() => {
    vi.clearAllMocks()
  })

  // Test error handling for empty search queries
  it('throws error for empty query', async () => {
    await expect(searchMovie('')).rejects.toThrow('Search query cannot be empty')
  })

  // Test successful movie search
  it('handles valid search', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ results: [{ id: 1, title: 'Inception' }] })
    })
    const results = await searchMovie('Inception')
    expect(results).toHaveLength(1)
  })

  // Test error handling for missing movie ID
  it('getMovieDetails requires ID', async () => {
    await expect(getMovieDetails()).rejects.toThrow('Movie ID is required')
  })
})

// Test suite for MovieSearchForm component
describe('MovieSearchForm', () => {
  // Test basic rendering
  it('renders inputs and button', () => {
    render(<MovieSearchForm onCompare={() => {}} />)
    expect(screen.getByPlaceholderText('Enter first movie title...')).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  // Test form validation - submit disabled when first input empty
  it('disables submit when the first movie title is empty', () => {
    render(<MovieSearchForm onCompare={vi.fn()} />)
    const movie2Input = screen.getByPlaceholderText('Enter second movie title...')
    fireEvent.change(movie2Input, { target: { value: 'A' } })

    const submitButton = screen.getByRole('button')
    expect(submitButton).toBeDisabled()
  })

  it('disables submit when the second movie title is empty', () => {
    render(<MovieSearchForm onCompare={vi.fn()} />)
    const movie1Input = screen.getByPlaceholderText('Enter first movie title...')
    fireEvent.change(movie1Input, { target: { value: 'B' } })

    const submitButton = screen.getByRole('button')
    expect(submitButton).toBeDisabled()
  })

  it('disables submit when movie titles are whitespace only', () => {
    render(<MovieSearchForm onCompare={vi.fn()} />)
    const movie1Input = screen.getByPlaceholderText('Enter first movie title...')
    const movie2Input = screen.getByPlaceholderText('Enter second movie title...')

    fireEvent.change(movie1Input, { target: { value: '   ' } })
    fireEvent.change(movie2Input, { target: { value: '   ' } })

    const submitButton = screen.getByRole('button')
    expect(submitButton).toBeDisabled()
  })

  it('enables submit when both movie titles are valid', async () => {
    const onCompareMock = vi.fn().mockResolvedValueOnce()
    render(<MovieSearchForm onCompare={onCompareMock} />)
    const movie1Input = screen.getByPlaceholderText('Enter first movie title...')
    const movie2Input = screen.getByPlaceholderText('Enter second movie title...')
    const submitButton = screen.getByRole('button')

    fireEvent.change(movie1Input, { target: { value: 'A' } })
    fireEvent.change(movie2Input, { target: { value: 'B' } })

    await waitFor(() => expect(submitButton).not.toBeDisabled())
    fireEvent.click(submitButton)

    await waitFor(() => expect(onCompareMock).toHaveBeenCalledWith('A', 'B'))
  })
})

// Test suite for History page component
describe('History page', () => {
  // Test rendering of history entries with ratings
  it('renders saved comparison history entries', () => {
    const historyData = [
      {
        id: '1-2-123456789',
        date: '2026-04-17 12:00:00',
        movie1: 'Inception',
        movie2: 'Avatar',
        recommendation: 'Inception is recommended!'
      }
    ]
    const ratingsData = { '1': 5, '2': 4 }

    render(<History history={historyData} ratings={ratingsData} onImportData={vi.fn()} />)

    expect(screen.getByText('Comparison History')).toBeInTheDocument()
    expect(screen.getByText('Inception')).toBeInTheDocument()
    expect(screen.getByText('Avatar')).toBeInTheDocument()
    expect(screen.getByText('Inception is recommended!')).toBeInTheDocument()
  })
})

// Test suite for MovieComparisonCard component
describe('MovieComparisonCard', () => {
  // Test display of user rating when provided
  it('displays user rating when provided', () => {
    const movie = {
      id: 1,
      title: 'Inception',
      vote_average: 8.8,
      popularity: 100,
      runtime: 148,
      release_date: '2010-07-16',
      genres: [{ name: 'Action' }],
      poster_path: '/poster.jpg'
    }

    render(<MovieComparisonCard movie={movie} userRating={5} />)

    expect(screen.getByText('Your Rating:')).toBeInTheDocument()
    expect(screen.getByText((content, element) => {
      return element?.textContent === '5 ⭐'
    })).toBeInTheDocument()
  })

  // Test that rating section is hidden when no user rating
  it('does not display rating when not provided', () => {
    const movie = {
      id: 1,
      title: 'Inception',
      vote_average: 8.8,
      popularity: 100,
      runtime: 148,
      release_date: '2010-07-16',
      genres: [{ name: 'Action' }],
      poster_path: '/poster.jpg'
    }

    render(<MovieComparisonCard movie={movie} />)

    expect(screen.queryByText(/Your Rating/)).not.toBeInTheDocument()
  })
})
