import { useState, type MouseEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  tiltStrength?: number;
  accentColor?: string;
  showTopAccent?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  onClick,
  tiltStrength = 0,
  accentColor = '#8b5cf6',
  showTopAccent = false,
}: SpotlightCardProps) {
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    e.currentTarget.style.setProperty('--mouse-x', `${relX}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${relY}px`);

    if (tiltStrength > 0) {
      const normX = relX / rect.width;
      const normY = relY / rect.height;
      setTilt({
        rotateX: (0.5 - normY) * tiltStrength,
        rotateY: (normX - 0.5) * tiltStrength,
        glareX: normX * 100,
        glareY: normY * 100,
        active: true,
      });
    }
  };

  const handleMouseLeave = () => {
    if (tiltStrength > 0) {
      setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
    }
  };

  const cardElement = (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={
        tiltStrength > 0
          ? {
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(0)`,
              transition: tilt.active
                ? 'transform 110ms ease-out, border-color 220ms ease, box-shadow 220ms ease'
                : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 220ms ease',
            }
          : undefined
      }
      className={`glass-card spotlight-card rounded-2xl ${className}`}
    >
      {showTopAccent && (
        <div
          style={{ background: `linear-gradient(90deg, ${accentColor}, #8b5cf6, #c084fc)` }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-85"
        />
      )}

      {tiltStrength > 0 && (
        <div
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${tilt.glareX}% ${tilt.glareY}%, ${accentColor}26, transparent 70%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />
      )}

      {children}
    </div>
  );

  if (tiltStrength > 0) {
    return <div className="[perspective:1000px] h-full">{cardElement}</div>;
  }

  return cardElement;
}