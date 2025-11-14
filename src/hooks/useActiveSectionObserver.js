import { useEffect, useState, useRef } from 'react';

/**
 * Tracks which section is currently in view using IntersectionObserver.
 * @param {string[]} sectionIds
 * @param {Object} options
 * @returns {{activeSection: string, containerRef: React.MutableRefObject|null}}
 */
export function useActiveSectionObserver(sectionIds = [], options = {}) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || '');
  const observerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const defaultOptions = {
      root: null,
      rootMargin: '0px 0px -60% 0px',
      threshold: 0.2,
      ...options
    };

    const callback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    observerRef.current = new IntersectionObserver(callback, defaultOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [sectionIds, options]);

  return { activeSection, containerRef };
}
