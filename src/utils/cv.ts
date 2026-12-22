import { asset } from './asset';

// Currículos em PDF gerados por scripts/cv/build-cv.mjs (npm run cv)
export const CV = {
  en: asset('cv/Thuany-Kamers-CV-EN.pdf'),
  de: asset('cv/Thuany-Kamers-CV-DE.pdf'),
};

// Quem lê o site em alemão recebe o Lebenslauf; os outros idiomas, a versão em inglês
export const cvFor = (lang: string) => (lang.toUpperCase().startsWith('DE') ? CV.de : CV.en);
