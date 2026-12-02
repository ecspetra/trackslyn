import { useEffect, useState } from 'react';
import { useLatestRef } from './useLatestRef';

interface InfiniteScrollOptions {
  enabled?: boolean;
  root?: Element | null;
  rootMargin?: string;
}

export const useInfiniteScroll = <T extends Element>(
  onReachEnd: () => void,
  { enabled = true, root = null, rootMargin = '400px' }: InfiniteScrollOptions = {},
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
      { root, rootMargin },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [node, enabled, root, rootMargin, onReachEndRef]);

  return setNode;
};
