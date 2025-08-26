'use client';
import { useI18n } from '@/app/providers';

export default function Pagination({
  page, pageSize, total, onChange
}: { page: number; pageSize: number; total: number; onChange: (p: number) => void; }) {
  const { t } = useI18n();
  const maxPage = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="pagination" role="navigation" aria-label="Pagination">
      <button onClick={()=>onChange(Math.max(1, page-1))} disabled={page<=1}>{t('prev')}</button>
      <div>{t('page')} {page} / {maxPage}</div>
      <button onClick={()=>onChange(Math.min(maxPage, page+1))} disabled={page>=maxPage}>{t('next')}</button>
    </div>
  );
}
