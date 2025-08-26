'use client';
import { useI18n } from '@/app/providers';

export default function LocaleToggle(){
  const { lang, setLang, ready } = useI18n();
  if (!ready) return null;
  const next = lang === 'en' ? 'ES' : 'EN';
  return (
    <button onClick={()=>setLang(lang==='en'?'es':'en')} title="Language"
      style={{padding:'8px 10px', borderRadius:10, border:'1px solid var(--border)', background:'var(--bg)', color:'var(--fg)'}}>
      {next}
    </button>
  );
}
