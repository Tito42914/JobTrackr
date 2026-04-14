function SearchBar() {
  return (
    <section>
      {/* Search and filter controls.
          Matches the search/filter bar in Figma:
          search input + status filter dropdown area. */}
      <input type="text" placeholder="Search/filter bar" />
      <button>Search</button>
      <select>
        <option>Status filter</option>
      </select>
    </section>
  );
}

export default SearchBar;