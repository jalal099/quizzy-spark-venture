
import { useEffect, useState } from 'react';

export const useInView = (ref: React.RefObject<HTMLElement>, options = {}) => {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, options]);

  return isInView;
};

export const useScrollOpacity = (threshold = 200) => {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const newOpacity = Math.max(0, 1 - scrollY / threshold);
      setOpacity(newOpacity);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return opacity;
};

export const useFadeAnimation = (delay = 0, duration = 500) => {
  return {
    initial: { opacity: 0, y: 10 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        delay: delay / 1000,
        duration: duration / 1000,
        ease: 'easeOut'
      }
    },
    exit: { 
      opacity: 0, 
      y: 10,
      transition: {
        duration: duration / 1000,
        ease: 'easeIn'
      }
    }
  };
};

export const staggerChildren = (staggerTime = 0.1) => {
  return {
    animate: {
      transition: {
        staggerChildren: staggerTime
      }
    }
  };
};
