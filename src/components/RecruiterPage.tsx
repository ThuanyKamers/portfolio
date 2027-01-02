import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { FiArrowLeft, FiArrowRight, FiDownload } from 'react-icons/fi';
import { CV } from '../utils/cv';
import { RECRUITERS_HASH } from '../utils/recruiters';
import { scrollToSection } from '../utils/scrollToSection';
import { play } from '../utils/sound';
import { trapTab } from '../utils/focusTrap';

interface Fact { label: string; value: string }
interface Language { name: string; level: string; score: number }

// Mesmas palavras em todos os idiomas: são nomes de tecnologias
const SKILLS = ['React', 'TypeScript', 'JavaScript', 'PHP', 'MySQL', 'Python', 'Git & GitHub', 'Docker', 'Linux', 'ServiceNow', 'Active Directory', 'SIEM'];

const arr = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);

const isOpen = () => location.hash === RECRUITERS_HASH;

// Página para recrutadores, aberta por cima do site pelo endereço #recruiters
// (botão no canto superior direito): o essencial do currículo e os PDFs para baixar
const RecruiterPage: React.FC = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(isOpen);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onHash = () => setOpen(isOpen());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Trava a página do fundo e começa do topo ao abrir
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = 'hidden';
    scroller.current?.scrollTo(0, 0);
    scroller.current?.focus();
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  const close = useCallback(() => {
    play('close');
    // Tira o #recruiters do endereço sem pular a página
    history.pushState(null, '', location.pathname + location.search);
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else trapTab(e, scroller.current);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const contact = () => {
    close();
    scrollToSection('contact');
  };
  const facts = arr<Fact>(t('recruiter.facts', { returnObjects: true }));
  const highlights = arr<string>(t('recruiter.highlights', { returnObjects: true }));
  const languages = arr<Language>(t('recruiter.languages', { returnObjects: true }));

  if (!open) return null;

  return createPortal(
    <div ref={scroller} tabIndex={-1} className="reader" role="dialog" aria-modal="true" aria-label={`${t('recruiter.title')} ${t('recruiter.subtitle')}`}>
      <div className="reader__bar">
        <button type="button" className="reader__back" onClick={close}>
          <FiArrowLeft aria-hidden /> {t('recruiter.back')}
        </button>
        <span className="reader__file">~/recruiters</span>
      </div>

      <div className="recruit">
        <h1 className="recruit__title">
          {t('recruiter.title')} <span className="section-title__accent">{t('recruiter.subtitle')}</span>
        </h1>

        <div className="recruit__card tech-panel">
          <div className="tech-panel__bar">
            <span className="tech-panel__path">~/recruiters/summary.md</span>
            <span className="tech-panel__name">{t('recruiter.kicker')}</span>
          </div>

          <div className="recruit__body">
            <p className="recruit__pitch">{t('recruiter.pitch')}</p>

            <dl className="recruit__facts">
              {facts.map((f) => (
                <div key={f.label} className="recruit__fact">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="recruit__cols">
              <div>
                <h3 className="recruit__label">{t('recruiter.highlightsLabel')}</h3>
                <ul className="recruit__highlights">
                  {highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </div>

              <div className="recruit__side">
                <div>
                  <h3 className="recruit__label">{t('recruiter.skillsLabel')}</h3>
                  <ul className="recruit__skills">
                    {SKILLS.map((s) => <li key={s} className="tech-chip">{s}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="recruit__label">{t('recruiter.languagesLabel')}</h3>
                  <ul className="recruit__langs">
                    {languages.map((l) => (
                      <li key={l.name}>
                        <span className="recruit__lang-name">{l.name}</span>
                        {/* Cinco pontos mostram o nível; o texto ao lado diz o mesmo em palavras */}
                        <span className="recruit__dots" aria-hidden>
                          {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= l.score ? 'on' : ''} />)}
                        </span>
                        <span className="recruit__lang-level">{l.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="recruit__cta">
              <span className="recruit__label">{t('recruiter.cvLabel')}</span>
              <div className="recruit__buttons">
                <a className="btn-primary" href={CV.en} download hrefLang="en" type="application/pdf">
                  <FiDownload aria-hidden /> {t('recruiter.cvEn')}
                </a>
                <a className="btn-primary" href={CV.de} download hrefLang="de" type="application/pdf">
                  <FiDownload aria-hidden /> {t('recruiter.cvDe')}
                </a>
                <button type="button" className="recruit__contact" onClick={contact}>
                  {t('recruiter.contact')} <FiArrowRight aria-hidden />
                </button>
              </div>
              <p className="recruit__note">{t('recruiter.cvNote')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default RecruiterPage;
