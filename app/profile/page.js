'use client';

import React, { useState } from 'react';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/globalStyles';

// Mock user data - Frontend only
const mockUserData = {
  name: 'Aleyne Kullanıcı',
  email: 'aleyne@example.com',
  phone: '+90 555 123 45 67',
  lifestyle: 'Öğrenci',
  memberSince: '2024',
  avatar: '👤',
  preferences: {
    notifications: true,
    emailUpdates: false,
    darkMode: false,
    language: 'tr'
  },
  stats: {
    totalOrders: 24,
    totalSavings: 450,
    carbonSaved: 12.5,
    favoriteCategory: 'Süt Ürünleri'
  }
};

export default function ProfilePage() {
  const [userData, setUserData] = useState(mockUserData);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone
  });

  const handleSave = () => {
    setUserData({
      ...userData,
      ...editForm
    });
    setIsEditing(false);
    alert('Profil bilgileri güncellendi!');
  };

  const handlePreferenceChange = (key, value) => {
    setUserData({
      ...userData,
      preferences: {
        ...userData.preferences,
        [key]: value
      }
    });
  };

  const handleLogout = () => {
    if (confirm('Çıkış yapmak istediğinizden emin misiniz?')) {
      alert('Çıkış yapıldı!');
      window.location.href = '/login';
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.scrollContainer}>
        {/* Header */}
        <div style={styles.header}>
          <button onClick={() => window.history.back()} style={styles.backButton}>
            <span style={styles.backIcon}>←</span>
          </button>
          <h1 style={styles.title}>Profil</h1>
          <button onClick={handleLogout} style={styles.logoutButton}>
            <span style={styles.logoutIcon}>🚪</span>
          </button>
        </div>

        {/* Profile Card */}
        <div style={styles.profileCard}>
          <div style={styles.avatarContainer}>
            <div style={styles.avatar}>
              <span style={styles.avatarIcon}>{userData.avatar}</span>
            </div>
            <button style={styles.changeAvatarButton}>
              <span style={styles.cameraIcon}>📷</span>
            </button>
          </div>
          
          <div style={styles.profileInfo}>
            <h2 style={styles.userName}>{userData.name}</h2>
            <p style={styles.userEmail}>{userData.email}</p>
            <div style={styles.membershipInfo}>
              <span style={styles.membershipBadge}>
                {userData.lifestyle} • {userData.memberSince}'den beri üye
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={styles.statsContainer}>
          <h3 style={styles.sectionTitle}>İstatistikler</h3>
          <div style={styles.statsGrid}>
            <div style={styles.statItem}>
              <span style={styles.statIcon}>📦</span>
              <span style={styles.statValue}>{userData.stats.totalOrders}</span>
              <span style={styles.statLabel}>Toplam Sipariş</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statIcon}>💰</span>
              <span style={styles.statValue}>₺{userData.stats.totalSavings}</span>
              <span style={styles.statLabel}>Tasarruf</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statIcon}>🌱</span>
              <span style={styles.statValue}>{userData.stats.carbonSaved}kg</span>
              <span style={styles.statLabel}>CO₂ Tasarrufu</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statIcon}>❤️</span>
              <span style={styles.statValue}>{userData.stats.favoriteCategory}</span>
              <span style={styles.statLabel}>Favori Kategori</span>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div style={styles.infoContainer}>
          <div style={styles.sectionHeader}>
            <h3 style={styles.sectionTitle}>Kişisel Bilgiler</h3>
            <button
              onClick={() => setIsEditing(!isEditing)}
              style={styles.editButton}
            >
              {isEditing ? 'İptal' : 'Düzenle'}
            </button>
          </div>

          {isEditing ? (
            <div style={styles.editForm}>
              <div style={styles.inputContainer}>
                <label style={styles.label}>Ad Soyad</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  style={styles.input}
                />
              </div>
              <div style={styles.inputContainer}>
                <label style={styles.label}>E-posta</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  style={styles.input}
                />
              </div>
              <div style={styles.inputContainer}>
                <label style={styles.label}>Telefon</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                  style={styles.input}
                />
              </div>
              <button onClick={handleSave} style={styles.saveButton}>
                Kaydet
              </button>
            </div>
          ) : (
            <div style={styles.infoList}>
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Ad Soyad:</span>
                <span style={styles.infoValue}>{userData.name}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>E-posta:</span>
                <span style={styles.infoValue}>{userData.email}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Telefon:</span>
                <span style={styles.infoValue}>{userData.phone}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Yaşam Tarzı:</span>
                <span style={styles.infoValue}>{userData.lifestyle}</span>
              </div>
            </div>
          )}
        </div>

        {/* Preferences */}
        <div style={styles.preferencesContainer}>
          <h3 style={styles.sectionTitle}>Tercihler</h3>
          <div style={styles.preferencesList}>
            <div style={styles.preferenceItem}>
              <div style={styles.preferenceInfo}>
                <span style={styles.preferenceLabel}>Bildirimler</span>
                <span style={styles.preferenceDescription}>Push bildirimleri al</span>
              </div>
              <label style={styles.switch}>
                <input
                  type="checkbox"
                  checked={userData.preferences.notifications}
                  onChange={(e) => handlePreferenceChange('notifications', e.target.checked)}
                  style={styles.switchInput}
                />
                <span style={styles.switchSlider}></span>
              </label>
            </div>
            
            <div style={styles.preferenceItem}>
              <div style={styles.preferenceInfo}>
                <span style={styles.preferenceLabel}>E-posta Güncellemeleri</span>
                <span style={styles.preferenceDescription}>Haftalık özet e-postaları</span>
              </div>
              <label style={styles.switch}>
                <input
                  type="checkbox"
                  checked={userData.preferences.emailUpdates}
                  onChange={(e) => handlePreferenceChange('emailUpdates', e.target.checked)}
                  style={styles.switchInput}
                />
                <span style={styles.switchSlider}></span>
              </label>
            </div>
            
            <div style={styles.preferenceItem}>
              <div style={styles.preferenceInfo}>
                <span style={styles.preferenceLabel}>Karanlık Mod</span>
                <span style={styles.preferenceDescription}>Koyu tema kullan</span>
              </div>
              <label style={styles.switch}>
                <input
                  type="checkbox"
                  checked={userData.preferences.darkMode}
                  onChange={(e) => handlePreferenceChange('darkMode', e.target.checked)}
                  style={styles.switchInput}
                />
                <span style={styles.switchSlider}></span>
              </label>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={styles.actionsContainer}>
          <h3 style={styles.sectionTitle}>Hızlı İşlemler</h3>
          <div style={styles.actionsList}>
            <button 
              onClick={() => window.location.href = '/lifestyle-selection'}
              style={styles.actionButton}
            >
              <span style={styles.actionIcon}>🎯</span>
              <span style={styles.actionText}>Yaşam Tarzını Değiştir</span>
            </button>
            <button 
              onClick={() => alert('Yardım sayfası açılacak (Demo)')}
              style={styles.actionButton}
            >
              <span style={styles.actionIcon}>❓</span>
              <span style={styles.actionText}>Yardım & Destek</span>
            </button>
            <button 
              onClick={() => alert('Gizlilik politikası açılacak (Demo)')}
              style={styles.actionButton}
            >
              <span style={styles.actionIcon}>🛡️</span>
              <span style={styles.actionText}>Gizlilik Politikası</span>
            </button>
            <button 
              onClick={() => alert('Hakkımızda sayfası açılacak (Demo)')}
              style={styles.actionButton}
            >
              <span style={styles.actionIcon}>ℹ️</span>
              <span style={styles.actionText}>Hakkımızda</span>
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <div style={styles.logoutContainer}>
          <button onClick={handleLogout} style={styles.logoutButtonLarge}>
            Çıkış Yap
          </button>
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
    maxWidth: '800px',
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
  logoutButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: spacing.sm,
  },
  logoutIcon: {
    fontSize: '24px',
  },
  profileCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    boxShadow: shadows.md,
    textAlign: 'center',
  },
  avatarContainer: {
    position: 'relative',
    display: 'inline-block',
    marginBottom: spacing.md,
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '40px',
    backgroundColor: colors.surface,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: shadows.sm,
  },
  avatarIcon: {
    fontSize: '40px',
  },
  changeAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: '24px',
    height: '24px',
    borderRadius: '12px',
    backgroundColor: colors.primary,
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIcon: {
    fontSize: '12px',
  },
  profileInfo: {
    textAlign: 'center',
  },
  userName: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  userEmail: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  membershipInfo: {
    marginTop: spacing.sm,
  },
  membershipBadge: {
    backgroundColor: colors.primary + '20',
    color: colors.primary,
    borderRadius: borderRadius.full,
    padding: `${spacing.xs} ${spacing.sm}`,
    fontSize: '14px',
    fontWeight: '600',
  },
  statsContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    boxShadow: shadows.sm,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: spacing.md,
  },
  statItem: {
    textAlign: 'center',
    padding: spacing.sm,
  },
  statIcon: {
    fontSize: '24px',
    display: 'block',
    marginBottom: spacing.xs,
  },
  statValue: {
    ...typography.h4,
    color: colors.primary,
    fontWeight: 'bold',
    display: 'block',
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  infoContainer: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    boxShadow: shadows.sm,
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  editButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.sm,
    padding: `${spacing.xs} ${spacing.sm}`,
    border: 'none',
    color: colors.white,
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  editForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  },
  inputContainer: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    ...typography.bodySmall,
    color: colors.text,
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  input: {
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: '16px',
    backgroundColor: colors.white,
    color: colors.text,
    outline: 'none',
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    border: 'none',
    color: colors.white,
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  infoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  },
  infoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
  },
  infoLabel: {
    ...typography.body,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  infoValue: {
    ...typography.body,
    color: colors.text,
  },
  preferencesContainer: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    boxShadow: shadows.sm,
  },
  preferencesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  },
  preferenceItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
  },
  preferenceInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  preferenceLabel: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  preferenceDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  switch: {
    position: 'relative',
    display: 'inline-block',
    width: '50px',
    height: '24px',
  },
  switchInput: {
    opacity: 0,
    width: 0,
    height: 0,
  },
  switchSlider: {
    position: 'absolute',
    cursor: 'pointer',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.border,
    borderRadius: '24px',
    transition: '0.4s',
  },
  actionsContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    boxShadow: shadows.sm,
  },
  actionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  },
  actionButton: {
    display: 'flex',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.white,
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.md,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  actionIcon: {
    fontSize: '20px',
    marginRight: spacing.md,
  },
  actionText: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  logoutContainer: {
    textAlign: 'center',
  },
  logoutButtonLarge: {
    backgroundColor: colors.error,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    border: 'none',
    color: colors.white,
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    width: '200px',
  },
};
