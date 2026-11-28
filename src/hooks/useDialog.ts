import { useEffect, useEffectEvent, useRef, type MouseEvent } from 'react';

/**
 * Sincroniza un <dialog> nativo con un booleano `open`.
 * El navegador se encarga del foco, la tecla Escape y la capa superior.
 */
export function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const handleClose = useEffectEvent(onClose);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onNativeClose = () => handleClose();
    dialog.addEventListener('close', onNativeClose);
    return () => dialog.removeEventListener('close', onNativeClose);
  }, []);

  /** Cierra al hacer clic en el fondo (fuera del contenido). */
  const onBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return { ref, onBackdropClick };
}
