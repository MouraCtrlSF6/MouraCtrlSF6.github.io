import portugueseUrl from '../../../docs/Currículo.pdf?url';
import englishUrl from '../../../docs/Resume.pdf?url';

export interface ResumeFile {
  url: string;
  name: string;
}

export const resumeFiles = {
  en: { url: englishUrl, name: 'Resume.pdf' },
  pt: { url: portugueseUrl, name: 'Currículo.pdf' },
} satisfies Record<'en' | 'pt', ResumeFile>;
