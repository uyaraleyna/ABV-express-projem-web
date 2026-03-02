'use client';

import React, { useState, useEffect } from 'react';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/globalStyles';

// Mock data for predictive notifications - Mobil versiyondan aynı
const mockNotifications = [
  {
    id: 1,
    type: 'prediction',
    title: 'Süt Bitiyor',
    message: 'Ortalama tüketiminize göre 2 gün içinde süt bitecek',
    icon: '🥛',
    priority: 'high',
    time: '2 saat önce'
  },
  {
    id: 2,
    type: 'weather',
    title: 'Yağmur Geliyor',
    message: 'Yarın yağmur var, şemsiye almayı unutmayın',
    icon: '☔',
    priority: 'medium',
    time: '5 saat önce'
  },
  {
    id: 3,
    type: 'discount',
    title: 'Öğrenci İndirimi',
    message: 'Sevdiğiniz kahve markasında %20 indirim',
    icon: '☕',
    priority: 'low',
    time: '1 gün önce'
  }
];

// Mock lifestyle data - Mobil versiyondan aynı
const lifestyleData = {
  student: {
    greeting: 'Merhaba Öğrenci!',
    todayTip: 'Bugün sınav var, enerji içeceği önerilerimize göz at',
    quickActions: ['📚 Ders Malzemeleri', '☕ Enerji İçecekleri', '🍕 Hızlı Yemek', '📱 Teknoloji']
  },
  athlete: {
    greeting: 'Merhaba Sporcu!',
    todayTip: 'Antrenman sonrası protein alımını unutma',
    quickActions: ['💪 Protein Ürünleri', '🏃‍♂️ Spor Ekipmanları', '🥗 Sağlıklı Beslenme', '⌚ Fitness Takip']
  },
  family: {
    greeting: 'Merhaba Aile!',
    todayTip: 'Bu hafta çocuk ürünlerinde kampanya var',
    quickActions: ['👶 Çocuk Ürünleri', '🏠 Ev İhtiyaçları', '🛒 Toplu Alışveriş', '🚗 Aile Araçları']
  },
  minimalist: {
    greeting: 'Merhaba Minimalist!',
    todayTip: 'Kaliteli ve sürdürülebilir ürünler seni bekliyor',
    quickActions: ['🌿 Sürdürülebilir', '✨ Kaliteli Ürünler', '📦 Minimal Paket', '♻️ Geri Dönüşüm']
  },
  traveler: {
    greeting: 'Merhaba Gezgin!',
    todayTip: 'Yeni seyahat ekipmanları geldi, incele',
    quickActions: ['✈️ Seyahat Ekipmanları', '🎒 Çanta & Bavul', '📱 Mobil Aksesuarlar', '🗺️ Rehberler']
  }
};

// Mock quick stats - Mobil versiyondan aynı
const quickStats = {
  monthlySpending: 2450,
  savedMoney: 380,
  carbonFootprint: 12.5,
  timesSaved: 8
};

