import React, { useState, useEffect } from 'react';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

// Global deduplication cache to prevent cascading duplicate toasts
let lastToastMessage = '';
let lastToastTimestamp = 0;

export function showAmalToast(message: string, type: 'success' | 'info' | 'warning' = 'success') {
  if (typeof window !== 'undefined') {
    const now = Date.now();
    // Ignore identical messages dispatched within 2500ms
    if (message === lastToastMessage && (now - lastToastTimestamp) < 2500) {
      return;
    }
    lastToastMessage = message;
    lastToastTimestamp = now;

    window.dispatchEvent(
      new CustomEvent('amal-toast', {
        detail: { message, type },
      })
    );
  }
}

export const ToastContainer: React.FC = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handleToastEvent = (e: CustomEvent<{ message: string; type?: 'success' | 'info' | 'warning' }>) => {
      const newToast: ToastMessage = {
        id: `toast_${Date.now()}_${Math.random()}`,
        message: e.detail.message,
        type: e.detail.type || 'success',
      };

      // Cap at maximum 2 simultaneous toasts to ensure clean serene UI
      setToasts((prev) => {
        const filtered = prev.filter((t) => t.message !== newToast.message);
        return [...filtered.slice(-1), newToast];
      });

      // Auto dismiss after 3200ms
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 3200);
    };

    window.addEventListener('amal-toast', handleToastEvent as EventListener);
    return () => window.removeEventListener('amal-toast', handleToastEvent as EventListener);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <>
      {/* Toasts sit bottom-LEFT, clear of page headings/mode buttons at
          the top and of the floating Quran player / "Tilawat Sunein"
          button at bottom-right. The player wraps taller on narrow
          screens, so the toast sits progressively higher there. */}
      <style>{`
        .amal-toast-container {
          bottom: calc(112px + env(safe-area-inset-bottom, 0px)) !important;
          left: 16px !important;
          right: auto !important;
          transform: none !important;
          align-items: flex-start !important;
        }
        @media (max-width: 1024px) {
          .amal-toast-container { bottom: calc(168px + env(safe-area-inset-bottom, 0px)) !important; }
        }
        @media (max-width: 640px) {
          .amal-toast-container {
            bottom: calc(224px + env(safe-area-inset-bottom, 0px)) !important;
            left: 12px !important;
            right: 12px !important;
            width: auto !important;
            max-width: calc(100vw - 24px) !important;
          }
        }
      `}</style>
    <div className="amal-toast-container" role="status" aria-live="polite" style={{
      position: 'fixed',
      // Bottom-left, above the bottom bars: never over page headings or
      // mode buttons (top) and never over the bottom-right Quran player /
      // "Tilawat Sunein" controls.
      bottom: 'calc(112px + env(safe-area-inset-bottom, 0px))',
      left: 16,
      right: 'auto',
      transform: 'none',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 8,
      zIndex: 10000,
      pointerEvents: 'none',
      width: 'max-content',
      maxWidth: 'min(92vw, 560px)',
      boxSizing: 'border-box',
    }}>
      {toasts.map((t) => {
        const isSuccess = t.type === 'success';
        const isWarning = t.type === 'warning';

        return (
          <div
            key={t.id}
            className="amal-toast-item"
            style={{
              maxWidth: '100%',
              boxSizing: 'border-box',
              overflowWrap: 'anywhere',
              textAlign: 'center',
              justifyContent: 'center',
              lineHeight: 1.45,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 18px',
              borderRadius: 30,
              backgroundColor: isSuccess ? '#064E3B' : isWarning ? '#78350F' : '#1E293B',
              color: '#FFFFFF',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
              fontSize: 13,
              fontWeight: 600,
              border: `1px solid ${isSuccess ? '#059669' : isWarning ? '#D97706' : '#475569'}`,
              animation: 'toast-in 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              pointerEvents: 'auto',
            }}
          >
            <span aria-hidden="true">{isSuccess ? '✓' : isWarning ? '⚠' : 'ℹ'}</span>
            <span dir="auto">{t.message}</span>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
              style={{ border: 'none', background: 'transparent', color: 'inherit', cursor: 'pointer', fontSize: 14, lineHeight: 1, padding: 2 }}
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
    </>
  );
};
