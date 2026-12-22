// Gera uma página por idioma na build: /portfolio/pt/, /portfolio/es/, /portfolio/de/ e /portfolio/fr/.
// Cada uma já vem com o título, a descrição e o texto principal no idioma dela dentro do HTML,
// e todas apontam umas para as outras com hreflang. Assim o Google mostra a versão certa em cada busca.
// O inglês continua na raiz (/portfolio/), que é o link do currículo.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import en from '../src/locales/en';
import pt from '../src/locales/pt';
import es from '../src/locales/es';
import de from '../src/locales/de';
import fr from '../src/locales/fr';

const SITE = 'https://thuanykamers.github.io/portfolio/';

type Dict = Record<string, unknown>;
type Job = { period: string; role: string; company: string; description: string };
type Project = { title: string; description: string; tech: string[]; link: string };

const LANGS = [
  { code: 'en', path: '', locale: 'en_US', name: 'English', dict: en as Dict, noscript: 'This portfolio works best with JavaScript turned on.' },
  { code: 'pt', path: 'pt/', locale: 'pt_BR', name: 'Português', dict: pt as Dict, noscript: 'Este portfólio funciona melhor com o JavaScript ligado.' },
  { code: 'es', path: 'es/', locale: 'es_ES', name: 'Español', dict: es as Dict, noscript: 'Este portafolio funciona mejor con JavaScript activado.' },
  { code: 'de', path: 'de/', locale: 'de_DE', name: 'Deutsch', dict: de as Dict, noscript: 'Dieses Portfolio funktioniert am besten mit aktiviertem JavaScript.' },
  { code: 'fr', path: 'fr/', locale: 'fr_FR', name: 'Français', dict: fr as Dict, noscript: 'Ce portfolio fonctionne mieux avec JavaScript activé.' },
];
type Lang = (typeof LANGS)[number];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Lê uma chave do idioma e cai para o inglês se ela faltar, como o site faz
const get = <T>(lang: Lang, key: string): T => (lang.dict[key] ?? (en as Dict)[key]) as T;
const str = (lang: Lang, key: string) => get<string>(lang, key);

// Experiências de TI ficam com o nome da empresa aqui, igual ao componente WorkExperience
const IT_JOBS = [
  { key: 'sp', company: 'SistemaPET' },
  { key: 'nsc', company: 'NSC Comunicação' },
  { key: 'flex', company: 'Flex Contact Center' },
];

const content = (lang: Lang) => {
  const roles = get<string[]>(lang, 'hero.roles');
  const itJobs = IT_JOBS.map(({ key, company }) => {
    const tasks = get<string[]>(lang, `exp.${key}.tasks`);
    return `<li><h3>${esc(str(lang, `exp.${key}.role`))} · ${esc(company)}</h3><p>${esc(str(lang, `exp.${key}.period`))}</p><ul>${tasks.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></li>`;
  });
  const otherJobs = ['germany', 'portugal', 'brazil'].flatMap((country) =>
    get<Job[]>(lang, `intl.${country}.jobs`).map(
      (j) => `<li><h3>${esc(j.role)} · ${esc(j.company)}</h3><p>${esc(j.period)} · ${esc(str(lang, `intl.${country}`))}</p><p>${esc(j.description)}</p></li>`,
    ),
  );
  const projects = get<Project[]>(lang, 'projects.list').map(
    (p) => `<li><h3><a href="${esc(p.link)}">${esc(p.title)}</a></h3><p>${esc(p.description)}</p><p>${esc(p.tech.join(', '))}</p></li>`,
  );
  const languages = LANGS.map((l) =>
    l === lang ? `<li>${esc(l.name)}</li>` : `<li><a href="${SITE}${l.path}" hreflang="${l.code}" lang="${l.code}">${esc(l.name)}</a></li>`,
  );

  return `<div class="prerender">
      <header>
        <h1>Thuany Paula Kamers</h1>
        <p>${esc(roles.join(' · '))}</p>
        <p>${esc(str(lang, 'hero.description'))}. ${esc(str(lang, 'hero.status'))}.</p>
        <noscript><p>${esc(lang.noscript)}</p></noscript>
        <nav aria-label="${esc(str(lang, 'palette.language'))}"><ul>${languages.join('')}</ul></nav>
      </header>
      <section><h2>${esc(str(lang, 'nav.experience'))}</h2><ul>${[...itJobs, ...otherJobs].join('')}</ul></section>
      <section><h2>${esc(str(lang, 'nav.projects'))}</h2><ul>${projects.join('')}</ul></section>
      <section><h2>${esc(str(lang, 'nav.achievements'))}</h2><p><strong>${esc(str(lang, 'achievements.sw.badge'))} · Startup Weekend Cyber Security 2025</strong></p><p>${esc(str(lang, 'achievements.sw.description'))}</p></section>
      <section><h2>${esc(str(lang, 'nav.contact'))}</h2><ul><li><a href="https://github.com/ThuanyKamers">GitHub</a></li><li><a href="https://www.linkedin.com/in/thuanypaulakamers/">LinkedIn</a></li></ul></section>
    </div>`;
};

