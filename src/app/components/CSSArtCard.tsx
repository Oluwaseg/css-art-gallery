'use client';

import { useState } from 'react';

interface CSSArtCardProps {
  id: string;
  title: string;
  description: string;
  css: string;
  component: string;
  onCopyCSS: () => void;
  isCopied: boolean;
}

export default function CSSArtCard({ 
  id, 
  title, 
  description, 
  css, 
  component, 
  onCopyCSS, 
  isCopied 
}: CSSArtCardProps) {
  const [showCSS, setShowCSS] = useState(false);

  const renderArtComponent = () => {
    switch (component) {
      case 'gradient-sunset':
        return (
          <div className="sunset-gradient">
            <style jsx>{`
              .sunset-gradient {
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
              }
            `}</style>
          </div>
        );

      case 'geometric-shapes':
        return (
          <div className="geometric-art">
            <style jsx>{`
              .geometric-art {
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
              }
            `}</style>
          </div>
        );

      case 'animated-wave':
        return (
          <div className="wave-animation">
            <style jsx>{`
              .wave-animation {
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
              }
            `}</style>
          </div>
        );

      case 'neon-glow':
        return (
          <div className="neon-glow">
            <style jsx>{`
              .neon-glow {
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
              }
            `}</style>
          </div>
        );

      case 'morphing-shapes':
        return (
          <div className="morphing-shapes">
            <style jsx>{`
              .morphing-shapes {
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
              }
            `}</style>
          </div>
        );

      case 'holographic':
        return (
          <div className="holographic">
            <style jsx>{`
              .holographic {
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
              }
            `}</style>
          </div>
        );

      case 'glass-morphism':
        return (
          <div className="glass-morphism">
            <style jsx>{`
              .glass-morphism {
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
              }
            `}</style>
          </div>
        );

      case 'floating-particles':
        return (
          <div className="floating-particles">
            <style jsx>{`
              .floating-particles {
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
              }
            `}</style>
          </div>
        );

      default:
        return <div className="w-full h-48 bg-gray-300 rounded-lg"></div>;
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="flex flex-col items-center space-y-4">
        <div className="flex justify-center">
          {renderArtComponent()}
        </div>
        
        <div className="text-center space-y-2">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="text-gray-300 text-sm">{description}</p>
        </div>

        <div className="flex gap-2 w-full">
          <button
            onClick={onCopyCSS}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              isCopied
                ? 'bg-green-500 text-white'
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            {isCopied ? '✓ Copied!' : 'Copy CSS'}
          </button>
          
          <button
            onClick={() => setShowCSS(!showCSS)}
            className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-white font-medium transition-all duration-200"
          >
            {showCSS ? 'Hide' : 'Show'} Code
          </button>
        </div>

        {showCSS && (
          <div className="w-full mt-4">
            <pre className="bg-gray-900/50 rounded-lg p-4 text-sm text-gray-300 overflow-x-auto border border-gray-700">
              <code>{css}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
