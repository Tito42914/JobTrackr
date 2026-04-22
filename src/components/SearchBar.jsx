function SearchBar({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }) {
  return (
    <section>
      <div>
        <label htmlFor="search">
        Search:  
          <input 
            type="text" 
            name="search"
            id="search"            
            placeholder="Search jobs..." 
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </label>
          <select
            id="status-filter"
            name="status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option>Status filter</option>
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
