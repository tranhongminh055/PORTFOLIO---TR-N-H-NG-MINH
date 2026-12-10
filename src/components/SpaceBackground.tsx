const STARS = Array.from({ length: 68 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 98}%`,
  top: `${(i * 53 + 7) % 96}%`,
  size: i % 9 === 0 ? 3 : i % 3 === 0 ? 2 : 1.3,
  delay: `${(i % 11) * 0.45}s`,
  duration: `${3.2 + (i % 5) * 0.9}s`,
  glow: i % 7 === 0,
}));

const SPARKLES = [
  { top: '9%', left: '14%', color: '#c6ff3d', delay: '0.2s', size: 14 },
  { top: '21%', right: '11%', color: '#8b5cf6', delay: '1.4s', size: 16 },
  { top: '46%', left: '6%', color: '#f5f3ee', delay: '2.1s', size: 12 },
  { top: '63%', right: '8%', color: '#c6ff3d', delay: '0.9s', size: 15 },
  { top: '82%', left: '22%', color: '#8b5cf6', delay: '1.8s', size: 13 },
];

export function SpaceBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0a0a0b]"
    >
      {/* Cosmic Nebula Glows (matching Figma 1:1378 Nebula layers) */}
      <div className="animate-ambient-pulse absolute -top-44 left-[28%] h-[560px] w-[560px] rounded-full bg-[#8b5cf6]/18 blur-[150px]" />
      <div
        className="animate-ambient-pulse absolute top-[26%] -right-40 h-[520px] w-[520px] rounded-full bg-[#c6ff3d]/10 blur-[150px]"
        style={{ animationDelay: '3s' }}
      />
      <div
        className="animate-ambient-pulse absolute top-[58%] -left-44 h-[600px] w-[600px] rounded-full bg-[#8b5cf6]/16 blur-[160px]"
        style={{ animationDelay: '5s' }}
      />
      <div className="animate-ambient-pulse absolute -bottom-52 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#8b5cf6]/20 blur-[165px]" />

      {/* Twinkling Starfield */}
      {STARS.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-[#f5f3ee]"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: star.glow
              ? '0 0 10px rgba(198, 255, 61, 0.7), 0 0 20px rgba(139, 92, 246, 0.45)'
              : undefined,
            animation: `starTwinkle ${star.duration} ease-in-out ${star.delay} infinite`,
          }}
        />
      ))}

      {/* 4-Point Cosmic Sparkles */}
      {SPARKLES.map((sp, idx) => (
        <span
          key={idx}
          className="absolute select-none opacity-65"
          style={{
            top: sp.top,
            left: sp.left,
            right: sp.right,
            color: sp.color,
            fontSize: `${sp.size}px`,
            animation: `starTwinkle 4.5s ease-in-out ${sp.delay} infinite`,
          }}
        >
          ✦
        </span>
      ))}

      {/* Shooting Stars */}
      <span
        className="absolute right-[12%] top-[14%] h-px w-[120px] bg-gradient-to-l from-transparent via-[#c6ff3d] to-transparent opacity-0"
        style={{ animation: 'shootingStar 7.5s ease-in-out 1.5s infinite' }}
      />
      <span
        className="absolute right-[28%] top-[52%] h-px w-[140px] bg-gradient-to-l from-transparent via-[#f5f3ee] to-transparent opacity-0"
        style={{ animation: 'shootingStar 9.5s ease-in-out 4.8s infinite' }}
      />

      {/* Subtle Grain Overlay */}
      <div
        className="absolute inset-0 opacity-[0.045] mix-blend-overlay"
        style={{ backgroundImage: 'url(/figma-v2/noise-grain.svg)' }}
      />
    </div>
  );
}

