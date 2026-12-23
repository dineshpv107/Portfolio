import { useEffect, useState } from 'react';
import type { SectionId } from '../types/portfolio';

const SECTION_IDS: SectionId[] = [
  'hero',
  'about',
  'skills',
  'experience',
  'projects',
  'education',
  'certifications',
  'contact',
];

export function useActiveSection(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const handleIntersect = (id: SectionId) => (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(id);
        }
      });
    };

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(handleIntersect(id), {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0.01,
      });

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return activeSection;
}
