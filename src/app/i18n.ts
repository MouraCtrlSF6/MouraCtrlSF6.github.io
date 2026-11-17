import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

export type Language = 'en' | 'pt';

export function resolveLanguage(value?: string | null): Language {
  return value === 'pt' ? 'pt' : 'en';
}

function readLanguage(): Language {
  return resolveLanguage(new URLSearchParams(window.location.search).get('lang'));
}

async function loadLocale(language: Language) {
  const response = await fetch(`${import.meta.env.BASE_URL}locales/${language}/locales.json`);

  if (!response.ok) throw new Error(`Unable to load locale: ${language}`);

  return response.json();
}

export async function initializeLocalization() {
  const [english, portuguese] = await Promise.all([loadLocale('en'), loadLocale('pt')]);

  await i18next.use(initReactI18next).init({
    lng: readLanguage(),
    fallbackLng: 'en',
    supportedLngs: ['en', 'pt'],
    resources: {
      en: { translation: english },
      pt: { translation: portuguese },
    },
    interpolation: { escapeValue: false },
  });

  function updateDocumentLanguage() {
    document.documentElement.lang = resolveLanguage(i18next.resolvedLanguage);
    document.title = i18next.t('site.title');
  }

  updateDocumentLanguage();
  i18next.on('languageChanged', updateDocumentLanguage);
  window.addEventListener('popstate', () => void i18next.changeLanguage(readLanguage()));
}

export function selectLanguage(language: Language) {
  const url = new URL(window.location.href);

  url.searchParams.set('lang', language);
  window.history.pushState(window.history.state, '', url);
  void i18next.changeLanguage(language);
}
