import { ArrowTopRightIcon, GitHubLogoIcon } from '@radix-ui/react-icons';
import { useTranslation } from 'react-i18next';
import projects from './projects.json';

export function ProjectsSection() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="site-projects">
      <h2 id="site-projects" className="menu-section-title">{t('menu.projects')}</h2>
      <ul className="space-y-3">
        {projects.map(({ title, logo, github, livedemo }) => (
          <li key={github} className="rounded-2xl border border-white/15 bg-white/5 p-4">
            <div className="mb-4 flex items-center gap-3">
              <img src={`${import.meta.env.BASE_URL}${logo}`} alt="" width={40} height={40} className="shrink-0 object-contain" />
              <h3 className="text-xl leading-tight font-semibold">{title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <a className="menu-link" href={github}>
                <GitHubLogoIcon aria-hidden="true" />
                GitHub
              </a>
              <a className="menu-link menu-link-primary" href={livedemo}>
                {t('menu.liveDemo')}
                <ArrowTopRightIcon aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
