import React, { useState, useEffect } from 'react';
import { Search, X, Frown, ChevronLeft, ChevronRight } from 'lucide-react';
import DestinationCard from './DestinationCard';

const API_URL = 'https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/19e5009c-c751-4324-a3fe-3a29d46587f2_destinationData.json';
const ITEMS_PER_PAGE = 3;

export default function Destinations({ onBookSelect, setDestinationsList }) {
  const [destinations, setDestinations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch destinations from S3 API
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Failed to fetch destination data.');
        }
        const data = await response.json();
        setDestinations(data);
        // Expose destinations up to App.jsx for booking dropdown pre-population
        if (setDestinationsList) {
          setDestinationsList(data);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDestinations();
  }, [setDestinationsList]);

  // Handle Search Input Change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  // Clear Search Input
  const handleClearSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
  };

  // Filter destinations based on search query (case-insensitive match on name or location)
  const filteredDestinations = destinations.filter((dest) => {
    const query = searchQuery.toLowerCase().trim();
    return (
      dest.name.toLowerCase().includes(query) ||
      dest.location.toLowerCase().includes(query)
    );
  });

  // Calculate Pagination variables
  const totalItems = filteredDestinations.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedDestinations = filteredDestinations.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // Pagination Handlers
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <section className="section destinations-section" id="destinations-section">
      <div className="container">
        <h2 className="section-title">Explore Featured Destinations</h2>
        <p className="section-subtitle">
          Find your dream learning destination from our curated list of world-renowned campuses.
        </p>

        {/* Search Bar */}
        <div className="search-bar-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            className="search-input"
            placeholder="Search destination by name or location..."
            value={searchQuery}
            onChange={handleSearchChange}
            id="destination-search-input"
          />
          {searchQuery && (
            <button
              className="search-clear-btn"
              onClick={handleClearSearch}
              aria-label="Clear Search"
              id="search-clear-btn"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Content Loading & Error States */}
        {isLoading ? (
          <div className="loading-spinner" id="destinations-loader" aria-label="Loading destinations"></div>
        ) : error ? (
          <div className="no-results" id="destinations-error">
            <Frown className="no-results-icon" size={48} />
            <p className="no-results-text">Error loading data: {error}</p>
          </div>
        ) : (
          <>
            {/* Grid display */}
            <div className="destinations-grid" id="destinations-grid-container">
              {paginatedDestinations.length > 0 ? (
                paginatedDestinations.map((dest) => (
                  <DestinationCard
                    key={dest.id}
                    destination={dest}
                    onBookSelect={onBookSelect}
                  />
                ))
              ) : (
                <div className="no-results" id="no-destination-found">
                  <Frown className="no-results-icon" size={48} />
                  <p className="no-results-text" id="no-such-destination-text">
                    No such destination
                  </p>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                    We couldn't find anything matching "{searchQuery}". Try looking for "Harvard", "Oxford" or "Cambridge".
                  </p>
                </div>
              )}
            </div>

            {/* Pagination controls (Only show if results exist and total pages > 1) */}
            {totalPages > 1 && (
              <div className="pagination-controls" id="destinations-pagination">
                <button
                  className="page-btn"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  aria-label="Previous Page"
                >
                  <ChevronLeft size={20} />
                </button>
                <span className="page-indicator">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  className="page-btn"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  aria-label="Next Page"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
