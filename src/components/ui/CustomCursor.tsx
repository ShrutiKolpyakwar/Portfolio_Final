import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    // Only enable custom cursor on fine pointer devices (desktop with mouse), not touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let currentPos = { x: -100, y: -100 };
    let targetPos = { x: -100, y: -100 };
    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetPos = { x: e.clientX, y: e.clientY };
      setPosition(targetPos);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Smooth lag interpolation for the outer ring
    const loop = () => {
      currentPos.x += (targetPos.x - currentPos.x) * 0.16;
      currentPos.y += (targetPos.y - currentPos.y) * 0.16;
      setTrailingPos({ x: currentPos.x, y: currentPos.y });
      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="hidden lg:block pointer-events-none z-[9999]">
      {/* Precision center dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 bg-mint-400 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none shadow-[0_0_8px_rgba(100,230,180,0.9)] transition-transform duration-75"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.6 : isPointer ? 1.5 : 1})`,
        }}
      />

      {/* Outer fluid trailing ring with interactive state */}
      <div
        className={`fixed top-0 left-0 rounded-full border pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out ${
          isPointer
            ? 'w-12 h-12 border-mint-400/80 bg-mint-400/10 shadow-[0_0_20px_rgba(100,230,180,0.3)]'
            : isClicking
            ? 'w-7 h-7 border-cyan-400/90 bg-cyan-400/20'
            : 'w-8 h-8 border-mint-400/40 bg-transparent'
        }`}
        style={{
          left: `${trailingPos.x}px`,
          top: `${trailingPos.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>
  );
}