// O texto só aparece se o site não carregar em 2 segundos (sem JavaScript, por exemplo).
// Com JavaScript o React troca ele pelo site de verdade antes disso; o Google lê o texto de qualquer jeito.
const STYLE = `<style>
      .prerender { max-width: 720px; margin: 0 auto; padding: 48px 20px; font: 16px/1.6 system-ui, sans-serif; color: #f1f5f9; animation: prerender-in 0.3s 2s both; }
      .prerender h1 { font-size: 32px; } .prerender h2 { margin-top: 32px; font-size: 22px; } .prerender h3 { margin-top: 16px; font-size: 17px; }
      .prerender ul { padding-left: 20px; } .prerender nav ul { display: flex; gap: 16px; list-style: none; padding: 0; }
      .prerender a { color: #22d3ee; }
      @keyframes prerender-in { from { opacity: 0; } to { opacity: 1; } }
    </style>`;

const page = (html: string, lang: Lang) => {
  const url = SITE + lang.path;
  const title = esc(str(lang, 'seo.title'));
  const description = esc(str(lang, 'seo.description'));
  const alternates = [
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${SITE}${l.path}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}" />`,
  ].join('\n    ');
  const ogLocales = [
    `<meta property="og:locale" content="${lang.locale}" />`,
    ...LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${l.locale}" />`),
  ].join('\n    ');

  const out = html
    .replace(/<html lang="[^"]*"/, `<html lang="${lang.code}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${description}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${description}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/<meta property="og:locale" [^>]*>(\s*<meta property="og:locale:alternate" [^>]*>)*/, ogLocales)
    .replace(/<link rel="canonical" [^>]*>/, `<link rel="canonical" href="${url}" />\n    ${alternates}`)
    .replace('</head>', `  ${STYLE}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${content(lang)}</div>`);

  // Se o index.html mudar e alguma troca deixar de achar o que procura, a build falha em vez de publicar errado
  for (const must of [`lang="${lang.code}"`, `<title>${title}</title>`, `href="${url}"`, 'hreflang="x-default"', 'class="prerender"']) {
    if (!out.includes(must)) throw new Error(`language-pages: "${must}" faltando na página ${lang.code}`);
  }
  return out;
};

export const languagePages = (): Plugin => ({
  name: 'language-pages',
  apply: 'build',
  writeBundle(options) {
    const dir = options.dir ?? 'dist';
    const html = readFileSync(join(dir, 'index.html'), 'utf8');
    for (const lang of LANGS) {
      const target = join(dir, lang.path);
      mkdirSync(target, { recursive: true });
      writeFileSync(join(target, 'index.html'), page(html, lang));
    }
  },
});
