// Endereço da página para recrutadores (aberta por cima do site, como os writeups)
export const RECRUITERS_HASH = '#recruiters';
export const openRecruiters = () => {
  location.hash = RECRUITERS_HASH;
};
