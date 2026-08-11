import React from 'react'

// Navigation bar component - displays app title and page navigation buttons
// Handles switching between Home, Compare, and History pages
function Navbar({ activePage, onNavigate }) {
  // Navigation menu items configuration
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'compare', label: 'Compare' },
    { id: 'history', label: 'History' },
  ]

  return (
    // Navigation container with Bootstrap flexbox layout
    <nav className="d-flex justify-content-between align-items-center p-3 mb-4 bg-light border-bottom">
      {/* App title/logo */}
      <h1 className="h4 mb-0">CinePick</h1>
      
      {/* Navigation buttons container */}
      <div className="d-flex gap-2">
        {/* Map through navigation items to create buttons */}
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`btn ${activePage === item.id ? 'btn-primary' : 'btn-outline-primary'}`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default Navbar
