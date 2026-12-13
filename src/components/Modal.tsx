import React, { useEffect, useRef } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Accessible name for the dialog (mirrors its visible heading). */
  label: string;
  children: React.ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, label, children }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  // Latest onClose without re-running the open effect (parents pass a new
  // function every render, which would otherwise re-steal focus while typing).
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // While open: move focus into the dialog, trap Tab inside it, close on
  // Escape, lock body scroll; on close, return focus to the opener.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (!dialogRef.current.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 outline-none"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-dark-bg/90 backdrop-blur-md cursor-crosshair"
        onClick={onClose}
      >
        <div className="absolute inset-0 vapor-gradient opacity-10"></div>
      </div>
      
      {/* Modal Content Container */}
      <div className="relative w-full max-w-xl max-h-full flex flex-col animate-in fade-in zoom-in-95 duration-300">
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-10 right-0 text-slate-500 hover:text-white font-mono text-[10px] font-black uppercase tracking-widest flex items-center transition-colors z-[110]"
        >
          [Close]
          <svg aria-hidden="true" className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <div className="bg-dark-bg border border-neon-cyan shadow-[0_0_50px_rgba(0,242,255,0.2)] flex flex-col overflow-hidden">
          {/* Static Header */}
          <div className="p-1 bg-neon-cyan/20 border-b border-neon-cyan/20 flex-shrink-0">
            <div className="px-4 py-1 flex justify-between items-center">
              <span className="text-[8px] font-black text-neon-cyan uppercase tracking-[0.3em]">Secure_Interface_v4.5</span>
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan/40"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-neon-purple/40"></div>
              </div>
            </div>
          </div>

          {/* Scrollable Children */}
          <div className="overflow-y-auto max-h-[80vh] scrollbar-thin scrollbar-thumb-neon-cyan/20">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
