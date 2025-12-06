import React from 'react';

function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search courses by name or category..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <select 
        onChange={(e) => setSearchTerm(e.target.value)}
        className="category-filter"
      >
        <option value="">All Categories</option>
        <option value="Frontend">Frontend</option>
        <option value="Programming">Programming</option>
        <option value="Design">Design</option>
        <option value="Fullstack">Fullstack</option>
        <option value="Mobile">Mobile</option>
      </select>
    </div>
  );
}

export default SearchBar;