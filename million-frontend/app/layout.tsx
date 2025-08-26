export const metadata = { title: 'Million Properties', description: 'Property listings' };

import './globals.css';
import Providers from './providers';
import ClientNav from './topbar';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <ClientNav />
          <main className="container">{children}</main>
          <footer className="footer container">© {new Date().getFullYear()} Million — Leonardo David Burbano Prueba Tecnica FullStack developer</footer>
        </Providers>
      </body>
    </html>
  );
}
