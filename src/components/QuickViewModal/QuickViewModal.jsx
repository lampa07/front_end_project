import { useState, useEffect, useId } from 'react';
import { Button } from '../Button/Button';
import { useCart } from '../../context/useContexts';
import { formatTenge } from '../../utils/formatTenge';
import styles from './QuickViewModal.module.css';

export const QuickViewModal = ({ equipment, days = 1, onClose }) => {
  const idPrefix = useId();

  if (!equipment) return null;

  return (
    <QuickViewDialog
      key={equipment.id}
      equipment={equipment}
      days={days}
      onClose={onClose}
      idPrefix={idPrefix}
    />
  );
};

function QuickViewDialog({ equipment, days, onClose, idPrefix }) {
  const [selectedColor, setSelectedColor] = useState(equipment?.colors?.[0] || '');
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [equipment, onClose]);


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (e.target.classList.contains(styles.modalOverlay)) {
        onClose();
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [equipment, onClose]);

  const handleApplyPromo = () => {
    if (promo.trim().toUpperCase() === 'GEAR10') {
      setDiscount(0.1);
      setPromoMessage('10% discount applied.');
      return;
    }

    setDiscount(0);
    setPromoMessage('That promo code is not valid.');
  };

  const promoIsInvalid = promoMessage === 'That promo code is not valid.';
  const totalPrice = equipment.pricePerDay * days * (1 - discount);

  return (
    <div className={styles.modalOverlay}>
      <div
        className={styles.modalContent}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${idPrefix}-title`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <h3 id={`${idPrefix}-title`}>Book {equipment.title}</h3>
          <button
            className={styles.modalClose}
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.quickviewSummary}>

            <img src={equipment.imageUrl} alt={equipment.title} className={styles.previewImg} />
            <div>
              <h4>{equipment.title}</h4>
              <p>Period: {days} day(s)</p>
              <div className={styles.colorOptions}>
                {equipment.colors?.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={selectedColor === c ? styles.colorChipSelected : styles.colorChip}
                    onClick={() => setSelectedColor(c)}
                    aria-pressed={selectedColor === c}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.promoGroup}>
            <label className={styles.visuallyHidden} htmlFor={`${idPrefix}-promo`}>
              Promo code
            </label>
            <input
              id={`${idPrefix}-promo`}
              type="text" 
              placeholder="Promo code (GEAR10)" 
              value={promo} 
              aria-invalid={promoIsInvalid}
              aria-describedby={promoMessage ? `${idPrefix}-promo-message` : undefined}
              onChange={(e) => {
                setPromo(e.target.value);
                setPromoMessage('');
              }}
            />
            <Button text="Apply" variant="outline" onClick={handleApplyPromo} />
          </div>
          {promoMessage && (
            <p
              id={`${idPrefix}-promo-message`}
              className={styles.promoMessage}
              role={promoIsInvalid ? 'alert' : 'status'}
            >
              {promoMessage}
            </p>
          )}

          <div className={styles.totalPriceBox}>
            Total: <strong>{formatTenge(totalPrice)}</strong>
          </div>

          <form
            className={styles.bookingForm}
            onSubmit={(e) => {
              e.preventDefault();
              addToCart({
                ...equipment,
                days,
                selectedColor,
                customerName: customerName.trim(),
                customerPhone: customerPhone.trim(),
                bookingPricePerDay: equipment.pricePerDay * (1 - discount),
                quantity: 1,
              });
              onClose();
            }}
          >
            <label className={styles.visuallyHidden} htmlFor={`${idPrefix}-customer-name`}>
              Full name
            </label>
            <input
              id={`${idPrefix}-customer-name`}
              type="text"
              placeholder="Full Name"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              autoComplete="name"
              required
            />
            <label className={styles.visuallyHidden} htmlFor={`${idPrefix}-customer-phone`}>
              Phone number
            </label>
            <input
              id={`${idPrefix}-customer-phone`}
              type="tel"
              placeholder="Phone Number"
              value={customerPhone}
              onChange={(event) => setCustomerPhone(event.target.value)}
              autoComplete="tel"
              required
            />
            <Button type="submit" text="Confirm Booking" variant="primary" />
          </form>
        </div>
      </div>
    </div>
  );
};