# Portfólio – Thuany Paula Kamers

[![CI](https://github.com/ThuanyKamers/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ThuanyKamers/portfolio/actions/workflows/ci.yml)
[![Deploy](https://github.com/ThuanyKamers/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/ThuanyKamers/portfolio/actions/workflows/deploy.yml)
[![CodeQL](https://github.com/ThuanyKamers/portfolio/actions/workflows/codeql.yml/badge.svg)](https://github.com/ThuanyKamers/portfolio/actions/workflows/codeql.yml)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue.svg)](LICENSE)

[English](README.md) · **Português**

Meu site de portfólio pessoal, feito com React e TypeScript.

**Site no ar:** https://thuanykamers.github.io/portfolio/

![Captura de tela do portfólio](docs/screenshot.png)

## Tecnologias

- React 19 + TypeScript
- Vite
- Tailwind CSS (e styled-components em alguns componentes)
- i18next / react-i18next
- Three.js
- GSAP (ScrollTrigger, ScrollSmoother) e Framer Motion
- EmailJS
- Supabase (chat em tempo real)
- GitHub Actions + GitHub Pages

## Funcionalidades

- Cinco idiomas (inglês, português, espanhol, alemão e francês) com i18next. O inglês vem junto com a página e os outros carregam sob demanda. Cada idioma tem seu próprio endereço (`/pt/`, `/es/`, `/de/`, `/fr/`), com os textos e os links hreflang já no HTML
- Visual de console de segurança: fundo escuro com grade, detalhes em ciano e as fontes Inter, Space Grotesk e JetBrains Mono hospedadas no próprio site
- Globo 3D feito com Three.js que mostra minha experiência por país, carregado só quando a seção se aproxima
- Seção de writeups com minhas anotações mais recentes do TryHackMe, cada uma legível como página dentro do site (puxadas do repositório TryHackMe-Studies na hora do build)
- Página para recrutadores (botão no canto superior direito, `#recruiters`) com um resumo de um minuto e os PDFs do currículo em inglês e alemão para baixar
- Filtro de projetos (desenvolvimento, segurança, comunidade)
- Menu de comandos com Ctrl/⌘ + K para ir a uma seção, abrir o chat, trocar o idioma ou silenciar os sons
- Sons de interface feitos com a Web Audio API, com botão de mudo no cabeçalho
- Um terminal escondido para visitantes curiosos (dica: olhe o console do navegador)
- Animações de rolagem e de página com GSAP e Framer Motion
- Formulário de contato com EmailJS: o visitante confirma o e-mail com um código antes de a mensagem ser enviada
- Chat ao vivo com visitantes usando Supabase Realtime, com visual de celular, em que cada visitante escolhe um nome e uma bandeira ou fica anônimo
- Instalável como app (web manifest e service worker)
- Página 404 personalizada no mesmo estilo de console, com um cubo 3D feito só com CSS
- Pensado para buscadores: imagem de prévia Open Graph, dados estruturados (schema.org Person), URL canônica e sitemap
- Contador de visitas no rodapé
- Verificação de lint e build em todo pull request, análise de segurança com CodeQL e deploy automático no GitHub Pages a cada push na `main`

## Rodar localmente

Requisito: Node.js 20 ou mais recente (a versão está fixada no `.nvmrc`, então `nvm use` já a escolhe).

```bash
npm install
cp .env.example .env   # depois preencha os valores do EmailJS, Supabase e GIPHY
npm run dev
```

| Script | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento (busca os writeups mais recentes antes) |
| `npm run build` | Verifica os tipos e gera o site em `dist/` |
| `npm run preview` | Serve o build em http://localhost:4173/portfolio/ |
| `npm run lint` | Roda o ESLint |
| `npm run cv` | Gera de novo os PDFs do currículo em inglês e alemão em `public/cv/` a partir dos textos do site (precisa do Playwright com o Chromium) |

Antes de cada build, a pasta `scripts/` puxa os writeups mais recentes do TryHackMe. Os números do perfil do TryHackMe só são atualizados no GitHub Actions; um build local usa a cópia salva em `src/data/`, para não deixar arquivos alterados no seu computador.

### Variáveis de ambiente

| Variável | Para que serve |
| --- | --- |
| `VITE_EMAILJS_PUBLIC_KEY` | Chave pública do EmailJS |
| `VITE_EMAILJS_SERVICE_ID` | Serviço do EmailJS |
| `VITE_EMAILJS_TEMPLATE_CONTACT` | Modelo da mensagem de contato |
| `VITE_SUPABASE_URL` | Projeto Supabase do chat com visitantes |
| `VITE_SUPABASE_ANON_KEY` | Chave pública do Supabase (o acesso é limitado por row-level security) |
| `VITE_GIPHY_API_KEY` | Busca de GIFs no chat |

No site publicado, os três valores do EmailJS ficam guardados como secrets do repositório e são passados para o build em `.github/workflows/deploy.yml`.

## Estrutura do projeto

```
public/            imagens, ícones, web manifest, service worker e página 404
scripts/           rodam antes do build: buscam os números do perfil do TryHackMe e os writeups mais recentes
  cv/              gera os PDFs do currículo (npm run cv)
src/
  assets/fonts/    Inter, Space Grotesk e JetBrains Mono hospedadas no próprio site
  components/      cabeçalho, rodapé, globo, card de projeto, menu de comandos, terminal escondido e componentes de UI
    chat/          chat com visitantes (painel, formulário de perfil, seletor de GIFs)
  sections/        seções da página (Hero, Experiência, Tecnologias, Projetos, Writeups, Conquistas, Contato)
  locales/         traduções, um arquivo por idioma
  data/            lista de writeups e números salvos do perfil do TryHackMe
  styles/          estilos globais e design tokens, um arquivo por seção
  lib/             cliente do Supabase
  utils/           funções auxiliares (sons, rolagem suave até uma seção, caminhos de arquivos)
  i18n.ts          configuração de idiomas
  App.tsx          layout da página e configuração da rolagem
.github/workflows/ verificação de lint e build, deploy no GitHub Pages
supabase/          SQL da tabela do chat, suas políticas de segurança e limite de envio
```

## Segurança

Encontrou algum problema? Por favor, reporte de forma privada, como explicado no [SECURITY.md](SECURITY.md).

## Licença

[MIT](LICENSE)
