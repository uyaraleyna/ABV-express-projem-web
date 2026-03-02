'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // Ana sayfaya gelenleri login sayfasına yönlendir
    window.location.href = '/login';
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#ffffff'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>🧠</div>
        <h1 style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: '#1e293b',
          marginBottom: '8px' 
        }}>
          ABV Express
        </h1>
        <p style={{ 
          fontSize: '16px', 
          color: '#64748b' 
        }}>
          Yönlendiriliyor...
        </p>
      </div>
    </div>
  );
}
