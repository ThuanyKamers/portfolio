import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en';

// O inglês vai junto com o site; os outros idiomas só são baixados quando alguém escolhe
const LOADERS: Record<string, () => Promise<{ default: Record<string, unknown> }>> = {
  PT: () => import('./locales/pt'),
  ES: () => import('./locales/es'),
  DE: () => import('./locales/de'),
  FR: () => import('./locales/fr'),
};

// Cada idioma tem o seu endereço (/pt/, /de/...), para o Google mostrar a página certa em cada busca.
// O inglês fica na raiz, que é o link do currículo.
const BASE = import.meta.env.BASE_URL;
const languageFromPath = () => {
  const first = location.pathname.slice(BASE.length).split('/')[0].toUpperCase();
  return first in LOADERS ? first : 'EN';
};
const pathFor = (lng: string) => (lng === 'EN' ? BASE : `${BASE}${lng.toLowerCase()}/`);

i18n
  .use(LanguageDetector)
  .use({
    type: 'backend' as const,
    read(lng: string, _ns: string, done: (err: unknown, data?: Record<string, unknown>) => void) {
      const load = LOADERS[lng];
      if (!load) return done(null, {});
      load().then((m) => done(null, m.default)).catch((err) => done(err));
    },
  })
  .use(initReactI18next)
  .init({
    resources: { EN: { translation: en } },
    partialBundledLanguages: true,
    lng: languageFromPath(),
    fallbackLng: "EN",
    interpolation: { escapeValue: false },
    // Enquanto um idioma carrega, o site continua no anterior em vez de sumir
    react: { useSuspense: false },
  });

// Mantém o atributo lang do <html> igual ao idioma escolhido (leitores de tela e tradutores usam ele)
const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng.slice(0, 2).toLowerCase();
};
syncHtmlLang(i18n.language);
i18n.on('languageChanged', syncHtmlLang);

// Ao trocar de idioma, o endereço, o título e a descrição acompanham, então o link copiado abre no mesmo idioma
const syncUrlAndHead = () => {
  const lng = i18n.language.slice(0, 2).toUpperCase();
  const path = pathFor(lng);
  if (location.pathname !== path) history.replaceState(history.state, '', path + location.search + location.hash);
  // Espera o idioma terminar de carregar para não trocar o título pelo do inglês no meio do caminho
  if (!i18n.hasResourceBundle(i18n.language, 'translation')) return;
  document.title = i18n.t('seo.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.t('seo.description'));
};
i18n.on('languageChanged', syncUrlAndHead);
i18n.on('loaded', syncUrlAndHead);

export default i18n;
