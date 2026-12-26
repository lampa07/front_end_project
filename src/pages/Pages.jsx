import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { EquipmentCatalog } from '../components/EquipmentCatalog/EquipmentCatalog';
import { QuickViewModal } from '../components/QuickViewModal/QuickViewModal';
import { Container } from '../components/Container/Container';
import { useAuth, useCart } from '../context/useContexts';
import { currentUser, initialEquipment, categoriesList } from '../data/mockData';
import { usePageTitle } from '../hooks/usePageTitle';
import { formatTenge } from '../utils/formatTenge';
import './Pages.css';

const sortOptions = ['price-asc', 'price-desc', 'rating-desc'];
const equipmentPerPage = 6;
const equipmentLoadDelay = 350;

function loadEquipment(signal) {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      signal.removeEventListener('abort', abortLoad);

      if (!Array.isArray(initialEquipment)) {
        reject(new Error('The local equipment data is unavailable.'));
        return;
      }

      resolve(initialEquipment);
    }, equipmentLoadDelay);

    const abortLoad = () => {
      clearTimeout(timeoutId);
      reject(new DOMException('The operation was aborted.', 'AbortError'));
    };

    signal.addEventListener('abort', abortLoad, { once: true });
    if (signal.aborted) abortLoad();
  });
}

function updateQuery(setSearchParams, searchParams, updates) {
  const nextParams = new URLSearchParams(searchParams);

  Object.entries(updates).forEach(([key, value]) => {
    if (!value || value === 'All') nextParams.delete(key);
    else nextParams.set(key, String(value));
  });

  setSearchParams(nextParams, { replace: true });
}

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [modalState, setModalState] = useState({ isOpen: false, equipment: null, days: 1 });
  const [equipment, setEquipment] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [reloadToken, setReloadToken] = useState(0);
  const categoryParam = searchParams.get('category') || 'All';
  const selectedCategory = categoriesList.includes(categoryParam) ? categoryParam : 'All';
  const searchQuery = searchParams.get('search') || '';
  const requestedSort = searchParams.get('sort') || sortOptions[0];
  const sortBy = sortOptions.includes(requestedSort) ? requestedSort : sortOptions[0];
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);
  usePageTitle('Equipment Catalog');

  useEffect(() => {
    const controller = new AbortController();

    loadEquipment(controller.signal)
      .then(setEquipment)
      .catch((error) => {
        if (!controller.signal.aborted && error.name !== 'AbortError') {
          setLoadError('We couldn’t load the equipment catalog. Please try again.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [reloadToken]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const filteredEquipment = useMemo(() => {
    const filtered = equipment.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') filtered.sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (sortBy === 'price-desc') filtered.sort((a, b) => b.pricePerDay - a.pricePerDay);
    if (sortBy === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating);

    return filtered;
  }, [equipment, selectedCategory, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredEquipment.length / equipmentPerPage));
  const visiblePage = Math.min(currentPage, totalPages);
  const displayedEquipment = filteredEquipment.slice((visiblePage - 1) * equipmentPerPage, visiblePage * equipmentPerPage);

  const updateFilters = (updates) => {
    updateQuery(setSearchParams, searchParams, { ...updates, page: null });
  };
  const handleOpenQuickView = useCallback((item, days) => {
    setModalState({ isOpen: true, equipment: item, days });
  }, []);
  const handleRetryLoad = () => {
    setLoadError('');
    setIsLoading(true);
    setReloadToken((token) => token + 1);
  };

  return (
    <main className="page-shell">
      <Container>
        <div className="page-heading">
          <p className="page-eyebrow">GEARRENT EQUIPMENT</p>
          <h1>Find Your Gaming Gear</h1>
          <p>Explore gaming equipment for your next session, setup, or stream.</p>
        </div>
        {isLoading ? (
          <div className="catalog-load-state" role="status" aria-live="polite">
            <span className="catalog-spinner" aria-hidden="true" />
            <span>Loading equipment...</span>
          </div>
        ) : loadError ? (
          <div className="catalog-load-state catalog-load-error" role="alert">
            <p>{loadError}</p>
            <button className="page-button" type="button" onClick={handleRetryLoad}>
              Try again
            </button>
          </div>
        ) : (
          <EquipmentCatalog
            equipment={displayedEquipment}
            categories={categoriesList}
            selectedCategory={selectedCategory}
            onSelectCategory={(category) => updateFilters({ category })}
            searchQuery={searchQuery}
            setSearchQuery={(search) => updateFilters({ search })}
            sortBy={sortBy}
            setSortBy={(sort) => updateFilters({ sort })}
            onOpenQuickView={handleOpenQuickView}
            currentPage={visiblePage}
            totalPages={totalPages}
            setCurrentPage={(page) => updateQuery(setSearchParams, searchParams, { page })}
          />
        )}
      </Container>
      <QuickViewModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false, equipment: null, days: 1 })}
        equipment={modalState.equipment}
        days={modalState.days}
      />
    </main>
  );
}

