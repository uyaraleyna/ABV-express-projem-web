import "./globals.css";

export const metadata = {
  title: "ABV Express - Yaşam Yönetim Sistemi",
  description: "Akıllı yaşam asistanınızla tanışın. Market alışverişi, araç kiralama, yakıt takibi ve daha fazlası.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        {children}
      </body>
    </html>
  );
}
