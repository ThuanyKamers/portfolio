import React from 'react';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { CV } from '../utils/cv';
import { scrollToSection } from '../utils/scrollToSection';

interface Fact { label: string; value: string }
interface Language { name: string; level: string; score: number }

// Mesmas palavras em todos os idiomas: são nomes de tecnologias
const SKILLS = ['React', 'TypeScript', 'JavaScript', 'PHP', 'MySQL', 'Python', 'Git & GitHub', 'Docker', 'Linux', 'ServiceNow', 'Active Directory', 'SIEM'];

const arr = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);

// Resumo de um minuto para recrutadores: o essencial do currículo e os PDFs para baixar
const Recruiters: React.FC = () => {
  const { t } = useTranslation();
  const facts = arr<Fact>(t('recruiter.facts', { returnObjects: true }));
  const highlights = arr<string>(t('recruiter.highlights', { returnObjects: true }));
  const languages = arr<Language>(t('recruiter.languages', { returnObjects: true }));

  return (
    <section id="recruiters" className="w-full flex flex-col items-center relative" style={{ padding: '96px 0' }}>
      <div className="recruit">
        <div className="text-center" style={{ marginBottom: '40px' }} data-reveal>
          <h2 data-index="00" className="section-title text-4xl font-bold tracking-tighter" style={{ color: 'var(--foreground)' }}>
            {t('recruiter.title')} <span className="section-title__accent">{t('recruiter.subtitle')}</span>
          </h2>
        </div>

        <div className="recruit__card tech-panel" data-reveal>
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
                <button type="button" className="recruit__contact" onClick={() => scrollToSection('contact')}>
                  {t('recruiter.contact')} <FiArrowRight aria-hidden />
                </button>
              </div>
              <p className="recruit__note">{t('recruiter.cvNote')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recruiters;
