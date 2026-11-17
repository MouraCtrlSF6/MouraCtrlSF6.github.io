import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Document, pdfjs } from 'react-pdf';
import { Spinner } from '../../components/spinner/Spinner';
import { ResumeBook } from './ResumeBook';
import { ResumeFooter } from './ResumeFooter';
import { renderResumePage } from './renderResumePage';
import type { ResumeFile } from './resumeFiles';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

interface ResumeViewerProps {
  file: ResumeFile;
}

interface DocumentLayout {
  pages: string[];
  aspectRatio: number;
}

export function ResumeViewer({ file }: ResumeViewerProps) {
  const { t } = useTranslation();
  const [layout, setLayout] = useState<DocumentLayout>();
  const [renderFailed, setRenderFailed] = useState(false);

  async function loadLayout(pdf: pdfjs.PDFDocumentProxy) {
    try {
      const firstPage = await pdf.getPage(1);
      const viewport = firstPage.getViewport({ scale: 1 });
      const pages = await Promise.all(
        Array.from({ length: pdf.numPages }, (_, index) => renderResumePage(pdf, index + 1)),
      );

      setLayout({
        pages,
        aspectRatio: viewport.width / viewport.height,
      });
    } catch {
      setRenderFailed(true);
    }
  }

  const errorMessage = (
    <p role="alert">{t('resume.error')}</p>
  );
  const loadingIndicator = (
    <div className="pointer-events-none fixed inset-0 grid place-items-center">
      <Spinner label={t('resume.loading')} />
    </div>
  );

  return (
    <>
      <Document
        file={file.url}
        loading={loadingIndicator}
        error={errorMessage}
        onLoadSuccess={loadLayout}
      >
        {renderFailed && errorMessage}
        {!layout && !renderFailed && loadingIndicator}
        {layout && <ResumeBook pages={layout.pages} aspectRatio={layout.aspectRatio} file={file} />}
      </Document>
      {!layout && <ResumeFooter file={file} />}
    </>
  );
}
