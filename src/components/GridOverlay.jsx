import { useEffect, useState } from 'react';

export default function GridOverlay() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const key = (e) => {
      if (e.key.toLowerCase() === 'g' && !e.metaKey && !e.ctrlKey && !e.target.closest('input, textarea')) setOn(v => !v);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  if (!on) return null;
  return (
    <div aria-hidden="true" className="grid12 fixed inset-0 z-[100] pointer-events-none" style={{ alignContent: 'stretch' }}>
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className={i > 3 ? 'hidden md:block' : ''} style={{ background: 'rgb(255 0 120 / .12)' }} />
      ))}
    </div>
  );
}