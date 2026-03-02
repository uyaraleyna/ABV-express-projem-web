'use client';

import React, { useState } from 'react';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/globalStyles';

// Mock rental data - Frontend only
const mockRentals = [
  {
    id: 1,
    name: 'Ekonomik Araç',
    category: 'Araç',
    price: 150,
    unit: 'gün',
    image: '🚗',
    available: true,
    description: 'Şehir içi kullanım için ideal',
    brand: 'Renault Clio',
    features: ['Klima', 'Manuel Vites', '5 Kişilik'],
    rating: 4.5
  },
  {
    id: 2,
    name: 'SUV Araç',
    category: 'Araç',
    price: 250,
    unit: 'gün',
    image: '🚙',
    available: true,
    description: 'Aile ve uzun yolculuklar için',
    brand: 'Toyota RAV4',
    features: ['Otomatik Vites', 'AWD', '7 Kişilik'],
    rating: 4.8
  },
  {
    id: 3,
    name: 'Elektrikli Scooter',
    category: 'Scooter',
    price: 25,
    unit: 'saat',
    image: '🛴',
    available: true,
    description: 'Çevre dostu ulaşım',
    brand: 'Xiaomi Pro',
    features: ['30km Menzil', 'Katlanabilir', 'LED Işık'],
    rating: 4.2
  },
  {
    id: 4,
    name: 'Bisiklet',
    category: 'Bisiklet',
    price: 15,
    unit: 'saat',
    image: '🚲',
    available: true,
    description: 'Sağlıklı ve ekolojik',
    brand: 'Trek Mountain',
    features: ['21 Vites', 'Dağ Bisikleti', 'Kask Dahil'],
    rating: 4.3
  },
  {
    id: 5,
    name: 'Lüks Araç',
    category: 'Araç',
    price: 400,
    unit: 'gün',
    image: '🏎️',
    available: false,
    description: 'Özel günler için',
    brand: 'BMW 3 Series',
    features: ['Otomatik Vites', 'Deri Döşeme', 'Premium Ses'],
    rating: 4.9
  },
  {
    id: 6,
    name: 'Kargo Bisikleti',
    category: 'Bisiklet',
    price: 20,
    unit: 'saat',
    image: '🚚',
    available: true,
    description: 'Taşıma işleri için',
    brand: 'Urban Arrow',
    features: ['Elektrikli', 'Büyük Sepet', 'Güvenli'],
    rating: 4.1
  }
];

const categories = ['Tümü', 'Araç', 'Scooter', 'Bisiklet'];

