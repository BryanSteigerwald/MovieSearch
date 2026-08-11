import React from 'react'
import Papa from 'papaparse'
import { saveAs } from 'file-saver'

// History page displays previously saved movie comparisons.
function History({ history, ratings, onImportData }) {
  const exportData = () => {
    const data = history.map(entry => ({
      Date: entry.date,
      Movie1: entry.movie1,
      Movie1Rating: ratings[entry.id.split('-')[0]] || 'Not rated',
      Movie2: entry.movie2,
      Movie2Rating: ratings[entry.id.split('-')[1]] || 'Not rated',
      Recommendation: entry.recommendation
    }))
    const csv = Papa.unparse(data)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    saveAs(blob, 'cinepick_history.csv')
  }

  // Import history and ratings data from CSV file
  const importData = (event) => {
    const file = event.target.files[0]
    if (file) {
      // Parse CSV file using PapaParse
      Papa.parse(file, {
        header: true, // First row contains column headers
        complete: (results) => {
          // Transform CSV data back to history format
          const importedHistory = results.data.map(row => ({
            id: `${Date.now()}-${Math.random()}`, // Generate new ID
            date: row.Date,
            movie1: row.Movie1,
            movie2: row.Movie2,
            recommendation: row.Recommendation
          })).filter(entry => entry.movie1 && entry.movie2) // Filter out empty rows

          // Extract ratings from CSV data
          const importedRatings = {}
          results.data.forEach(row => {
            if (row.Movie1Rating && row.Movie1Rating !== 'Not rated') {
              importedRatings[row.Movie1] = parseInt(row.Movie1Rating)
            }
            if (row.Movie2Rating && row.Movie2Rating !== 'Not rated') {
              importedRatings[row.Movie2] = parseInt(row.Movie2Rating)
            }
          })

          // Update app state with imported data
          onImportData(importedHistory, importedRatings)
        }
      })
    }
  }

  return (
    // Main section container
    <section>
      {/* Page title */}
      <h2>Comparison History</h2>
      
      {/* Export/Import buttons container */}
      <div className="mb-4 d-flex gap-2 flex-wrap">
        {/* Export button - downloads history as CSV */}
        <button onClick={exportData} className="btn btn-success">
          <i className="bi bi-download me-2"></i>Export to CSV
        </button>
        
        {/* Import button - hidden file input with styled label */}
        <label className="btn btn-primary mb-0">
          <i className="bi bi-upload me-2"></i>Import from CSV
          <input type="file" accept=".csv" onChange={importData} className="d-none" />
        </label>
      </div>
      
      {/* Conditional rendering based on history length */}
      {history.length === 0 ? (
        // Empty state message
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          No comparisons saved yet. Run a movie comparison to populate history.
        </div>
      ) : (
        // History list container
        <div className="history-list">
          {/* Map through history entries */}
          {history.map((entry) => (
            <div key={entry.id} className="history-card card mb-3">
              <div className="card-body">
                <div className="history-date text-muted small mb-2">
                  <i className="bi bi-calendar me-1"></i>{entry.date}
                </div>
                <div className="history-titles mb-2">
                  <strong className="text-primary">{entry.movie1}</strong>
                  <span className="text-muted mx-2">vs</span>
                  <strong className="text-primary">{entry.movie2}</strong>
                  <br />
                  <small className="text-muted">
                    Your ratings: {ratings[entry.id.split('-')[0]] || 'Not rated'} / {ratings[entry.id.split('-')[1]] || 'Not rated'}
                  </small>
                </div>
                <div className="history-recommendation">
                  <i className="bi bi-star-fill text-warning me-1"></i>
                  {entry.recommendation}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default History