export default function DashboardPage() {
  const [currentLifestyle, setCurrentLifestyle] = useState('student'); // Bu kullanıcı context'inden gelecek
  const [notifications, setNotifications] = useState(mockNotifications);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Her dakika güncelle

    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Günaydın';
    if (hour < 18) return 'İyi Günler';
    return 'İyi Akşamlar';
  };

  const lifestyle = lifestyleData[currentLifestyle] || lifestyleData.student;

  const handleQuickAction = (action) => {
    alert(`${action} bölümüne yönlendiriliyorsunuz...`);
  };

  const handleNotificationPress = (notification) => {
    alert(`${notification.title}: ${notification.message}`);
  };

  const navigateToModule = (module) => {
    switch (module) {
      case 'Market':
        window.location.href = '/market';
        break;
      case 'Kiralama':
        window.location.href = '/rental';
        break;
      case 'Ayarlar':
        window.location.href = '/profile';
        break;
      default:
        alert(`${module} modülü yakında eklenecek.`);
    }
  };

  const renderNotificationCard = (notification) => (
    <div
      key={notification.id}
      onClick={() => handleNotificationPress(notification)}
      style={{
        ...styles.notificationCard,
        ...(notification.priority === 'high' ? styles.highPriorityCard : {})
      }}
    >
      <div style={styles.notificationHeader}>
        <span style={styles.notificationIcon}>{notification.icon}</span>
        <div style={styles.notificationContent}>
          <h4 style={styles.notificationTitle}>{notification.title}</h4>
          <p style={styles.notificationMessage}>{notification.message}</p>
        </div>
        <span style={styles.notificationTime}>{notification.time}</span>
      </div>
    </div>
  );

  const renderQuickAction = (action, index) => (
    <div
      key={index}
      onClick={() => handleQuickAction(action)}
      style={styles.quickActionCard}
    >
      <span style={styles.quickActionText}>{action}</span>
    </div>
  );

  const renderModuleCard = (title, icon, description, onPress) => (
    <div
      onClick={onPress}
      style={styles.moduleCard}
    >
      <span style={styles.moduleIcon}>{icon}</span>
      <h4 style={styles.moduleTitle}>{title}</h4>
      <p style={styles.moduleDescription}>{description}</p>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.scrollContainer}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h2 style={styles.greeting}>{getGreeting()}</h2>
            <h1 style={styles.lifestyleGreeting}>{lifestyle.greeting}</h1>
          </div>
          <div style={styles.profileButton}>
            <span style={styles.profileIcon}>👤</span>
          </div>
        </div>

        {/* Today's Tip */}
        <div style={styles.tipCard}>
          <div style={styles.tipContent}>
            <span style={styles.tipIcon}>💡</span>
            <span style={styles.tipText}>{lifestyle.todayTip}</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={styles.statsContainer}>
          <h3 style={styles.sectionTitle}>Bu Ay</h3>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <h4 style={styles.statValue}>₺{quickStats.monthlySpending}</h4>
              <p style={styles.statLabel}>Harcama</p>
            </div>
            <div style={styles.statCard}>
              <h4 style={styles.statValue}>₺{quickStats.savedMoney}</h4>
              <p style={styles.statLabel}>Tasarruf</p>
            </div>
            <div style={styles.statCard}>
              <h4 style={styles.statValue}>{quickStats.carbonFootprint}kg</h4>
              <p style={styles.statLabel}>CO₂</p>
            </div>
            <div style={styles.statCard}>
              <h4 style={styles.statValue}>{quickStats.timesSaved}h</h4>
              <p style={styles.statLabel}>Zaman</p>
            </div>
          </div>
        </div>

        {/* Predictive Notifications */}
        <div style={styles.notificationsContainer}>
          <h3 style={styles.sectionTitle}>Akıllı Bildirimler</h3>
          {notifications.map(renderNotificationCard)}
        </div>

        {/* Quick Actions */}
        <div style={styles.quickActionsContainer}>
          <h3 style={styles.sectionTitle}>Hızlı Erişim</h3>
          <div style={styles.quickActionsGrid}>
            {lifestyle.quickActions.map(renderQuickAction)}
          </div>
        </div>

        {/* Main Modules */}
        <div style={styles.modulesContainer}>
          <h3 style={styles.sectionTitle}>Ana Modüller</h3>
          <div style={styles.modulesGrid}>
            {renderModuleCard(
              'Market',
              '🛒',
              'Akıllı alışveriş ve otomatik listeler',
              () => navigateToModule('Market')
            )}
            {renderModuleCard(
              'Kiralama',
              '🚗',
              'Araç ve ekipman kiralama',
              () => navigateToModule('Kiralama')
            )}
            {renderModuleCard(
              'Yakıt Takip',
              '⛽',
              'Enerji tüketimi ve maliyet analizi',
              () => navigateToModule('Yakıt')
            )}
            {renderModuleCard(
              'Ev Envanteri',
              '🏠',
              'Dijital envanter yönetimi',
              () => navigateToModule('Envanter')
            )}
            {renderModuleCard(
              'Analitikler',
              '📊',
              'Yaşam ve finans analizleri',
              () => navigateToModule('Analitik')
            )}
            {renderModuleCard(
              'Ayarlar',
              '⚙️',
              'Kişiselleştirme ve tercihler',
              () => navigateToModule('Ayarlar')
            )}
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
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.h3,
    color: colors.textSecondary,
  },
  lifestyleGreeting: {
    ...typography.h1,
    color: colors.text,
    marginTop: spacing.xs,
  },
  profileButton: {
    width: '40px',
    height: '40px',
    borderRadius: '20px',
    backgroundColor: colors.surface,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: shadows.sm,
  },
  profileIcon: {
    fontSize: '20px',
  },
  tipCard: {
    backgroundColor: colors.primary + '10',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderLeft: `4px solid ${colors.primary}`,
  },
  tipContent: {
    display: 'flex',
    alignItems: 'center',
  },
  tipIcon: {
    fontSize: '24px',
    marginRight: spacing.md,
  },
  tipText: {
    ...typography.body,
    color: colors.text,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  statsContainer: {
    marginBottom: spacing.lg,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: spacing.md,
  },
  statCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    textAlign: 'center',
    boxShadow: shadows.sm,
  },
  statValue: {
    ...typography.h3,
    color: colors.primary,
    fontWeight: 'bold',
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  notificationsContainer: {
    marginBottom: spacing.lg,
  },
  notificationCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    boxShadow: shadows.sm,
    cursor: 'pointer',
  },
  highPriorityCard: {
    borderLeft: `4px solid ${colors.warning}`,
  },
  notificationHeader: {
    display: 'flex',
    alignItems: 'flex-start',
  },
  notificationIcon: {
    fontSize: '20px',
    marginRight: spacing.sm,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  notificationMessage: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  notificationTime: {
    ...typography.caption,
    color: colors.textLight,
  },
  quickActionsContainer: {
    marginBottom: spacing.lg,
  },
  quickActionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: spacing.sm,
  },
  quickActionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    textAlign: 'center',
    boxShadow: shadows.sm,
    cursor: 'pointer',
  },
  quickActionText: {
    ...typography.bodySmall,
    color: colors.text,
  },
  modulesContainer: {
    marginBottom: spacing.lg,
  },
  modulesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: spacing.md,
  },
  moduleCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    textAlign: 'center',
    boxShadow: shadows.md,
    cursor: 'pointer',
  },
  moduleIcon: {
    fontSize: '32px',
    display: 'block',
    marginBottom: spacing.sm,
  },
  moduleTitle: {
    ...typography.h4,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  moduleDescription: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: '16px',
  },
};
