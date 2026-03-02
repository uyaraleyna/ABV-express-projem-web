'use client';

import React, { useState } from 'react';
import { colors, spacing, typography, borderRadius, shadows } from '../styles/globalStyles';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidPassword = (password) => {
    return password.length >= 6;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    const { firstName, lastName, email, password, confirmPassword, phone } = formData;

    if (!firstName || !lastName || !email || !password || !confirmPassword || !phone) {
      alert('Lütfen tüm alanları doldurun.');
      return false;
    }

    if (!isValidEmail(email)) {
      alert('Geçerli bir e-posta adresi girin.');
      return false;
    }

    if (!isValidPassword(password)) {
      alert('Şifre en az 6 karakter olmalıdır.');
      return false;
    }

    if (password !== confirmPassword) {
      alert('Şifreler eşleşmiyor.');
      return false;
    }

    if (!acceptTerms) {
      alert('Kullanım koşullarını kabul etmelisiniz.');
      return false;
    }

    return true;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    
    // Simüle edilmiş kayıt işlemi
    setTimeout(() => {
      setLoading(false);
      alert('Hesabınız oluşturuldu! Şimdi yaşam tarzınızı seçebilirsiniz.');
      window.location.href = '/lifestyle-selection';
    }, 2000);
  };

  const navigateToLogin = () => {
    window.location.href = '/login';
  };

  const goBack = () => {
    window.history.back();
  };

  return (
    <div style={styles.container}>
      <div style={styles.scrollContainer}>
        {/* Header */}
        <div style={styles.header}>
          <button onClick={goBack} style={styles.backButton}>
            <span style={styles.backIcon}>←</span>
          </button>
          <h1 style={styles.title}>Hesap Oluştur</h1>
          <p style={styles.subtitle}>
            Akıllı yaşam yolculuğunuza başlayın
          </p>
        </div>

        {/* Registration Form */}
        <div style={styles.formCard}>
          <div style={styles.formBody}>
            {/* Name Fields */}
            <div style={styles.nameRow}>
              <div style={styles.halfWidth}>
                <label style={styles.label}>Ad</label>
                <input
                  type="text"
                  placeholder="Adınız"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={styles.halfWidth}>
                <label style={styles.label}>Soyad</label>
                <input
                  type="text"
                  placeholder="Soyadınız"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            {/* Email Input */}
            <div style={styles.inputContainer}>
              <label style={styles.label}>E-posta</label>
              <input
                type="email"
                placeholder="ornek@email.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                style={styles.input}
              />
            </div>

     
            <div style={styles.inputContainer}>
              <label style={styles.label}>Telefon</label>
              <input
                type="tel"
                placeholder="+90 555 123 45 67"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                style={styles.input}
              />
            </div>

            {/* Password Input */}
            <div style={styles.inputContainer}>
              <label style={styles.label}>Şifre</label>
              <input
                type="password"
                placeholder="En az 6 karakter"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                style={styles.input}
              />
            </div>

            {/* Confirm Password Input */}
            <div style={styles.inputContainer}>
              <label style={styles.label}>Şifre Tekrar</label>
              <input
                type="password"
                placeholder="Şifrenizi tekrar girin"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                style={styles.input}
              />
            </div>

            {/* Terms and Conditions */}
            <div style={styles.termsContainer}>
              <label style={styles.checkboxContainer}>
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  style={styles.checkbox}
                />
                <span style={styles.termsText}>
                  <span style={styles.termsLink}>Kullanım Koşulları</span> ve{' '}
                  <span style={styles.termsLink}>Gizlilik Politikası</span>'nı kabul ediyorum
                </span>
              </label>
            </div>

            {/* Register Button */}
            <button
              onClick={handleRegister}
              disabled={loading}
              style={{
                ...styles.registerButton,
                ...(loading ? styles.buttonDisabled : {})
              }}
            >
              {loading ? 'Hesap Oluşturuluyor...' : 'Hesap Oluştur'}
            </button>

            {/* Divider */}
            <div style={styles.divider}>
              <div style={styles.dividerLine} />
              <span style={styles.dividerText}>veya</span>
              <div style={styles.dividerLine} />
            </div>

            {/* Social Registration */}
            <button style={styles.socialButton}>
              <span style={styles.socialIcon}>🔍</span>
              Google ile Kayıt Ol
            </button>

            <button style={styles.socialButton}>
              <span style={styles.socialIcon}>📱</span>
              Apple ile Kayıt Ol
            </button>
          </div>
        </div>

        {/* Login Link */}
        <div style={styles.loginContainer}>
          <span style={styles.loginText}>Zaten hesabınız var mı? </span>
          <button onClick={navigateToLogin} style={styles.loginLink}>
            Giriş Yap
          </button>
        </div>

        {/* Benefits */}
        <div style={styles.benefitsContainer}>
          <div style={styles.benefitsHeader}>
            <h3 style={styles.benefitsTitle}>Neden Bize Katılmalısınız?</h3>
          </div>
          <div style={styles.benefitsBody}>
            <div style={styles.benefitsList}>
              <div style={styles.benefitItem}>
                <span style={styles.benefitIcon}>🎯</span>
                <span style={styles.benefitText}>Kişiselleştirilmiş yaşam önerileri</span>
              </div>
              <div style={styles.benefitItem}>
                <span style={styles.benefitIcon}>💰</span>
                <span style={styles.benefitText}>Akıllı harcama optimizasyonu</span>
              </div>
              <div style={styles.benefitItem}>
                <span style={styles.benefitIcon}>⏰</span>
                <span style={styles.benefitText}>Zaman tasarrufu sağlayan otomasyonlar</span>
              </div>
              <div style={styles.benefitItem}>
                <span style={styles.benefitIcon}>🌱</span>
                <span style={styles.benefitText}>Sürdürülebilir yaşam desteği</span>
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
    maxWidth: '600px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: spacing.xl,
    marginTop: spacing.md,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    padding: spacing.sm,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  backIcon: {
    fontSize: '24px',
    color: colors.text,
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
  formBody: {
    // Form body styles
  },
  label: {
    ...typography.bodySmall,
    color: colors.text,
    marginBottom: spacing.xs,
    fontWeight: '600',
    display: 'block',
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
  nameRow: {
    display: 'flex',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  termsContainer: {
    marginBottom: spacing.lg,
  },
  checkboxContainer: {
    display: 'flex',
    alignItems: 'flex-start',
    cursor: 'pointer',
  },
  checkbox: {
    marginRight: spacing.sm,
    marginTop: '2px',
  },
  termsText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: '20px',
  },
  termsLink: {
    color: colors.primary,
    fontWeight: '600',
    cursor: 'pointer',
  },
  registerButton: {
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
  loginContainer: {
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  loginText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  loginLink: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  benefitsContainer: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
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
};
