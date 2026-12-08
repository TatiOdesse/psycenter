import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { ArrowRight, Sun } from 'lucide-react';
import ActionButton from '@/components/ActionButton';
import './WelcomePage.css';

const lines = [
  'Желаю тебе хорошего дня',
  'и побольше прекрасных моментов.',
  'И помни...',
  'Улыбка тебе очень идет...',
];
const message = lines.join('\n');

export default function WelcomePage({ onEnter }) {
  const [printed, setPrinted] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    let count = 0;
    const finish = () => {
      clearTimeout(timer);
      setPrinted(message.length);
    };
    const type = () => {
      count += 1;
      setPrinted(count);
      if (count < message.length) {
        const character = message[count - 1];
        timer = setTimeout(type, character === '\n' ? 700 : character === '.' ? 300 : 76);
      }
    };
    if (preference.matches) finish();
    else timer = setTimeout(type, 450);
    const handlePreference = () => { if (preference.matches) finish(); };
    preference.addEventListener('change', handlePreference);
    return () => {
      clearTimeout(timer);
      preference.removeEventListener('change', handlePreference);
    };
  }, []);

  let offset = 0;
  return (
    <main className="welcome-page" lang="ru">
      <Helmet><title>Небольшое пожелание для тебя</title></Helmet>
      <div className="welcome-orbit welcome-orbit--one" aria-hidden="true" />
      <div className="welcome-orbit welcome-orbit--two" aria-hidden="true" />
      <div className="welcome-card">
        <div className="welcome-sun" aria-hidden="true"><Sun /></div>
        <p className="welcome-eyebrow">Маленькое напоминание для тебя</p>
        <h1 className="sr-only">{lines.join(' ')}</h1>
        <div className="welcome-message" aria-hidden="true">
          {lines.map((line, index) => {
            const start = offset;
            offset += line.length + 1;
            const cursor = printed >= start && printed <= start + line.length && printed < message.length;
            return (
              <span key={line} className={`welcome-line welcome-line--${index + 1}`}>
                <span className="welcome-line__space">{line}</span>
                <span className="welcome-line__typed">
                  {line.slice(0, Math.max(0, printed - start))}
                  {cursor && <span className="welcome-cursor" />}
                </span>
              </span>
            );
          })}
        </div>
        <div className="welcome-rule" aria-hidden="true"><span /></div>
        <ActionButton onClick={onEnter} className="welcome-enter">
          К сайту <ArrowRight aria-hidden="true" />
        </ActionButton>
      </div>
    </main>
  );
}
