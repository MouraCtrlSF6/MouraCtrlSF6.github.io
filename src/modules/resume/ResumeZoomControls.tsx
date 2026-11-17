import { MagnifyingGlassIcon, MinusIcon, PlusIcon } from '@radix-ui/react-icons';
import { useTranslation } from 'react-i18next';
import { useControls } from 'react-zoom-pan-pinch';

interface ResumeZoomControlsProps {
  scale: number;
  maxScale: number;
}

export function ResumeZoomControls({ scale, maxScale }: ResumeZoomControlsProps) {
  const { t } = useTranslation();
  const { zoomIn, zoomOut, resetTransform } = useControls();
  const percentage = Math.round(scale * 100);

  return (
    <div
      role="group"
      aria-label={t('resume.zoom')}
      className="order-last flex basis-full items-center justify-center gap-1 sm:order-none sm:basis-auto"
    >
      <button className="control" type="button" aria-label={t('resume.zoomOut')} disabled={scale <= 1} onClick={() => zoomOut(0.2)}>
        <MinusIcon aria-hidden="true" />
      </button>
      <button
        className="control min-w-20 justify-center gap-1 tabular-nums"
        type="button"
        aria-label={t('resume.zoomReset', { percentage })}
        onClick={() => resetTransform()}
      >
        <MagnifyingGlassIcon aria-hidden="true" />
        {percentage}%
      </button>
      <button className="control" type="button" aria-label={t('resume.zoomIn')} disabled={scale >= maxScale} onClick={() => zoomIn(0.2)}>
        <PlusIcon aria-hidden="true" />
      </button>
    </div>
  );
}
