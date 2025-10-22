'use client';

import { useState } from 'react';
import CSSArtCard from './components/CSSArtCard';

export default function Home() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const cssArtPieces = [
    {
      id: 'gradient-sunset',
      title: 'Sunset Gradient',
      description: 'A beautiful gradient mimicking a sunset sky',
      css: `.sunset-gradient {
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e53 25%, #ff6348 50%, #ff4757 75%, #ff3742 100%);
  width: 300px;
  height: 200px;
  border-radius: 20px;
  position: relative;
  overflow: hidden;
}

.sunset-gradient::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80px;
  height: 80px;
  background: radial-gradient(circle, #ffd700 0%, transparent 70%);
  border-radius: 50%;
  opacity: 0.8;
}`,
      component: 'gradient-sunset'
    },
    {
      id: 'geometric-shapes',
      title: 'Geometric Patterns',
      description: 'Complex geometric shapes using CSS transforms',
      css: `.geometric-art {
  width: 250px;
  height: 250px;
  position: relative;
  background: #1a1a2e;
  border-radius: 20px;
  overflow: hidden;
}

.geometric-art::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(45deg);
  width: 150px;
  height: 150px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  clip-path: polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%);
}

.geometric-art::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(-45deg);
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  clip-path: polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%);
}`,
      component: 'geometric-shapes'
    },
    {
      id: 'animated-wave',
      title: 'Animated Wave',
      description: 'Smooth wave animation using CSS keyframes',
      css: `.wave-animation {
  width: 300px;
  height: 150px;
  background: linear-gradient(45deg, #667eea, #764ba2);
  position: relative;
  overflow: hidden;
  border-radius: 20px;
}

.wave-animation::before {
  content: '';
  position: absolute;
  top: 50%;
  left: -50%;
  width: 200%;
  height: 100px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: wave 3s ease-in-out infinite;
}

@keyframes wave {
  0% { transform: translateX(0) translateY(0) rotate(0deg); }
  50% { transform: translateX(50%) translateY(-20px) rotate(180deg); }
  100% { transform: translateX(0) translateY(0) rotate(360deg); }
}`,
      component: 'animated-wave'
    },
    {
      id: 'neon-glow',
      title: 'Neon Glow Effect',
      description: 'Electric neon glow with pulsing animation',
      css: `.neon-glow {
  width: 280px;
  height: 180px;
  background: #0a0a0a;
  border: 2px solid #00ffff;
  border-radius: 15px;
  position: relative;
  box-shadow: 
    0 0 20px #00ffff,
    inset 0 0 20px rgba(0, 255, 255, 0.1);
  animation: neon-pulse 2s ease-in-out infinite alternate;
}

.neon-glow::before {
  content: 'NEON';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #00ffff;
  font-size: 2rem;
  font-weight: bold;
  text-shadow: 0 0 10px #00ffff;
  animation: neon-flicker 1.5s ease-in-out infinite;
}

@keyframes neon-pulse {
  from { box-shadow: 0 0 20px #00ffff, inset 0 0 20px rgba(0, 255, 255, 0.1); }
  to { box-shadow: 0 0 30px #00ffff, inset 0 0 30px rgba(0, 255, 255, 0.2); }
}

@keyframes neon-flicker {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}`,
      component: 'neon-glow'
    },
    {
      id: 'morphing-shapes',
      title: 'Morphing Shapes',
      description: 'CSS shapes that morph between different forms',
      css: `.morphing-shapes {
  width: 250px;
  height: 250px;
  background: linear-gradient(45deg, #ff9a9e, #fecfef);
  border-radius: 50%;
  position: relative;
  animation: morph 4s ease-in-out infinite;
}

@keyframes morph {
  0% { 
    border-radius: 50%;
    transform: rotate(0deg) scale(1);
  }
  25% { 
    border-radius: 20px;
    transform: rotate(90deg) scale(1.1);
  }
  50% { 
    border-radius: 50% 20px 50% 20px;
    transform: rotate(180deg) scale(0.9);
  }
  75% { 
    border-radius: 20px 50% 20px 50%;
    transform: rotate(270deg) scale(1.05);
  }
  100% { 
    border-radius: 50%;
    transform: rotate(360deg) scale(1);
  }
}`,
      component: 'morphing-shapes'
    },
    {
      id: 'holographic',
      title: 'Holographic Effect',
      description: 'Rainbow holographic gradient with shimmer',
      css: `.holographic {
  width: 300px;
  height: 200px;
  background: linear-gradient(
    45deg,
    #ff006e 0%,
    #8338ec 14%,
    #3a86ff 28%,
    #06ffa5 42%,
    #ffbe0b 56%,
    #fb5607 70%,
    #ff006e 84%,
    #8338ec 100%
  );
  background-size: 300% 300%;
  border-radius: 20px;
  position: relative;
  animation: holographic-shift 3s ease-in-out infinite;
}

.holographic::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    45deg,
    transparent 30%,
    rgba(255, 255, 255, 0.3) 50%,
    transparent 70%
  );
  animation: shimmer 2s ease-in-out infinite;
  border-radius: 20px;
}

@keyframes holographic-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}`,
      component: 'holographic'
    },
    {
      id: 'glass-morphism',
      title: 'Glass Morphism',
      description: 'Modern glass effect with backdrop blur',
      css: `.glass-morphism {
  width: 280px;
  height: 180px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  position: relative;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.glass-morphism::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 20px;
  right: 20px;
  bottom: 20px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}`,
      component: 'glass-morphism'
    },
    {
      id: 'floating-particles',
      title: 'Floating Particles',
      description: 'Animated floating particles effect',
      css: `.floating-particles {
  width: 300px;
  height: 200px;
  background: radial-gradient(circle at center, #1a1a2e, #16213e);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
}

.floating-particles::before,
.floating-particles::after {
  content: '';
  position: absolute;
  width: 4px;
  height: 4px;
  background: #fff;
  border-radius: 50%;
  animation: float 3s ease-in-out infinite;
}

.floating-particles::before {
  top: 20%;
  left: 20%;
  animation-delay: 0s;
}

.floating-particles::after {
  top: 60%;
  right: 20%;
  animation-delay: 1.5s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) scale(1); opacity: 0.7; }
  50% { transform: translateY(-20px) scale(1.2); opacity: 1; }
}`,
      component: 'floating-particles'
    }
  ];

  const handleCopyCSS = async (css: string, id: string) => {
    try {
      await navigator.clipboard.writeText(css);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy CSS:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            CSS Art Gallery
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore beautiful CSS art pieces. Click on any piece to copy its CSS code and use it in your own projects.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {cssArtPieces.map((art) => (
            <CSSArtCard
              key={art.id}
              {...art}
              onCopyCSS={() => handleCopyCSS(art.css, art.id)}
              isCopied={copiedId === art.id}
            />
          ))}
        </div>

        <footer className="text-center mt-16 text-gray-400">
          <p>Built with Next.js and Tailwind CSS • Copy and use any CSS art piece</p>
        </footer>
      </div>
    </div>
  );
}
