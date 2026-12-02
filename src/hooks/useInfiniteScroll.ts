import { useEffect, useState } from 'react';
import { useLatestRef } from './useLatestRef';

interface InfiniteScrollOptions {
  enabled?: boolean;
  rootMargin?: string;
}

export const useInfiniteScroll = <T extends Element>(
  onReachEnd: () => void,
  { enabled = true, rootMargin = '400px' }: InfiniteScrollOptions = {},
) => {
  const [node, setNode] = useState<T | null>(null);
  const onReachEndRef = useLatestRef(onReachEnd);

  useEffect(() => {
    if (!node || !enabled) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          onReachEndRef.current();
        }
      },
      { rootMargin },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [node, enabled, rootMargin, onReachEndRef]);

  return setNode;
};
