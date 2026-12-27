import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { FaCommentDots, FaTimes } from 'react-icons/fa';
import { play } from '../../utils/sound';

// O painel (com o cliente do Supabase e as bandeiras) só é baixado no primeiro clique
const ChatPanel = lazy(() => import('./ChatPanel'));

const enabled = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);

const GAP = 12;
const PANEL_WIDTH = 340;
const PANEL_MAX_HEIGHT = 660;

// Posiciona o painel junto do balão, abrindo para o lado e para a direção com mais espaço
const panelStyle = (rect: DOMRect): React.CSSProperties => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const above = rect.top + rect.height / 2 > vh / 2;
  const space = above ? rect.top - GAP * 2 : vh - rect.bottom - GAP * 2;
  const style: React.CSSProperties = {
    height: Math.min(PANEL_MAX_HEIGHT, Math.max(space, 260)),
    ...(above ? { bottom: Math.max(vh - rect.top + GAP, GAP) } : { top: Math.min(rect.bottom + GAP, vh - 260 - GAP) }),
  };
  if (vw > 480) {
    const preferred = rect.left + rect.width / 2 > vw / 2 ? rect.right - PANEL_WIDTH : rect.left;
    style.left = Math.min(Math.max(preferred, GAP), vw - PANEL_WIDTH - GAP);
  }
  return style;
};

const ChatWidget: React.FC = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  // Limites do arraste, medidos a cada toque. Não uso um elemento da tela como limite (ref)
  // porque o framer-motion reposiciona o balão sempre que esse elemento muda de tamanho, e no
  // iPhone a barra do navegador muda o tamanho dele ao rolar: o balão pulava para o meio da tela.
  const [bounds, setBounds] = useState({ top: 0, left: 0, right: 0, bottom: 0 });
  const button = useRef<HTMLButtonElement>(null);
  const dragged = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const measure = useCallback(() => {
    if (button.current) setAnchor(button.current.getBoundingClientRect());
  }, []);

  const measureBounds = useCallback(() => {
    const el = button.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // Posição do balão sem o arraste, que é a origem dos limites
    const left = r.left - x.get();
    const top = r.top - y.get();
    setBounds({
      left: GAP - left,
      right: window.innerWidth - GAP - (left + r.width),
      top: GAP - top,
      bottom: window.innerHeight - GAP - (top + r.height),
    });
  }, [x, y]);

  // Mantém o balão dentro da tela ao redimensionar a janela.
  // A posição arrastada vale só até recarregar: o balão sempre nasce no canto inferior direito.
  const clamp = useCallback(() => {
    const el = button.current;
    if (!el) return;
    // Sem arrastar, o CSS já prende o balão no canto. No iPhone a barra do Safari some e volta
    // ao rolar (disparando "resize"), e corrigir a posição no meio dessa animação fazia o balão pular.
    if (x.get() === 0 && y.get() === 0) return measure();
    const r = el.getBoundingClientRect();
    if (r.right > window.innerWidth) x.set(x.get() - (r.right - window.innerWidth) - GAP);
    if (r.left < 0) x.set(x.get() - r.left + GAP);
    if (r.bottom > window.innerHeight) y.set(y.get() - (r.bottom - window.innerHeight) - GAP);
    if (r.top < 0) y.set(y.get() - r.top + GAP);
    measure();
  }, [x, y, measure]);

  useEffect(() => {
    if (!enabled) return;
    clamp();
    window.addEventListener('resize', clamp);
    return () => window.removeEventListener('resize', clamp);
  }, [x, y, clamp]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    // Clicar em qualquer lugar fora do celular (e fora do balão) fecha o chat
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (target?.closest('.chat-panel') || target?.closest('.palette') || button.current?.contains(target)) return;
      setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  // O menu de comandos (Ctrl+K) também pode abrir o chat
  useEffect(() => {
    const onOpen = () => {
      measure();
      setOpen(true);
    };
    window.addEventListener('chat:open', onOpen);
    return () => window.removeEventListener('chat:open', onOpen);
  }, [measure]);

  // Som de abrir e fechar o celular (inclusive ao fechar com Esc ou clicando fora)
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open !== wasOpen.current) play(open ? 'open' : 'close');
    wasOpen.current = open;
  }, [open]);

  if (!enabled) return null;

  return (
    <>
      <AnimatePresence>
        {open && anchor && (
          <Suspense fallback={null}>
            <ChatPanel style={panelStyle(anchor)} origin={{ x: anchor.left + anchor.width / 2, y: anchor.top + anchor.height / 2 }} />
          </Suspense>
        )}
      </AnimatePresence>
      <motion.button
        ref={button}
        type="button"
        className="chat-fab"
        aria-label={open ? t('chat.close') : t('chat.open')}
        aria-expanded={open}
        title={t('chat.open')}
        drag
        dragConstraints={bounds}
        onPointerDown={measureBounds}
        dragMomentum={false}
        dragElastic={0}
        style={{ x, y }}
        whileHover={{ scale: 1.08 }}
        whileDrag={{ scale: 1.12, cursor: 'grabbing' }}
        onDragStart={() => {
          dragged.current = true;
        }}
        onDrag={measure}
        onDragEnd={() => {
          measure();
        }}
        onClick={() => {
          // Soltar depois de arrastar não abre o chat
          if (dragged.current) {
            dragged.current = false;
            return;
          }
          measure();
          setOpen((o) => !o);
        }}
      >
        {open ? <FaTimes size={26} aria-hidden /> : <FaCommentDots size={38} aria-hidden />}
      </motion.button>
    </>
  );
};

export default ChatWidget;
