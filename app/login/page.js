'use client';

import React, { useState } from 'react';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/globalStyles';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Lütfen tüm alanları doldurun.');
      return;
    }

    if (!isValidEmail(email)) {
      alert('Geçerli bir e-posta adresi girin.');
      return;
    }

    setLoading(true);
    
    
    setTimeout(() => {
      setLoading(false);
      alert('Giriş yapıldı!');
    
      window.location.href = '/lifestyle-selection';
    }, 1500);
  };

  const navigateToRegister = () => {
    window.location.href = '/register';
  };

  return (
    <div style={styles.container}>
      <div style={styles.scrollContainer}>
        
        <div style={styles.header}>
          <div style={styles.logo}>🧠</div>
          <h1 style={styles.title}>Yaşam Yönetim Sistemi</h1>
          <p style={styles.subtitle}>
            Akıllı yaşam asistanınızla tanışın
          </p>
        </div>

        
        <div style={styles.formCard}>
          <div style={styles.formHeader}>
            <h2 style={styles.formTitle}>Giriş Yap</h2>
          </div>
          <div style={styles.formBody}>
        
            <div style={styles.inputContainer}>
              <label style={styles.label}>E-posta</label>
              <input
                type="email"
                placeholder="ornek@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
              />
            </div>

            
            <div style={styles.inputContainer}>
              <label style={styles.label}>Şifre</label>
              <input
                type="password"
                placeholder="Şifrenizi girin"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
            </div>

          
            <div style={styles.forgotPassword}>
              <button style={styles.forgotPasswordText}>Şifremi Unuttum</button>
            </div>

          
            <button
              onClick={handleLogin}
              disabled={loading}
              style={{
                ...styles.loginButton,
                ...(loading ? styles.buttonDisabled : {})
              }}
            >
              {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
            </button>

          
            <div style={styles.divider}>
              <div style={styles.dividerLine} />
              <span style={styles.dividerText}>veya</span>
              <div style={styles.dividerLine} />
            </div>

            
            <button style={styles.socialButton}>
              <span style={styles.socialIcon}>🔍</span>
              Google ile Giriş Yap
            </button>

            <button style={styles.socialButton}>
              <span style={styles.socialIcon}>📱</span>
              Apple ile Giriş Yap
            </button>
          </div>
        </div>

        
        <div style={styles.registerContainer}>
          <span style={styles.registerText}>Hesabınız yok mu? </span>
          <button onClick={navigateToRegister} style={styles.registerLink}>
            Kayıt Ol
          </button>
        </div>

        
        <div style={styles.featuresContainer}>
          <div style={styles.featuresHeader}>
            <h3 style={styles.featuresTitle}>Platform Özellikleri</h3>
          </div>
          <div style={styles.featuresBody}>
            <div style={styles.featuresList}>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>🛒</span>
                <span style={styles.featureText}>Akıllı Market Alışverişi</span>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>🚗</span>
                <span style={styles.featureText}>Araç & Ekipman Kiralama</span>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>⛽</span>
                <span style={styles.featureText}>Yakıt & Enerji Takibi</span>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>🏠</span>
                <span style={styles.featureText}>Dijital Ev Envanteri</span>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>📊</span>
                <span style={styles.featureText}>Yaşam Analitikleri</span>
              </div>
              <div style={styles.featureItem}>
                <span style={styles.featureIcon}>🔮</span>
                <span style={styles.featureText}>Predictive AI Önerileri</span>
              </div>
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
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  scrollContainer: {
    width: '100%',
    maxWidth: '480px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: spacing.xxl,
    marginTop: spacing.xl,
  },
  logo: {
    fontSize: '64px',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  formCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    boxShadow: shadows.md,
  },
  formHeader: {
    marginBottom: spacing.lg,
  },
  formTitle: {
    ...typography.h2,
    color: colors.text,
    textAlign: 'center',
    margin: 0,
  },
  formBody: {
    
  },
  label: {
    ...typography.bodySmall,
    color: colors.text,
    marginBottom: spacing.xs,
    fontWeight: '600',
    display: 'block',
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  input: {
    width: '100%',
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: '16px',
    backgroundColor: colors.white,
    color: colors.text,
    outline: 'none',
    transition: 'border-color 0.2s ease',
  },
  forgotPassword: {
    textAlign: 'right',
    marginBottom: spacing.lg,
  },
  forgotPasswordText: {
    ...typography.bodySmall,
    color: colors.primary,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  loginButton: {
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    border: 'none',
    color: colors.white,
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: spacing.lg,
    minHeight: '48px',
    transition: 'all 0.2s ease',
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    margin: `${spacing.lg} 0`,
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    backgroundColor: colors.border,
  },
  dividerText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    margin: `0 ${spacing.md}`,
  },
  socialButton: {
    width: '100%',
    backgroundColor: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
    color: colors.text,
    transition: 'all 0.2s ease',
    boxShadow: shadows.sm,
  },
  socialIcon: {
    fontSize: '20px',
    marginRight: spacing.sm,
  },
  registerContainer: {
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  registerText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  registerLink: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  featuresContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    boxShadow: shadows.sm,
  },
  featuresHeader: {
    marginBottom: spacing.md,
  },
  featuresTitle: {
    ...typography.h3,
    color: colors.text,
    textAlign: 'center',
    margin: 0,
  },
  featuresBody: {
    
  },
  featuresList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: spacing.sm,
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: '16px',
    marginRight: spacing.xs,
  },
  featureText: {
    ...typography.bodySmall,
    color: colors.text,
  },
};
