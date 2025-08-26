import Link from 'next/link';
import type { PropertyDto } from '@/lib/types';
import { money } from '@/lib/util';
import { useI18n } from '@/app/providers';

export default function PropertyCard({ p }: { p: PropertyDto }) {
  const { t } = useI18n();
  return (
    <article className="card horz">
      <img src={p.imageUrl} alt={p.name} loading="lazy" />
      <div className="card-body">
        <div className="card-line">
          <div><span className="badge-dot" />{t('for_sale')}</div>
          <div className="price">{money(p.priceProperty)}</div>
        </div>
        <h3 className="addr">{p.name}</h3>
        <div className="meta">{p.addressProperty}</div>
        <div className="card-line">
          <div className="meta">{t('owner')}: {p.idOwner}</div>
          <Link className="primary" href={`/properties/${p.id}`} style={{textDecoration:'none', padding:'8px 12px', borderRadius:10, border:'1px solid var(--fg)', color:'var(--fg)'}}>{t('view')}</Link>
        </div>
      </div>
    </article>
  );
}
