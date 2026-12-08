import { useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';

const ScrollToTop = () => {
    const { pathname, hash } = useLocation();
    useLayoutEffect(() => {
        if (hash) {
            let id;
            try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
            const target = document.getElementById(id);
            if (target) {
                const header = document.querySelector('header')?.getBoundingClientRect().height || 0;
                window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - header - 16), behavior: 'instant' });
                return;
            }
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [pathname, hash]);
    return null;
};

export default ScrollToTop;
