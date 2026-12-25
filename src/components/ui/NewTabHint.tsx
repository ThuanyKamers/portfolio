import { useTranslation } from 'react-i18next';

// Texto só para leitores de tela: avisa que o link abre em outra aba (WCAG 3.2.5)
const NewTabHint = () => {
  const { t } = useTranslation();
  return <span className="sr-only"> ({t('a11y.newTab')})</span>;
};

export default NewTabHint;
