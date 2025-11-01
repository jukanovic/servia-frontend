import React, { useEffect, useState } from 'react';
import SearchBar from '../UI/SearchBar/SearchBar';
import Button from '../UI/Button/Button';
import useLabels from '../../hooks/useLabels';
import useResults from '../../hooks/useResults.ts';
import styles from './ProductSearch.module.scss';

const ProductSearch: React.FC = () => {
  const [activeTypes, setActiveTypes] = useState<string[]>([]);
  const [activeColors, setActiveColors] = useState<string[]>([]);
  const [activeSizes, setActiveSizes] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { labels } = useLabels();
  const { results, fetchResults } = useResults();

  useEffect(() => {
    const params: Record<string, string | string[]> = {};
    if (activeColors.length > 0) params.color = activeColors;
    if (activeTypes.length > 0) params.type = activeTypes;
    if (activeSizes.length > 0) params.size = activeSizes;
    if (searchQuery) params.search = searchQuery;

    if (Object.keys(params).length > 0) void fetchResults(params);
    else void fetchResults();
  }, [activeColors, activeTypes, activeSizes, searchQuery, fetchResults]);

  function toggleColor(value: string) {
    setActiveColors((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  function toggleType(value: string) {
    setActiveTypes((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  function toggleSize(value: string) {
    setActiveSizes((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  return (
    <div className={styles.container}>
      <header>
        <h1 className={styles.title}>Product Search</h1>
      </header>

      <SearchBar setSearchQuery={setSearchQuery} />

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <h2>Type</h2>
          <div className={styles.buttons}>
            {labels?.type &&
              Object.entries(labels.type).map(([value, label]) => (
                <Button
                  key={value}
                  label={label}
                  active={activeTypes.includes(value)}
                  onClick={() => toggleType(value)}
                />
              ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h2>Color</h2>
          <div className={styles.buttons}>
            {labels?.color &&
              Object.entries(labels.color).map(([value, label]) => (
                <Button
                  key={value}
                  label={String(label)}
                  active={activeColors.includes(value)}
                  onClick={() => toggleColor(value)}
                />
              ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h2>Size</h2>
          <div className={styles.buttons}>
            {labels?.size &&
              Object.entries(labels.size).map(([value, label]) => (
                <Button
                  key={value}
                  label={label}
                  active={activeSizes.includes(value)}
                  onClick={() => toggleSize(value)}
                />
              ))}
          </div>
        </div>
      </div>

      <div className={styles.resultsInfo}>Showing {results?.length} results</div>

      <div className={styles.results}>
        {results?.map((item, index) => (
          <div key={index} className={styles.product}>
            <div className={styles.imagePlaceholder}>150 × 150</div>
            <div className={styles.details}>
              <h3>
                <a href={item.url}>{item.title}</a>
              </h3>
              <p>{item.description}</p>
              <span className={styles.price}>${item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSearch;
