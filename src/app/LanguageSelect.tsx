import { GlobeIcon } from '@radix-ui/react-icons';
import { useTranslation } from 'react-i18next';
import { Select } from '../components/select/Select';
import { resolveLanguage, selectLanguage } from './i18n';

const baseUrl = import.meta.env.BASE_URL;
const options = [
  {
    value: 'en',
    label: 'English',
    lang: 'en',
    icon: <img src={`${baseUrl}flags/us.png`} alt="" width={24} height={16} className="h-4 w-6 rounded-sm object-cover" />,
  },
  {
    value: 'pt',
    label: 'Português',
    lang: 'pt',
    icon: <img src={`${baseUrl}flags/br.png`} alt="" width={24} height={16} className="h-4 w-6 rounded-sm object-cover" />,
  },
] as const;

export function LanguageSelect() {
  const { t, i18n } = useTranslation();
  const language = resolveLanguage(i18n.resolvedLanguage);
  const label = language === 'pt' ? options[1].label : options[0].label;

  return (
    <Select
      className="fixed right-2 top-2 z-20 size-12 text-stone-900"
      label={t('site.language', { language: label })}
      value={language}
      options={options}
      onValueChange={selectLanguage}
      triggerContent={<GlobeIcon className="size-7" aria-hidden="true" />}
    />
  );
}
