import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { RatingStars } from '../RatingStars/RatingStars';
import { Button } from '../Button/Button';
import { useCart } from '../../context/useContexts';
import { formatTenge } from '../../utils/formatTenge';
import styles from './EquipmentCard.module.css';

export const EquipmentCard = memo(({ equipment, onOpenQuickView }) => {
  const [days, setDays] = useState(1);
  const { favorites, toggleFavorite, cartItems } = useCart();
  const isFav = favorites.includes(equipment.id);
  const bookedQuantity = cartItems.reduce(
    (total, item) => total + (item.id === equipment.id ? item.quantity : 0),
    0
  );
  const specs = Object.entries(equipment.specs || {}).slice(0, 3);
  const dailyPrice = Number(equipment.pricePerDay) || 0;

  const incrementDays = (event) => {
    event.stopPropagation();
    setDays((previous) => previous + 1);
  };

  const decrementDays = (event) => {
    event.stopPropagation();
    setDays((previous) => (previous > 1 ? previous - 1 : 1));
  };

  return (
    <article className={styles.equipmentCard}>
      <div className={styles.imageWrap}>
        <img src={equipment.imageUrl} alt={equipment.title} className={styles.equipmentImage} />
        <span className={`${styles.availability} ${equipment.isAvailable ? styles.available : styles.unavailable}`}>
          {equipment.isAvailable ? 'Available' : 'Unavailable'}
        </span>
        <button
          className={`${styles.favBtn} ${isFav ? styles.active : ''}`}
          type="button"
          onClick={() => toggleFavorite(equipment.id)}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={isFav}
        >
          {isFav ? '♥' : '♡'}
        </button>
      </div>

      <div className={styles.equipmentCardBody}>
        <div className={styles.productMeta}>
          {equipment.brand && <span className={styles.brand}>{equipment.brand}</span>}
          <span className={styles.equipmentCategory}>{equipment.category}</span>
        </div>
        <h3 className={styles.productTitle}>
          <Link to={`/equipment/${equipment.id}`}>{equipment.title}</Link>
        </h3>
        <p className={styles.description}>{equipment.description}</p>

        {specs.length > 0 && (
          <ul className={styles.specList} aria-label="Key specifications">
            {specs.map(([name, value]) => (
              <li className={styles.specItem} key={name}>
                <span>{name.replace(/([A-Z])/g, ' $1')}</span>
                <strong>{String(value)}</strong>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.rating}>
          <RatingStars score={equipment.rating} reviewsCount={equipment.reviewsCount} />
        </div>

        <div className={styles.rentalControls}>
          <span>Rental period</span>
          <div className={styles.counterControls}>
            <button type="button" onClick={decrementDays} aria-label="Decrease rental period">−</button>
            <span>{days} {days === 1 ? 'day' : 'days'}</span>
            <button type="button" onClick={incrementDays} aria-label="Increase rental period">+</button>
          </div>
        </div>

        <div className={styles.priceBlock}>
          <strong className={styles.priceAmount}>{formatTenge(dailyPrice)} <span>/ day</span></strong>
          {days > 1 && (
            <small>Estimated total: {formatTenge(dailyPrice * days)}</small>
          )}
        </div>
        {bookedQuantity > 0 && (
          <small className={styles.bookingCount}>
            In bookings: {bookedQuantity} {bookedQuantity === 1 ? 'item' : 'items'}
          </small>
        )}
      </div>

      <div className={styles.equipmentCardFooter}>
        <Link className={styles.detailsLink} to={`/equipment/${equipment.id}`}>
          View Details
        </Link>
        <Button
          text={!equipment.isAvailable ? 'Unavailable' : bookedQuantity > 0 ? 'Book Another' : 'Book Now'}
          variant="primary"
          isDisabled={!equipment.isAvailable}
          onClick={() => equipment.isAvailable && onOpenQuickView(equipment, days)}
        />
      </div>
    </article>
  );
});
