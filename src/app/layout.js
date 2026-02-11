import './globals.css';

export const metadata = {
  title: 'SUAR — Preparação para Entrevistas',
  description: 'Simulador de entrevistas e inteligência do mercado de trabalho português.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-PT">
      <body className="noise-overlay">
        <div className="atmospheric-bg" />
        <div style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
