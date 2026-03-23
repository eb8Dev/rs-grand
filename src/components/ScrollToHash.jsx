import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToHash = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const id = location.hash.slice(1);

    const scrollToElement = () => {
      const element = document.getElementById(id);

      if (!element) {
        return false;
      }

      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return true;
    };

    if (scrollToElement()) {
      return;
    }

    const timeoutId = window.setTimeout(scrollToElement, 150);
    return () => window.clearTimeout(timeoutId);
  }, [location.pathname, location.hash]);

  return null;
};

export default ScrollToHash;
