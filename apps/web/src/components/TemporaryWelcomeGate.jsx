import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import WelcomePage from '@/pages/WelcomePage';

const STORAGE_KEY = 'psy_temporary_welcome_seen';

// Temporary: remove this wrapper from App.jsx to remove the greeting completely.
export default function TemporaryWelcomeGate({ children }) {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [entered, setEntered] = useState(() => {
    try { return sessionStorage.getItem(STORAGE_KEY) === '1'; } catch { return false; }
  });
  const showWelcome = pathname === '/welcome' || (pathname === '/' && !hash && !entered);
  const enter = () => {
    try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch { /* The in-memory state still works. */ }
    setEntered(true);
    navigate('/', { replace: true });
  };
  return showWelcome ? <WelcomePage onEnter={enter} /> : children;
}
