'use client';
import { useTheme } from '@/app/providers';

export default function ThemeToggle(){
  const { theme, toggle, ready } = useTheme();
  if (!ready) return null;
  return (
    <button onClick={toggle} title="Toggle theme"
      style={{padding:'8px 10px', borderRadius:10, border:'1px solid var(--border)', background:'var(--bg)', color:'var(--fg)'}}>
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}
