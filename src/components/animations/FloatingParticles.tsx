import React from 'react';

interface FloatingParticlesProps {
  count?: number;
  color?: string;
  size?: 'small' | 'medium' | 'large';
  speed?: 'slow' | 'medium' | 'fast';
}

export default function FloatingParticles({ 
  count = 20, 
  color = '#4f46e5', 
  size = 'medium',
  speed = 'medium' 
}: FloatingParticlesProps) {
  const particles = Array.from({ length: count }, (_, i) => i);

  const sizeClasses = {
    small: 'w-1 h-1',
    medium: 'w-2 h-2',
    large: 'w-3 h-3',
  };

  const speedClasses = {
    slow: 'animate-float-slow',
    medium: 'animate-float-medium',
    fast: 'animate-float-fast',
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((i) => (
        <div
          key={i}
          className={`absolute rounded-full opacity-20 ${sizeClasses[size]} ${speedClasses[speed]}`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            backgroundColor: color,
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
          }}
        />
      ))}
    </div>
  );
} 