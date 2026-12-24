import { motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { MdTranslate } from "react-icons/md";
import { useTranslation } from 'react-i18next';
import { play } from '../../utils/sound';

const langNames: { [key: string]: string } = {
  EN: "English",
  PT: "Português",
  ES: "Español",
  DE: "Deutsch",
  FR: "Français",
};

const LanguageDropdown = () => {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId(); // o seletor aparece duas vezes (desktop e celular), cada um com seu id

  // Fecha o menu ao clicar ou tocar fora dele, ou ao apertar Esc
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // i18n.language pode vir como "pt-BR": usa só as duas primeiras letras
  const initialLang = i18n.language?.slice(0, 2).toUpperCase() || "EN";
  const [currentLang, setCurrentLang] = useState(langNames[initialLang] || "Português");

  const handleSelectLang = (langCode: string) => {
    setCurrentLang(langNames[langCode]);
    setOpen(false);
    buttonRef.current?.focus(); // o menu fecha: o foco volta para o botão em vez de se perder
    play('tap');
    i18n.changeLanguage(langCode);
  };

  return (
    <div ref={rootRef} className="flex items-center justify-center font-mono">
      <motion.div animate={open ? "open" : "closed"} className="relative">

        <motion.button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((pv) => !pv)}
          aria-label={`${t('palette.language')}: ${currentLang}`}
          aria-haspopup="true"
          aria-expanded={open}
          aria-controls={menuId}
          whileTap={{ scale: 0.95 }}
          style={{ padding: '10px 18px', borderRadius: '12px', gap: '8px' }}
          className="flex items-center font-semibold transition-all cursor-pointer text-slate-200 hover:text-white"
        >
          <MdTranslate aria-hidden style={{ fontSize: '22px' }} />
          <motion.span aria-hidden variants={iconVariants} style={{ fontSize: '16px', display: 'flex' }}>
            <FiChevronDown aria-hidden />
          </motion.span>
        </motion.button>

        {/* Fechado, o menu sai da ordem do Tab e dos leitores de tela */}
        <motion.ul
          id={menuId}
          inert={!open}
          initial={wrapperVariants.closed}
          variants={wrapperVariants}
          style={{ originY: "top", translateX: "-50%", padding: '10px', gap: '4px', borderRadius: '14px' }}
          className="flex flex-col shadow-2xl absolute top-[120%] left-[50%] w-auto overflow-hidden z-50 whitespace-nowrap bg-slate-800 border border-slate-700"
        >
          {Object.entries(langNames).map(([code, name]) => (
            <Option key={code} text={name} langCode={code} handleSelect={handleSelectLang} currentLang={currentLang} />
          ))}
        </motion.ul>
      </motion.div>
    </div>
  );
};

interface OptionProps {
  text: string;
  langCode: string;
  handleSelect: (langCode: string) => void;
  currentLang: string;
}

const Option = ({ text, langCode, handleSelect, currentLang }: OptionProps) => {
  const isSelected = currentLang === text;

  return (
    <motion.li variants={itemVariants} className="flex w-full">
      {/* Botão de verdade: funciona com Tab, Enter e Espaço */}
      <button
        type="button"
        lang={langCode.toLowerCase()}
        aria-current={isSelected ? "true" : undefined}
        onClick={() => handleSelect(langCode)}
        style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '15px' }}
        className={`flex items-center w-full font-semibold cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-cyan-400
          ${isSelected
            ? 'bg-slate-700 text-white'
            : 'text-slate-300 hover:bg-slate-700/60 hover:text-white'}`}
      >
        {text}
      </button>
    </motion.li>
  );
};

export const LanguageSwitcher = LanguageDropdown;

const wrapperVariants = {
  open: { scaleY: 1, transition: { when: "beforeChildren", staggerChildren: 0.05 } },
  closed: { scaleY: 0, transition: { when: "afterChildren", staggerChildren: 0.05 } },
};

const iconVariants = {
  open: { rotate: 180 },
  closed: { rotate: 0 },
};

const itemVariants = {
  open: { opacity: 1, y: 0 },
  closed: { opacity: 0, y: -10 },
};
