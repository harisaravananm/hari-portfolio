import { useEffect, useState, useRef } from 'react';

export function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.unobserve(element);
        }
      },
      {
        rootMargin: '100px', // Pre-load when within 100px of viewport
        ...options,
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        try {
          observer.unobserve(element);
        } catch (e) {
          // Observer might already be closed/unregistered
        }
      }
    };
  }, [options.rootMargin, options.threshold, options.root]);

  return [elementRef, isIntersecting];
}
