'use client';

import React, { useState } from 'react';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/globalStyles';

// Mobil versiyondan aynı yaşam tarzı seçenekleri
const lifestyleOptions = [
  {
    id: 'student',
    title: 'Öğrenci',
    icon: '🎓',
    description: 'Bütçe dostu çözümler, ders programına uygun öneriler',
    features: [
      'Ekonomik ürün önerileri',
      'Sınav döneminde enerji desteği',
      'Öğrenci indirimleri',
      'Zaman yönetimi araçları'
    ],
    color: '#3b82f6',
  },
  {
    id: 'athlete',
    title: 'Sporcu',
    icon: '🏃‍♂️',
    description: 'Fitness odaklı beslenme ve ekipman önerileri',
    features: [
      'Protein ve beslenme takibi',
      'Spor ekipmanı kiralama',
      'Antrenman programı desteği',
      'Recovery ürünleri'
    ],
    color: '#10b981',
  },
  {
    id: 'family',
    title: 'Aile',
    icon: '👨‍👩‍👧‍👦',
    description: 'Aile ihtiyaçları odaklı toplu alışveriş ve planlama',
    features: [
      'Aile büyüklüğüne göre öneriler',
      'Çocuk ürünleri takibi',
      'Toplu alışveriş avantajları',
      'Güvenlik öncelikli seçenekler'
    ],
    color: '#f59e0b',
  },
  {
    id: 'minimalist',
    title: 'Minimalist',
    icon: '🌿',
    description: 'Sade yaşam, kaliteli ve az ürün odaklı öneriler',
    features: [
      'Kalite odaklı ürün seçimi',
      'İsraf önleyici takip',
      'Sürdürülebilir alternatifler',
      'Minimal envanter yönetimi'
    ],
    color: '#6366f1',
  },
  {
    id: 'traveler',
    title: 'Gezgin',
    icon: '✈️',
    description: 'Seyahat odaklı esnek çözümler ve mobil yaşam',
    features: [
      'Seyahat ekipmanları',
      'Esnek kiralama seçenekleri',
      'Lokasyon bazlı öneriler',
      'Mobil yaşam araçları'
    ],
    color: '#ef4444',
  },
];

