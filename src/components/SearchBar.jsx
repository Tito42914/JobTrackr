function SearchBar() {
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
          />
        </label>
          <select id="status-filter" name="status-filter">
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