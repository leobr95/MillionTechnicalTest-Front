'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { fetchProperty } from '@/lib/api';
import { money } from '@/lib/util';
import { useI18n } from '@/app/providers';
import type { PropertyDto } from '@/lib/types';

export default function PropertyDetail() {
  const { t } = useI18n();

  // ✅ obtiene params en cliente (sin warnings)
  const params = useParams(); // Readonly<Record<string, string | string[]>>
  const raw = params?.id as string | string[];
  const id = Array.isArray(raw) ? raw[0] : raw;

  const [p, setP] = React.useState<PropertyDto | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let on = true;
    (async () => {
      try { const data = await fetchProperty(id); if (on) setP(data); }
      finally { if (on) setLoading(false); }
    })();
    return () => { on = false; };
  }, [id]);

  if (loading) return <div className="skeleton" style={{marginTop:16}} aria-hidden="true" />;
  if (!p) return <div style={{marginTop:16}}>Not found</div>;

  return (
    <article className="card" style={{marginTop:16}}>
      <img src={p.imageUrl} alt={p.name} />
      <div className="card-body">
        <div className="card-line"><div><span className="badge-dot" />{t('for_sale')}</div><div className="price">{money(p.priceProperty)}</div></div>
        <h1 className="addr">{p.name}</h1>
        <div className="meta"><strong>{t('address')}:</strong> {p.addressProperty}</div>
        <div className="meta"><strong>{t('owner')}:</strong> {p.idOwner}</div>
        <a href="/" style={{marginTop:12, textDecoration:'none'}}>{t('back')}</a>
      </div>
    </article>
  );
}