export function EquipmentDetailsPage() {
  const { id } = useParams();
  const equipment = initialEquipment.find((item) => item.id === Number(id));
  const { addToCart } = useCart();
  usePageTitle(equipment?.title || 'Equipment Not Found');

  if (!equipment) {
    return (
      <main className="page-shell"><Container>
        <div className="empty-state"><h1>Equipment not found</h1><Link to="/catalog">Back to Equipment</Link></div>
      </Container></main>
    );
  }

  return (
    <main className="page-shell"><Container>
      <article className="equipment-details">
        <img src={equipment.imageUrl} alt={equipment.title} />
        <div className="equipment-details-copy">
          <p className="page-eyebrow">{equipment.category} · {equipment.isAvailable ? 'AVAILABLE' : 'UNAVAILABLE'}</p>
          <h1>{equipment.title}</h1>
          <p>{equipment.description}</p>
          <p className="detail-rating">{equipment.rating} / 5 · {equipment.reviewsCount} reviews</p>
          <p className="detail-price">{formatTenge(equipment.pricePerDay)}<span> / day</span></p>
          <p>Available colors: {equipment.colors.join(', ')}</p>
          <div className="page-actions">
            <button
              className="page-button"
              type="button"
              disabled={!equipment.isAvailable}
              onClick={() => addToCart({ ...equipment, quantity: 1 })}
            >
              Add to booking
            </button>
            <Link className="page-secondary-link" to="/catalog">Back to Equipment</Link>
          </div>
        </div>
      </article>
    </Container></main>
  );
}

