import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

/** Active styling for an existing link; preserve its native or router navigation. */
export default function NavigationLink({ href, to, className, children, ...props }) {
  const { pathname, hash: routeHash } = useLocation();
  const [hash, setHash] = useState(() => typeof window === 'undefined' ? routeHash : window.location.hash);

  useEffect(() => {
    setHash(routeHash);
    const syncHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname, routeHash]);

  const target = new URL(to || href, `https://psycenter.local${pathname}`);
  const samePage = target.pathname === pathname;
  const active = samePage && (target.hash ? target.hash === hash : target.pathname !== '/' || !hash);
  const Component = to ? Link : 'a';

  return (
    <Component {...props} {...(to ? { to } : { href })}
      className={cn('site-nav-link', className)}
      aria-current={active ? target.hash ? 'location' : 'page' : undefined}>
      {children}
    </Component>
  );
}