export default function RentalPage() {
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [bookings, setBookings] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDuration, setSelectedDuration] = useState({});

  const filteredRentals = mockRentals.filter(rental => {
    const matchesCategory = selectedCategory === 'Tümü' || rental.category === selectedCategory;
    const matchesSearch = rental.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         rental.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBook = (rental) => {
    const duration = selectedDuration[rental.id] || 1;
    const totalPrice = rental.price * duration;
    
    const booking = {
      id: Date.now(),
      rental,
      duration,
      totalPrice,
      bookingDate: new Date().toLocaleDateString('tr-TR'),
      status: 'Onaylandı'
    };
    
    setBookings([...bookings, booking]);
    alert(`${rental.name} ${duration} ${rental.unit} için kiralandı! Toplam: ₺${totalPrice}`);
  };

  const cancelBooking = (bookingId) => {
    setBookings(bookings.filter(booking => booking.id !== bookingId));
    alert('Rezervasyon iptal edildi!');
  };

  const updateDuration = (rentalId, duration) => {
    setSelectedDuration({
      ...selectedDuration,
      [rentalId]: duration
    });
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('⭐');
    }
    if (hasHalfStar) {
      stars.push('⭐');
    }
    
    return stars.join('') + ` (${rating})`;
  };

  const renderRentalCard = (rental) => {
    const duration = selectedDuration[rental.id] || 1;
    const totalPrice = rental.price * duration;
    
    return (
      <div key={rental.id} style={styles.rentalCard}>
        <div style={styles.rentalImage}>
          <span style={styles.rentalEmoji}>{rental.image}</span>
          {!rental.available && (
            <div style={styles.unavailableBadge}>
              <span style={styles.unavailableText}>Müsait Değil</span>
            </div>
          )}
        </div>
        <div style={styles.rentalInfo}>
          <h4 style={styles.rentalName}>{rental.name}</h4>
          <p style={styles.rentalBrand}>{rental.brand}</p>
          <p style={styles.rentalDescription}>{rental.description}</p>
          
          <div style={styles.rating}>
            <span style={styles.ratingText}>{renderStars(rental.rating)}</span>
          </div>
          
          <div style={styles.features}>
            {rental.features.map((feature, index) => (
              <span key={index} style={styles.featureTag}>
                {feature}
              </span>
            ))}
          </div>
          
          <div style={styles.rentalFooter}>
            <div style={styles.priceContainer}>
              <span style={styles.price}>₺{rental.price}</span>
              <span style={styles.unit}>/{rental.unit}</span>
            </div>
            
            {rental.available && (
              <div style={styles.bookingControls}>
                <div style={styles.durationContainer}>
                  <label style={styles.durationLabel}>Süre:</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={duration}
                    onChange={(e) => updateDuration(rental.id, parseInt(e.target.value))}
                    style={styles.durationInput}
                  />
                  <span style={styles.durationUnit}>{rental.unit}</span>
                </div>
                <div style={styles.totalPrice}>
                  Toplam: ₺{totalPrice}
                </div>
                <button
                  onClick={() => handleBook(rental)}
                  style={styles.bookButton}
                >
                  Kirala
                </button>
              </div>
            )}
            
            {!rental.available && (
              <button disabled style={styles.bookButtonDisabled}>
                Müsait Değil
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderBookingItem = (booking) => (
    <div key={booking.id} style={styles.bookingItem}>
      <span style={styles.bookingEmoji}>{booking.rental.image}</span>
      <div style={styles.bookingInfo}>
        <span style={styles.bookingName}>{booking.rental.name}</span>
        <span style={styles.bookingDetails}>
          {booking.duration} {booking.rental.unit} - {booking.bookingDate}
        </span>
        <span style={styles.bookingPrice}>₺{booking.totalPrice}</span>
      </div>
      <div style={styles.bookingActions}>
        <span style={styles.bookingStatus}>{booking.status}</span>
        <button
          onClick={() => cancelBooking(booking.id)}
          style={styles.cancelButton}
        >
          İptal Et
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.scrollContainer}>
        {/* Header */}
        <div style={styles.header}>
          <button onClick={() => window.history.back()} style={styles.backButton}>
            <span style={styles.backIcon}>←</span>
          </button>
          <h1 style={styles.title}>Kiralama</h1>
          <div style={styles.bookingIndicator}>
            <span style={styles.bookingIcon}>📋</span>
            {bookings.length > 0 && (
              <span style={styles.bookingBadge}>{bookings.length}</span>
            )}
          </div>
        </div>

        {/* Search */}
        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="Araç, scooter, bisiklet ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        {/* Categories */}
        <div style={styles.categoriesContainer}>
          <div style={styles.categoriesScroll}>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  ...styles.categoryButton,
                  ...(selectedCategory === category ? styles.categoryButtonActive : {})
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Rentals Grid */}
        <div style={styles.rentalsContainer}>
          <h3 style={styles.sectionTitle}>
            {selectedCategory === 'Tümü' ? 'Tüm Araçlar' : selectedCategory}
            <span style={styles.rentalCount}> ({filteredRentals.length})</span>
          </h3>
          <div style={styles.rentalsGrid}>
            {filteredRentals.map(renderRentalCard)}
          </div>
        </div>

        {/* My Bookings */}
        {bookings.length > 0 && (
          <div style={styles.bookingsContainer}>
            <h3 style={styles.bookingsTitle}>Rezervasyonlarım ({bookings.length})</h3>
            <div style={styles.bookingsList}>
              {bookings.map(renderBookingItem)}
            </div>
          </div>
        )}

        {/* Tips */}
        <div style={styles.tipsContainer}>
          <h3 style={styles.tipsTitle}>Kiralama İpuçları</h3>
          <div style={styles.tipsList}>
            <div style={styles.tipItem}>
              <span style={styles.tipIcon}>💡</span>
              <span style={styles.tipText}>
                Uzun süreli kiralamalarda indirim fırsatları var
              </span>
            </div>
            <div style={styles.tipItem}>
              <span style={styles.tipIcon}>🛡️</span>
              <span style={styles.tipText}>
                Tüm araçlarımız sigortalı ve düzenli bakımlı
              </span>
            </div>
            <div style={styles.tipItem}>
              <span style={styles.tipIcon}>📱</span>
              <span style={styles.tipText}>
                Mobil uygulamadan anlık konum takibi yapabilirsiniz
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: colors.background,
  },
  scrollContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: spacing.lg,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  backButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: spacing.sm,
  },
  backIcon: {
    fontSize: '24px',
    color: colors.text,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    margin: 0,
  },
  bookingIndicator: {
    position: 'relative',
    cursor: 'pointer',
  },
  bookingIcon: {
    fontSize: '24px',
  },
  bookingBadge: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    backgroundColor: colors.primary,
    color: colors.white,
    borderRadius: '10px',
    padding: '2px 6px',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  searchContainer: {
    marginBottom: spacing.lg,
  },
  searchInput: {
    width: '100%',
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: '16px',
    backgroundColor: colors.white,
    color: colors.text,
    outline: 'none',
  },
  categoriesContainer: {
    marginBottom: spacing.lg,
  },
  categoriesScroll: {
    display: 'flex',
    gap: spacing.sm,
    overflowX: 'auto',
    paddingBottom: spacing.sm,
  },
  categoryButton: {
    backgroundColor: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.full,
    padding: `${spacing.sm} ${spacing.md}`,
    fontSize: '14px',
    fontWeight: '600',
    color: colors.text,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'all 0.2s ease',
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    color: colors.white,
  },
  rentalsContainer: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  rentalCount: {
    color: colors.textSecondary,
    fontWeight: 'normal',
  },
  rentalsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: spacing.md,
  },
  rentalCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    boxShadow: shadows.sm,
    position: 'relative',
  },
  rentalImage: {
    position: 'relative',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  rentalEmoji: {
    fontSize: '48px',
  },
  unavailableBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.error,
    borderRadius: borderRadius.sm,
    padding: '4px 8px',
  },
  unavailableText: {
    color: colors.white,
    fontSize: '12px',
    fontWeight: 'bold',
  },
  rentalInfo: {
    textAlign: 'center',
  },
  rentalName: {
    ...typography.h4,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  rentalBrand: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  rentalDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  rating: {
    marginBottom: spacing.sm,
  },
  ratingText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  features: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: spacing.xs,
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  featureTag: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
    padding: '4px 8px',
    fontSize: '12px',
    color: colors.text,
  },
  rentalFooter: {
    borderTop: `1px solid ${colors.border}`,
    paddingTop: spacing.md,
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  price: {
    ...typography.h3,
    color: colors.primary,
    fontWeight: 'bold',
  },
  unit: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: '4px',
  },
  bookingControls: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  },
  durationContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  durationLabel: {
    ...typography.bodySmall,
    color: colors.text,
  },
  durationInput: {
    width: '60px',
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.sm,
    padding: '4px 8px',
    textAlign: 'center',
    fontSize: '14px',
  },
  durationUnit: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  totalPrice: {
    ...typography.body,
    color: colors.primary,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  bookButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    border: 'none',
    color: colors.white,
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  bookButtonDisabled: {
    backgroundColor: colors.textLight,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    border: 'none',
    color: colors.white,
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'not-allowed',
  },
  bookingsContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    boxShadow: shadows.md,
  },
  bookingsTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  bookingsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  },
  bookingItem: {
    display: 'flex',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
  },
  bookingEmoji: {
    fontSize: '24px',
    marginRight: spacing.md,
  },
  bookingInfo: {
    flex: 1,
  },
  bookingName: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    display: 'block',
  },
  bookingDetails: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    display: 'block',
  },
  bookingPrice: {
    ...typography.body,
    color: colors.primary,
    fontWeight: 'bold',
    display: 'block',
  },
  bookingActions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  bookingStatus: {
    ...typography.bodySmall,
    color: colors.success,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: colors.error,
    borderRadius: borderRadius.sm,
    padding: '4px 8px',
    border: 'none',
    color: colors.white,
    fontSize: '12px',
    cursor: 'pointer',
  },
  tipsContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    boxShadow: shadows.sm,
  },
  tipsTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  tipsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  },
  tipItem: {
    display: 'flex',
    alignItems: 'flex-start',
    padding: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
  },
  tipIcon: {
    fontSize: '20px',
    marginRight: spacing.sm,
    marginTop: '2px',
  },
  tipText: {
    ...typography.body,
    color: colors.text,
    lineHeight: '20px',
  },
};