export default function LifestyleSelectionPage() {
  const [selectedLifestyle, setSelectedLifestyle] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLifestyleSelect = (lifestyle) => {
    setSelectedLifestyle(lifestyle);
  };

  const handleContinue = () => {
    if (!selectedLifestyle) {
      alert('Lütfen bir yaşam tarzı seçin.');
      return;
    }

    setLoading(true);
    
    // Simüle edilmiş yaşam tarzı kaydetme işlemi
    setTimeout(() => {
      setLoading(false);
      alert(`${selectedLifestyle.title} yaşam tarzı seçildi. Uygulamanız kişiselleştiriliyor...`);
      window.location.href = '/dashboard';
    }, 1500);
  };

  const handleSkip = () => {
    window.location.href = '/dashboard';
  };

  const renderLifestyleCard = (lifestyle) => (
    <div
      key={lifestyle.id}
      onClick={() => handleLifestyleSelect(lifestyle)}
      style={{
        ...styles.lifestyleCard,
        ...(selectedLifestyle?.id === lifestyle.id ? {
          ...styles.selectedCard,
          borderColor: lifestyle.color,
          borderWidth: '2px',
        } : {}),
      }}
    >
      <div style={styles.cardBody}>
        <div style={styles.cardHeader}>
          <div style={{
            ...styles.iconContainer,
            backgroundColor: lifestyle.color + '20'
          }}>
            <span style={styles.lifestyleIcon}>{lifestyle.icon}</span>
          </div>
          <div style={styles.titleContainer}>
            <h3 style={styles.lifestyleTitle}>{lifestyle.title}</h3>
            <p style={styles.lifestyleDescription}>{lifestyle.description}</p>
          </div>
          {selectedLifestyle?.id === lifestyle.id && (
            <div style={{
              ...styles.checkmark,
              backgroundColor: lifestyle.color
            }}>
              <span style={styles.checkmarkIcon}>✓</span>
            </div>
          )}
        </div>

        <div style={styles.featuresContainer}>
          {lifestyle.features.map((feature, index) => (
            <div key={index} style={styles.featureItem}>
              <span style={{
                ...styles.featureBullet,
                color: lifestyle.color
              }}>•</span>
              <span style={styles.featureText}>{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.scrollContainer}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Yaşam Tarzınızı Seçin</h1>
          <p style={styles.subtitle}>
            Size özel deneyim için yaşam tarzınızı belirleyin. 
            Bu seçim uygulamanın tüm önerilerini kişiselleştirecek.
          </p>
        </div>

        {/* Lifestyle Options */}
        <div style={styles.lifestyleContainer}>
          {lifestyleOptions.map(renderLifestyleCard)}
        </div>

        {/* Benefits Info */}
        <div style={styles.benefitsContainer}>
          <div style={styles.benefitsHeader}>
            <h3 style={styles.benefitsTitle}>Kişiselleştirme Avantajları</h3>
          </div>
          <div style={styles.benefitsBody}>
            <div style={styles.benefitsList}>
              <div style={styles.benefitItem}>
                <span style={styles.benefitIcon}>🎯</span>
                <span style={styles.benefitText}>Size özel ürün önerileri</span>
              </div>
              <div style={styles.benefitItem}>
                <span style={styles.benefitIcon}>📊</span>
                <span style={styles.benefitText}>Yaşam tarzınıza uygun analizler</span>
              </div>
              <div style={styles.benefitItem}>
                <span style={styles.benefitIcon}>🔔</span>
                <span style={styles.benefitText}>Akıllı bildirim stratejisi</span>
              </div>
              <div style={styles.benefitItem}>
                <span style={styles.benefitIcon}>💡</span>
                <span style={styles.benefitText}>Predictive AI önerileri</span>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={!selectedLifestyle || loading}
          style={{
            ...styles.continueButton,
            ...(selectedLifestyle ? { backgroundColor: selectedLifestyle.color } : {}),
            ...(!selectedLifestyle || loading ? styles.buttonDisabled : {})
          }}
        >
          {loading ? 'Kişiselleştiriliyor...' : 'Devam Et'}
        </button>

        {/* Skip Option */}
        <button onClick={handleSkip} style={styles.skipButton}>
          <span style={styles.skipText}>Şimdilik Atla</span>
        </button>

        {/* Info Note */}
        <div style={styles.infoNote}>
          <div style={styles.infoContent}>
            <span style={styles.infoIcon}>💡</span>
            <span style={styles.infoText}>
              Yaşam tarzınızı daha sonra profil ayarlarından değiştirebilirsiniz.
            </span>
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
    padding: spacing.lg,
  },
  scrollContainer: {
    maxWidth: '800px',
    margin: '0 auto',
    width: '100%',
  },
  header: {
    textAlign: 'center',
    marginBottom: spacing.xl,
    marginTop: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: '24px',
    maxWidth: '600px',
    margin: '0 auto',
  },
  lifestyleContainer: {
    marginBottom: spacing.xl,
  },
  lifestyleCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    border: `1px solid ${colors.border}`,
    boxShadow: shadows.sm,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  cardBody: {
    // Card body styles
  },
  selectedCard: {
    boxShadow: shadows.md,
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: '50px',
    height: '50px',
    borderRadius: '25px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  lifestyleIcon: {
    fontSize: '24px',
  },
  titleContainer: {
    flex: 1,
  },
  lifestyleTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  lifestyleDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: '20px',
  },
  checkmark: {
    width: '24px',
    height: '24px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkIcon: {
    color: colors.white,
    fontSize: '14px',
    fontWeight: 'bold',
  },
  featuresContainer: {
    paddingLeft: spacing.sm,
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  featureBullet: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginRight: spacing.sm,
    width: '12px',
  },
  featureText: {
    ...typography.bodySmall,
    color: colors.text,
    flex: 1,
  },
  benefitsContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    boxShadow: shadows.sm,
  },
  benefitsHeader: {
    marginBottom: spacing.md,
  },
  benefitsTitle: {
    ...typography.h3,
    color: colors.text,
    textAlign: 'center',
    margin: 0,
  },
  benefitsBody: {
    // Benefits body styles
  },
  benefitsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  },
  benefitItem: {
    display: 'flex',
    alignItems: 'center',
  },
  benefitIcon: {
    fontSize: '20px',
    marginRight: spacing.sm,
  },
  benefitText: {
    ...typography.body,
    color: colors.text,
  },
  continueButton: {
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    border: 'none',
    color: colors.white,
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: spacing.md,
    minHeight: '48px',
    transition: 'all 0.2s ease',
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  skipButton: {
    display: 'block',
    margin: '0 auto',
    marginBottom: spacing.lg,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  skipText: {
    ...typography.body,
    color: colors.textSecondary,
    textDecoration: 'underline',
  },
  infoNote: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  infoContent: {
    display: 'flex',
    alignItems: 'center',
  },
  infoIcon: {
    fontSize: '16px',
    marginRight: spacing.sm,
  },
  infoText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: '18px',
  },
};
