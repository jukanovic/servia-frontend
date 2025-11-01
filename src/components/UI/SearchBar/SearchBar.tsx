import React, { useState } from 'react';
import styles from './SearchBar.module.scss';

interface SearchBarProps {
  placeholder?: string;
  setSearchQuery: (next: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ placeholder = 'Search...', setSearchQuery }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSearch = () => {
    setSearchQuery(inputValue);
  };

  return (
    <div className={styles.searchBar}>
      <label htmlFor="search">Search by keyword:</label>
      <div className={styles.inputWrapper}>
        <input
          id="search"
          type="text"
          value={inputValue}
          placeholder={placeholder}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          type="button"
          className={styles.searchButton}
          aria-label="Search"
          onClick={handleSearch}
        >
          <span className={styles.icon}></span>
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
