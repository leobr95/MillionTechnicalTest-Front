'use client';

import React from 'react';
import Filters, { FiltersState } from '@/components/Filters';
import PropertyCard from '@/components/PropertyCard';
import Pagination from '@/components/Pagination';
import SkeletonCard from '@/components/SkeletonCard';
import { fetchProperties } from '@/lib/api';
import type { PropertyDto } from '@/lib/types';
import { useI18n } from './providers';

type Data = { items: PropertyDto[]; total: number; page: number; pageSize: number };

export default function Page() {
  const { t } = useI18n();
  const [data, setData] = React.useState<Data>({ items: [], total: 0, page: 1, pageSize: 12 });
  const [loading, setLoading] = React.useState(true);
  const [filters, setFilters] = React.useState<FiltersState>({ name: '', address: '' });

  const load = React.useCallback(async (page = 1, f = filters) => {
    setLoading(true);
    try {
      const res = await fetchProperties({ ...f, page, pageSize: 12 });
      setData(res);
    } catch (e) {
      console.error(e);
      setData(d => ({ ...d, items: [], total: 0, page }));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  React.useEffect(() => { load(1); }, []);

  return (
    <>
      <h1 style={{marginTop:8}}>{t('nav_for_sale')}</h1>
      <Filters
        initial={filters}
        onApply={(f) => { setFilters(f); load(1, f); }}
      />
      <div aria-live="polite" style={{color:'var(--muted)', marginBottom:10}}>
        {loading ? t('results_loading') : `${data.total} ${t('results_suffix')}`}
      </div>

      <section className="grid">
        {loading && Array.from({length: 4}).map((_,i)=><SkeletonCard key={i} />)}
        {!loading && data.items.map(p => <PropertyCard key={p.id} p={p} />)}
      </section>

      <Pagination page={data.page} pageSize={data.pageSize} total={data.total}
        onChange={(p) => load(p)} />
    </>
  );
}
