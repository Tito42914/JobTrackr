function SearchBar({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }) {
  return (
    <section className="search-section">
      {/* Search and filter controls */}
      <div className="search-controls">
        <label className="search-label" htmlFor="search">
        Search:  
          <input 
            className="search-input"
            type="text" 
            name="search"
            id="search"            
            placeholder="Search jobs..." 
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </label>
          <select
            className="status-select"
            id="status-filter"
            name="status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option>All statuses</option>
              <option>Applied</option>
              <option>Interviewing</option>
              <option>Offer</option>
              <option>Rejected</option>
          </select>
      </div>      
    </section>
  );
}

export default SearchBar;
