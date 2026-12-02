import { RefObject, useEffect } from 'react';
import { useLatestRef } from './useLatestRef';

export const useClickOutside = (
  ref: RefObject<HTMLElement>,
  onClickOutside: () => void,
  enabled = true,
): void => {
  const handlerRef = useLatestRef(onClickOutside);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (ref.current && event.target instanceof Node && !ref.current.contains(event.target)) {
        handlerRef.current();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [ref, enabled, handlerRef]);
};
