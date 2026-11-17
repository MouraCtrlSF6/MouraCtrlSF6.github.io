import { useTranslation } from 'react-i18next';
import { resumeFiles } from '../modules/resume/resumeFiles';
import { ResumeViewer } from '../modules/resume/ResumeViewer';
import { SiteMenu } from '../modules/site-menu/SiteMenu';
import { resolveLanguage } from './i18n';
import { LanguageSelect } from './LanguageSelect';

export function App() {
  const { t, i18n } = useTranslation();
  const language = resolveLanguage(i18n.resolvedLanguage);

  return (
    <>
      <SiteMenu />
      <LanguageSelect />
      <main aria-label={t('resume.title')} className="resume-layout">
        <ResumeViewer key={language} file={resumeFiles[language]} />
      </main>
    </>
  );
}
