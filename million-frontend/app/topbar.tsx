'use client';
import { useI18n } from './providers';
import ThemeToggle from '@/components/ThemeToggle';
import LocaleToggle from '@/components/LocaleToggle';

export default function ClientNav(){
  const { t } = useI18n();
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">MILLION</div>
        <nav className="nav-links">
          <a href="/">{t('nav_for_sale')}</a>
          <a href="#" aria-disabled>{t('nav_new')}</a>
          <a href="#" aria-disabled>{t('nav_transactions')}</a>
        </nav>
        <div style={{display:'flex', gap:8}}>
          <LocaleToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
