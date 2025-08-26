'use client';
import React from 'react';

// THEME
type Theme = 'light'|'dark';
type ThemeCtx = { theme: Theme; toggle: () => void; setTheme: (t:Theme)=>void; ready: boolean; };
const ThemeContext = React.createContext<ThemeCtx>({ theme:'light', toggle:()=>{}, setTheme:()=>{}, ready:false });
export const useTheme = () => React.useContext(ThemeContext);

// I18N
export type Lang = 'en'|'es';
type I18nCtx = { lang: Lang; setLang: (l:Lang)=>void; t: (k:string)=>string; ready: boolean; };
const I18nContext = React.createContext<I18nCtx>({ lang:'en', setLang:()=>{}, t:k=>k, ready:false });
export const useI18n = () => React.useContext(I18nContext);

// Diccionario
const dict: Record<Lang, Record<string,string>> = {
  en: {
    nav_for_sale: 'FOR SALE',
    nav_new: 'NEW DEVELOPMENTS',
    nav_transactions: 'TRANSACTIONS',
    filters_apply: 'Apply',
    filters_name: 'Search by name',
    filters_address: 'Search by address',
    filters_min: 'Min price',
    filters_max: 'Max price',
    for_sale: 'For Sale',
    results_loading: 'Loading results…',
    results_suffix: 'results',
    owner: 'Owner',
    view: 'View',
    back: '← Back to listings',
    page: 'Page',
    prev: 'Prev',
    next: 'Next',
    address: 'Address'
  },
  es: {
    nav_for_sale: 'EN VENTA',
    nav_new: 'NUEVOS DESARROLLOS',
    nav_transactions: 'TRANSACCIONES',
    filters_apply: 'Aplicar',
    filters_name: 'Buscar por nombre',
    filters_address: 'Buscar por dirección',
    filters_min: 'Precio mínimo',
    filters_max: 'Precio máximo',
    for_sale: 'En venta',
    results_loading: 'Cargando resultados…',
    results_suffix: 'resultados',
    owner: 'Propietario',
    view: 'Ver',
    back: '← Volver al listado',
    page: 'Página',
    prev: 'Anterior',
    next: 'Siguiente',
    address: 'Dirección'
  }
};

export default function Providers({ children }: { children: React.ReactNode }) {
  // Theme
  const [theme, setTheme] = React.useState<Theme>('light');
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    const saved = (typeof window !== 'undefined' && localStorage.getItem('theme')) as Theme | null;
    if (saved) setTheme(saved);
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');
    setMounted(true);
  }, []);
  React.useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme, mounted]);
  const themeCtx: ThemeCtx = { theme, toggle:()=>setTheme(theme==='dark'?'light':'dark'), setTheme, ready: mounted };

  // I18n
  const [lang, setLang] = React.useState<Lang>('en');
  React.useEffect(() => {
    const saved = (typeof window !== 'undefined' && localStorage.getItem('lang')) as Lang | null;
    setLang(saved ?? 'en');
    setMounted(true);
  }, []);
  React.useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('lang', lang);
  }, [lang, mounted]);
  const t = React.useCallback((k:string) => dict[lang][k] ?? k, [lang]);
  const i18nCtx: I18nCtx = { lang, setLang, t, ready: mounted };

  return (
    <ThemeContext.Provider value={themeCtx}>
      <I18nContext.Provider value={i18nCtx}>
        {children}
      </I18nContext.Provider>
    </ThemeContext.Provider>
  );
}
