import React, { useState } from 'react';

interface SearchProps {
  onSearch: (query: string, type: 'city' | 'region') => void;
}

const SearchComponent: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<'city' | 'region'>('city');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim(), searchType);
    }
  };

  return (
    <div className="search-container" style={{ margin: '20px 0' }}>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ marginRight: '15px' }}>
            <input
              type="radio"
              value="city"
              checked={searchType === 'city'}
              onChange={() => setSearchType('city')}
            />
            Search by City
          </label>
          <label>
            <input
              type="radio"
              value="region"
              checked={searchType === 'region'}
              onChange={() => setSearchType('region')}
            />
            Search by Region
          </label>
        </div>

        <input
          type="text"
          placeholder={searchType === 'city' ? "Enter city name (e.g. London)" : "Enter region (e.g. Europe)"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: '10px', width: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
        />

        <button
          type="submit"
          style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchComponent;