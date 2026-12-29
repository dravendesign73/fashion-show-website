import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    document.body.classList.add('has-custom-cursor');

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const handleOver = (e) => {
      if (e.target.closest('a, button, [role="button"], input, select')) {
        setHovering(true);
      }
    };

    const handleOut = () => setHovering(false);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[120] hidden h-2 w-2 rounded-full bg-[#D5BEA4] md:block"
        animate={{ x: pos.x - 4, y: pos.y - 4, scale: hovering ? 0.5 : 1 }}
        transition={{ type: 'spring', stiffness: 700, damping: 35, mass: 0.3 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[119] hidden rounded-full border border-[#D5BEA4]/60 md:block"
        animate={{
          x: pos.x - (hovering ? 22 : 16),
          y: pos.y - (hovering ? 22 : 16),
          width: hovering ? 44 : 32,
          height: hovering ? 44 : 32,
          opacity: hovering ? 0.9 : 0.45,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 28, mass: 0.5 }}
      />
    </>
  );
}
