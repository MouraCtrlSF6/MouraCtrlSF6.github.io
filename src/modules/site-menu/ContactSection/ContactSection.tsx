import { EnvelopeClosedIcon, InstagramLogoIcon, LinkedInLogoIcon, Link2Icon } from '@radix-ui/react-icons';
import { useTranslation } from 'react-i18next';
import contacts from './contacts.json';

const contactIcons = new Map([
  ['email', EnvelopeClosedIcon],
  ['linkedin', LinkedInLogoIcon],
  ['instagram', InstagramLogoIcon],
]);

export function ContactSection() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="site-contact">
      <h2 id="site-contact" className="menu-section-title">{t('menu.contact')}</h2>
      <ul className="flex flex-wrap gap-2">
        {contacts.map(({ label, href, icon }) => {
          const Icon = contactIcons.get(icon) ?? Link2Icon;

          return (
            <li key={href}>
              <a className="menu-link" href={href}>
                <Icon aria-hidden="true" />
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
