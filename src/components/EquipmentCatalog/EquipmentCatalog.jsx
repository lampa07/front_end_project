import { CategoryFilter } from '../CategoryFilter/CategoryFilter';
import { SearchBar } from '../SearchBar/SearchBar';
import { SortDropdown } from '../SortDropdown/SortDropdown';
import { EquipmentCard } from '../EquipmentCard/EquipmentCard';
import { Pagination } from '../Pagination/Pagination';
import styles from './EquipmentCatalog.module.css';

export const EquipmentCatalog = ({
  equipment,
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onOpenQuickView,
  currentPage,
  totalPages,
  setCurrentPage,
}) => {
  return (
    <div className={styles.catalogWrapper}>
      <div className={styles.controlsBar}>
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />

        <div className={styles.searchSortGroup}>
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <SortDropdown sortBy={sortBy} setSortBy={setSortBy} />
        </div>
      </div>

      {equipment.length > 0 ? (
        <div className={styles.equipmentGrid}>
          {equipment.map((item) => (
            <EquipmentCard
              key={item.id}
              equipment={item}
              onOpenQuickView={onOpenQuickView}
            />
          ))}
        </div>
      ) : (
        <div className={styles.noResults}>
          <p>No equipment found matching your criteria.</p>
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  );
};