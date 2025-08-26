'use client';

import React from 'react';
import { useI18n } from '@/app/providers';

export type FiltersState = {
  name: string;
  address: string;
  minPrice?: number;
  maxPrice?: number;
};

export default function Filters({
  onApply, initial
}: { onApply: (f: FiltersState) => void; initial?: FiltersState }) {
  const { t } = useI18n();
  const [name, setName] = React.useState(initial?.name ?? '');
  const [address, setAddress] = React.useState(initial?.address ?? '');
  const [minPrice, setMinPrice] = React.useState<number | undefined>(initial?.minPrice);
  const [maxPrice, setMaxPrice] = React.useState<number | undefined>(initial?.maxPrice);
  const [loading, setLoading] = React.useState(false);

  const apply = React.useCallback(async () => {
    setLoading(true);
    try { onApply({ name, address, minPrice, maxPrice }); }
    finally { setLoading(false); }
  }, [name, address, minPrice, maxPrice, onApply]);

  return (
    <div className="filters-bar" role="search">
      <input placeholder={t('filters_name')} value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder={t('filters_address')} value={address} onChange={e=>setAddress(e.target.value)} />
      <input type="number" placeholder={t('filters_min')} value={minPrice ?? ''} onChange={e=>setMinPrice(e.target.value ? Number(e.target.value) : undefined)} />
      <input type="number" placeholder={t('filters_max')} value={maxPrice ?? ''} onChange={e=>setMaxPrice(e.target.value ? Number(e.target.value) : undefined)} />
      <button className="primary" onClick={apply} disabled={loading}>{loading ? t('results_loading') : t('filters_apply')}</button>
    </div>
  );
}
