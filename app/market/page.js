'use client';

import React, { useState } from 'react';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/globalStyles';

// Mock market data - Frontend only
const mockProducts = [
  {
    id: 1,
    name: 'Süt',
    category: 'Süt Ürünleri',
    price: 15.50,
    unit: 'litre',
    image: '🥛',
    inStock: true,
    description: 'Tam yağlı süt',
    brand: 'Pınar'
  },
  {
    id: 2,
    name: 'Ekmek',
    category: 'Fırın Ürünleri',
    price: 4.00,
    unit: 'adet',
    image: '🍞',
    inStock: true,
    description: 'Tam buğday ekmeği',
    brand: 'Uno'
  },
  {
    id: 3,
    name: 'Yumurta',
    category: 'Protein',
    price: 25.00,
    unit: '10 adet',
    image: '🥚',
    inStock: true,
    description: 'Organik köy yumurtası',
    brand: 'Naturel'
  },
  {
    id: 4,
    name: 'Domates',
    category: 'Sebze',
    price: 12.00,
    unit: 'kg',
    image: '🍅',
    inStock: true,
    description: 'Taze domates',
    brand: 'Yerel Üretici'
  },
  {
    id: 5,
    name: 'Peynir',
    category: 'Süt Ürünleri',
    price: 45.00,
    unit: 'kg',
    image: '🧀',
    inStock: false,
    description: 'Beyaz peynir',
    brand: 'Erzincan'
  },
  {
    id: 6,
    name: 'Elma',
    category: 'Meyve',
    price: 8.50,
    unit: 'kg',
    image: '🍎',
    inStock: true,
    description: 'Kırmızı elma',
    brand: 'Amasya'
  }
];

const categories = ['Tümü', 'Süt Ürünleri', 'Fırın Ürünleri', 'Protein', 'Sebze', 'Meyve'];

