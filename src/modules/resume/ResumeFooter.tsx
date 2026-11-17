import { DownloadIcon } from '@radix-ui/react-icons';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { ResumeFile } from './resumeFiles';

interface ResumeFooterProps {
  file: ResumeFile;
  children?: ReactNode;
}

export function ResumeFooter({ file, children }: ResumeFooterProps) {
  const { t } = useTranslation();

  return (
    <footer className="resume-footer">
      <div className="mx-auto flex max-w-[880px] flex-wrap items-center justify-end gap-2 sm:flex-nowrap sm:gap-4">
        {children}
        <a className="control justify-center gap-2" href={file.url} download={file.name}>
          <DownloadIcon aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">{t('resume.download')}</span>
        </a>
      </div>
    </footer>
  );
}
