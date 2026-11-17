import { ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons';
import { useTranslation } from 'react-i18next';

interface ResumeNavigationProps {
  pageIndex: number;
  pageCount: number;
  onPrevious: () => void;
  onNext: () => void;
}

export function ResumeNavigation({
  pageIndex,
  pageCount,
  onPrevious,
  onNext,
}: ResumeNavigationProps) {
  const { t } = useTranslation();
  const firstPage = pageIndex + 1;
  const lastPage = Math.min(firstPage + 1, pageCount);
  const pageLabel = firstPage === lastPage
    ? t('resume.page', { page: firstPage, total: pageCount })
    : t('resume.spread', { first: firstPage, last: lastPage, total: pageCount });

  return (
    <nav aria-label={t('resume.navigation')} className="flex flex-1 items-center justify-between gap-1 sm:gap-3">
      <button className="control gap-1.5" type="button" disabled={pageIndex === 0} onClick={onPrevious}>
        <ArrowLeftIcon aria-hidden="true" className="shrink-0" />
        {t('resume.previous')}
      </button>
      <p aria-live="polite" className="text-center text-xs tabular-nums sm:text-sm">
        {pageLabel}
      </p>
      <button
        className="control gap-1.5"
        type="button"
        disabled={lastPage === pageCount}
        onClick={onNext}
      >
        {t('resume.next')}
        <ArrowRightIcon aria-hidden="true" className="shrink-0" />
      </button>
    </nav>
  );
}