export function FavoritesPage() {
  const { favorites, toggleFavorite, addToCart } = useCart();
  const favoriteEquipment = initialEquipment.filter((equipment) => favorites.includes(equipment.id));
  usePageTitle('Favorite Equipment');

  return (
    <main className="page-shell"><Container>
      <div className="page-heading">
        <p className="page-eyebrow">YOUR SHORTLIST</p>
        <h1>Favorite Equipment</h1>
      </div>
      {favoriteEquipment.length ? (
        <div className="page-equipment-grid">
          {favoriteEquipment.map((equipment) => (
            <article className="page-equipment-card" key={equipment.id}>
              <Link to={`/equipment/${equipment.id}`}><img src={equipment.imageUrl} alt={equipment.title} /></Link>
              <div>
                <p className="page-eyebrow">{equipment.category}</p>
                <h2><Link to={`/equipment/${equipment.id}`}>{equipment.title}</Link></h2>
                <p>{formatTenge(equipment.pricePerDay)} / day</p>
                <div className="page-actions">
                  <button className="page-button" type="button" disabled={!equipment.isAvailable} onClick={() => addToCart({ ...equipment, quantity: 1 })}>Add to booking</button>
                  <button className="page-text-button" type="button" onClick={() => toggleFavorite(equipment.id)}>Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state"><p>You haven’t saved any gaming equipment to your favorites yet.</p><Link className="page-button" to="/catalog">Browse Equipment</Link></div>
      )}
    </Container></main>
  );
}

export function LoginPage() {
  const [name, setName] = useState('');
  const { isAuthenticated, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const returnTo = location.state?.from?.pathname || '/bookings';
  usePageTitle('Sign In');

  const handleSubmit = (event) => {
    event.preventDefault();
    login({ ...currentUser, name: name.trim() || currentUser.name });
    navigate(returnTo, { replace: true });
  };

  if (isAuthenticated) {
    return <main className="page-shell"><Container><div className="empty-state"><h1>You are signed in</h1><Link to="/bookings">Open bookings</Link></div></Container></main>;
  }

  return (
    <main className="page-shell"><Container>
      <form className="page-form" onSubmit={handleSubmit}>
        <p className="page-eyebrow">GEARRENT ACCOUNT</p>
        <h1>Sign in</h1>
        <label htmlFor="login-name">Name</label>
        <input id="login-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
        <button className="page-button" type="submit">Continue</button>
      </form>
      <div className="login-prompt">
        <p>New to GearRent?</p>
        <Link className="page-button login-register-button" to="/register">Create an account</Link>
      </div>
    </Container></main>
  );
}

export function BookingsPage() {
  const { cartItems, totalPrice, clearCart, removeFromCart } = useCart();
  const navigate = useNavigate();
  usePageTitle('Your Bookings');

  const handleSubmit = (event) => {
    event.preventDefault();
    clearCart();
    navigate('/booking-confirmed', { replace: true });
  };

  return (
    <main className="page-shell"><Container>
      <div className="page-heading">
        <p className="page-eyebrow">SECURE CHECKOUT</p>
        <h1>Your bookings</h1>
      </div>
      {cartItems.length ? (
        <form className="checkout-layout" onSubmit={handleSubmit}>
          <div className="booking-list">
            {cartItems.map((equipment, index) => {
              const dailyPrice = equipment.bookingPricePerDay ?? equipment.pricePerDay ?? equipment.price ?? 0;
              const rentalDays = equipment.rentalDays ?? 1;
              const itemId = equipment.cartItemId ?? equipment.id;

              return (
                <div className="booking-row" key={equipment.cartItemId || `${equipment.id}-${index}`}>
                  <img src={equipment.imageUrl} alt="" />
                  <div>
                    <strong>{equipment.title}</strong>
                    <span>{equipment.quantity} × {rentalDays} day(s) · {formatTenge(dailyPrice)} / day</span>
                    {equipment.selectedColor && <span>Color: {equipment.selectedColor}</span>}
                    {equipment.customerName && <span>Renter: {equipment.customerName} · {equipment.customerPhone}</span>}
                    <button className="page-text-button" type="button" onClick={() => removeFromCart(itemId)}>Remove</button>
                  </div>
                  <strong>{formatTenge(equipment.quantity * rentalDays * dailyPrice)}</strong>
                </div>
              );
            })}
            <p className="booking-total">Total <strong>{formatTenge(totalPrice)}</strong></p>
          </div>
          <div className="checkout-fields">
            <label htmlFor="pickup-date">Pickup date</label>
            <input id="pickup-date" type="date" required min={new Date().toISOString().slice(0, 10)} />
            <button className="page-button" type="submit">Confirm booking</button>
          </div>
        </form>
      ) : (
        <div className="empty-state"><p>You have no gaming equipment in your bookings yet.</p><Link className="page-button" to="/catalog">Browse Equipment</Link></div>
      )}
    </Container></main>
  );
}

export function BookingConfirmedPage() {
  usePageTitle('Booking Confirmed');

  return (
    <main className="page-shell"><Container>
      <div className="empty-state confirmation-state">
        <p className="page-eyebrow">BOOKING RECEIVED</p>
        <h1>Your next gaming session is taking shape.</h1>
        <p>Your booking request has been recorded.</p>
        <Link className="page-button" to="/catalog">Explore more equipment</Link>
      </div>
    </Container></main>
  );
}

export function AboutPage() {
  usePageTitle('About GearRent');

  return (
    <main className="page-shell"><Container>
      <section className="about-content">
        <p className="page-eyebrow">ABOUT GEARRENT</p>
        <h1>Better gear. Better gaming.</h1>
        <p>GearRent brings gaming laptops, monitors, consoles, and accessories together in one place, with clear daily rates and the details you need to choose confidently.</p>
        <Link className="page-button" to="/catalog">Explore Equipment</Link>
      </section>
    </Container></main>
  );
}

export function NotFoundPage() {
  usePageTitle('Page Not Found');

  return (
    <main className="page-shell"><Container>
      <div className="empty-state not-found-state">
        <p className="page-eyebrow">404 · ROUTE NOT FOUND</p>
        <h1>This page can’t be found.</h1>
        <p>The page you requested could not be found.</p>
        <Link className="page-button" to="/">Return home</Link>
      </div>
    </Container></main>
  );
}