export default function MarketPage() {
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = mockProducts.filter(product => {
    const matchesCategory = selectedCategory === 'Tümü' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    alert(`${product.name} sepete eklendi!`);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const renderProductCard = (product) => (
    <div key={product.id} style={styles.productCard}>
      <div style={styles.productImage}>
        <span style={styles.productEmoji}>{product.image}</span>
        {!product.inStock && (
          <div style={styles.outOfStockBadge}>
            <span style={styles.outOfStockText}>Tükendi</span>
          </div>
        )}
      </div>
      <div style={styles.productInfo}>
        <h4 style={styles.productName}>{product.name}</h4>
        <p style={styles.productBrand}>{product.brand}</p>
        <p style={styles.productDescription}>{product.description}</p>
        <div style={styles.productFooter}>
          <div style={styles.priceContainer}>
            <span style={styles.price}>₺{product.price}</span>
            <span style={styles.unit}>/{product.unit}</span>
          </div>
          <button
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
            style={{
              ...styles.addButton,
              ...(product.inStock ? {} : styles.addButtonDisabled)
            }}
          >
            {product.inStock ? 'Sepete Ekle' : 'Stokta Yok'}
          </button>
        </div>
      </div>
    </div>
  );

  const renderCartItem = (item) => (
    <div key={item.id} style={styles.cartItem}>
      <span style={styles.cartItemEmoji}>{item.image}</span>
      <div style={styles.cartItemInfo}>
        <span style={styles.cartItemName}>{item.name}</span>
        <span style={styles.cartItemDetails}>
          {item.quantity} x ₺{item.price} = ₺{(item.quantity * item.price).toFixed(2)}
        </span>
      </div>
      <button
        onClick={() => removeFromCart(item.id)}
        style={styles.removeButton}
      >
        ✕
      </button>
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
          <h1 style={styles.title}>Market</h1>
          <div style={styles.cartIndicator}>
            <span style={styles.cartIcon}>🛒</span>
            {getTotalItems() > 0 && (
              <span style={styles.cartBadge}>{getTotalItems()}</span>
            )}
          </div>
        </div>

        {/* Search */}
        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="Ürün ara..."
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

        {/* Products Grid */}
        <div style={styles.productsContainer}>
          <h3 style={styles.sectionTitle}>
            {selectedCategory === 'Tümü' ? 'Tüm Ürünler' : selectedCategory}
            <span style={styles.productCount}> ({filteredProducts.length})</span>
          </h3>
          <div style={styles.productsGrid}>
            {filteredProducts.map(renderProductCard)}
          </div>
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div style={styles.cartContainer}>
            <div style={styles.cartHeader}>
              <h3 style={styles.cartTitle}>Sepetim ({getTotalItems()} ürün)</h3>
              <span style={styles.cartTotal}>₺{getTotalPrice()}</span>
            </div>
            <div style={styles.cartItems}>
              {cart.map(renderCartItem)}
            </div>
            <div style={styles.cartActions}>
              <button
                onClick={() => setCart([])}
                style={styles.clearCartButton}
              >
                Sepeti Temizle
              </button>
              <button
                onClick={() => alert('Sipariş verildi! (Demo)')}
                style={styles.checkoutButton}
              >
                Sipariş Ver
              </button>
            </div>
          </div>
        )}

        {/* AI Suggestions */}
        <div style={styles.suggestionsContainer}>
          <h3 style={styles.suggestionsTitle}>AI Önerileri</h3>
          <div style={styles.suggestionsList}>
            <div style={styles.suggestionItem}>
              <span style={styles.suggestionIcon}>🤖</span>
              <span style={styles.suggestionText}>
                Süt bitme tarihiniz yaklaşıyor, yeni süt almanızı öneriyoruz
              </span>
            </div>
            <div style={styles.suggestionItem}>
              <span style={styles.suggestionIcon}>💡</span>
              <span style={styles.suggestionText}>
                Bu hafta domateste %20 indirim var
              </span>
            </div>
            <div style={styles.suggestionItem}>
              <span style={styles.suggestionIcon}>📊</span>
              <span style={styles.suggestionText}>
                Geçen ay en çok aldığınız ürünler: Süt, Ekmek, Yumurta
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
  cartIndicator: {
    position: 'relative',
    cursor: 'pointer',
  },
  cartIcon: {
    fontSize: '24px',
  },
  cartBadge: {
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
  productsContainer: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  productCount: {
    color: colors.textSecondary,
    fontWeight: 'normal',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: spacing.md,
  },
  productCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    boxShadow: shadows.sm,
    position: 'relative',
  },
  productImage: {
    position: 'relative',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  productEmoji: {
    fontSize: '48px',
  },
  outOfStockBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.error,
    borderRadius: borderRadius.sm,
    padding: '4px 8px',
  },
  outOfStockText: {
    color: colors.white,
    fontSize: '12px',
    fontWeight: 'bold',
  },
  productInfo: {
    textAlign: 'center',
  },
  productName: {
    ...typography.h4,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  productBrand: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  productDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  productFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'baseline',
  },
  price: {
    ...typography.h4,
    color: colors.primary,
    fontWeight: 'bold',
  },
  unit: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: '4px',
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.sm,
    padding: `${spacing.xs} ${spacing.sm}`,
    border: 'none',
    color: colors.white,
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  addButtonDisabled: {
    backgroundColor: colors.textLight,
    cursor: 'not-allowed',
  },
  cartContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    boxShadow: shadows.md,
  },
  cartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cartTitle: {
    ...typography.h3,
    color: colors.text,
    margin: 0,
  },
  cartTotal: {
    ...typography.h3,
    color: colors.primary,
    fontWeight: 'bold',
  },
  cartItems: {
    marginBottom: spacing.md,
  },
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    padding: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  cartItemEmoji: {
    fontSize: '24px',
    marginRight: spacing.sm,
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    display: 'block',
  },
  cartItemDetails: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  removeButton: {
    background: 'none',
    border: 'none',
    color: colors.error,
    fontSize: '16px',
    cursor: 'pointer',
    padding: spacing.xs,
  },
  cartActions: {
    display: 'flex',
    gap: spacing.md,
  },
  clearCartButton: {
    flex: 1,
    backgroundColor: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    color: colors.text,
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  checkoutButton: {
    flex: 2,
    backgroundColor: colors.primary,
    border: 'none',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    color: colors.white,
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  suggestionsContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    boxShadow: shadows.sm,
  },
  suggestionsTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  suggestionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  },
  suggestionItem: {
    display: 'flex',
    alignItems: 'flex-start',
    padding: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
  },
  suggestionIcon: {
    fontSize: '20px',
    marginRight: spacing.sm,
    marginTop: '2px',
  },
  suggestionText: {
    ...typography.body,
    color: colors.text,
    lineHeight: '20px',
  },
};
