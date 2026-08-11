import React from 'react'

// Home page component - displays welcome message and app features
// This is the landing page shown when users first visit the app
function Home() {
  return (
    // Main section container
    <section className="text-center">
      {/* Page title */}
      <h2 className="display-4 mb-4">Welcome to CinePick</h2>
      
      {/* App description */}
      <p className="lead mb-4">
        Quickly compare two movies side by side so you and your friends can decide what to watch without endless scrolling.
      </p>
      
      {/* Feature list */}
      <div className="row justify-content-center">
        <div className="col-md-8">
          <ul className="list-group list-group-flush">
            <li className="list-group-item bg-transparent border-0">
              <i className="bi bi-search me-2 text-primary"></i>Search two movie titles
            </li>
            <li className="list-group-item bg-transparent border-0">
              <i className="bi bi-bar-chart me-2 text-primary"></i>Compare rating, popularity, runtime, and genres
            </li>
            <li className="list-group-item bg-transparent border-0">
              <i className="bi bi-clock-history me-2 text-primary"></i>Save comparison history automatically
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Home
