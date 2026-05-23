import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Activity, Info } from 'lucide-react';
import { cn } from '../lib/utils';

export const FEMAnalysisView: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [manualAngle, setManualAngle] = useState(0);
  const [magnitude, setMagnitude] = useState(80);

  useEffect(() => {
    if (!isAutoRotate) return;
    const interval = setInterval(() => {
      setTime(prev => (prev + 0.05) % (2 * Math.PI));
    }, 50);
    return () => clearInterval(interval);
  }, [isAutoRotate]);

  const currentAngle = isAutoRotate ? (time * 180 / Math.PI) : manualAngle;

  return (
    <div className="flex flex-col gap-8 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* FEM Visualization */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[550px] overflow-hidden relative">
          <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">FEM Flux Density Simulation</span>
          </div>

          <div className="absolute top-4 right-4 flex items-center gap-4">
            <button 
              onClick={() => setIsAutoRotate(!isAutoRotate)}
              className={cn(
                "px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-colors",
                isAutoRotate ? "bg-emerald-500 text-white" : "bg-zinc-800 text-zinc-400"
              )}
            >
              {isAutoRotate ? "Auto Rotate" : "Manual"}
            </button>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-4 bg-zinc-950/80 p-4 rounded-xl border border-zinc-800 backdrop-blur-md z-20">
            {!isAutoRotate && (
              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Phase Angle: {manualAngle}°</label>
                <input 
                  type="range" min="0" max="360" step="1"
                  value={manualAngle}
                  onChange={(e) => setManualAngle(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            )}
            <div>
              <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Flux Magnitude: {magnitude}%</label>
              <input 
                type="range" min="0" max="100" step="1"
                value={magnitude}
                onChange={(e) => setMagnitude(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>

          <svg viewBox="0 0 500 500" className="w-full max-w-[450px]">
            <defs>
              <radialGradient id="fluxHeat" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.8 * (magnitude / 100)} />
                <stop offset="50%" stopColor="#fbbf24" stopOpacity={0.6 * (magnitude / 100)} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.2 * (magnitude / 100)} />
              </radialGradient>
              
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Stator Core */}
            <circle cx="250" cy="250" r="200" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
            
            {/* FEM Mesh (Simplified) */}
            <g opacity="0.1" stroke="#52525b" strokeWidth="0.5">
              {[...Array(12)].map((_, i) => (
                <circle key={`mesh-c-${i}`} cx="250" cy="250" r={40 + i * 15} fill="none" />
              ))}
              {[...Array(36)].map((_, i) => {
                const angle = (i * 360) / 36;
                const rad = (angle * Math.PI) / 180;
                return (
                  <line key={`mesh-l-${i}`} x1="250" y1="250" x2={250 + Math.cos(rad) * 200} y2={250 + Math.sin(rad) * 200} />
                );
              })}
            </g>

            {/* Flux Density Contours & Field Lines */}
            <g transform={`rotate(${currentAngle}, 250, 250)`}>
              {/* 4-Pole Flux Distribution */}
              {[...Array(4)].map((_, i) => {
                const angle = (i * 90);
                return (
                  <g key={`pole-${i}`} transform={`rotate(${angle}, 250, 250)`}>
                    {/* High Flux Density Areas */}
                    <ellipse 
                      cx="250" cy="100" rx="60" ry="40" 
                      fill="url(#fluxHeat)" 
                      filter="url(#glow)"
                    />
                    
                    {/* Enhanced Closed-Loop Flux Lines */}
                    <g opacity={magnitude / 100}>
                      {/* Loop to adjacent pole via Stator Back-iron */}
                      <path 
                        d="M 250 80 Q 300 80 320 120" 
                        fill="none" 
                        stroke="#fbbf24" 
                        strokeWidth="1.5" 
                        strokeDasharray="4 4"
                        opacity="0.6"
                      />
                      <path 
                        d="M 250 60 Q 320 60 350 120" 
                        fill="none" 
                        stroke="#fbbf24" 
                        strokeWidth="1" 
                        strokeDasharray="4 4"
                        opacity="0.3"
                      />

                      {/* Loop through Rotor Core */}
                      <path 
                        d="M 250 120 Q 250 250 350 250" 
                        fill="none" 
                        stroke="#fbbf24" 
                        strokeWidth="1.5" 
                        strokeDasharray="4 4"
                        opacity="0.6"
                      />
                      <path 
                        d="M 230 120 Q 230 230 350 230" 
                        fill="none" 
                        stroke="#fbbf24" 
                        strokeWidth="1" 
                        strokeDasharray="4 4"
                        opacity="0.3"
                      />
                    </g>
                  </g>
                );
              })}
            </g>

            {/* Resultant RMF Vector */}
            <g transform={`rotate(${currentAngle}, 250, 250)`} opacity={magnitude / 100}>
              <line x1="250" y1="250" x2="250" y2={250 - (magnitude * 1.5)} stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
              <path d={`M 245 ${260 - (magnitude * 1.5)} L 250 ${250 - (magnitude * 1.5)} L 255 ${260 - (magnitude * 1.5)}`} fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
              <text x="260" y={280 - (magnitude * 1.5)} fill="#fbbf24" className="text-[12px] font-bold italic">RMF Vector</text>
            </g>

            {/* Rotor Core */}
            <circle cx="250" cy="250" r="120" fill="#27272a" stroke="#52525b" strokeWidth="2" />
            
            {/* Rotor Bars with Induced Current Glow */}
            {[...Array(18)].map((_, i) => {
              const angle = (i * 360) / 18;
              const x = 250 + Math.cos((angle * Math.PI) / 180) * 110;
              const y = 250 + Math.sin((angle * Math.PI) / 180) * 110;
              
              // Simulate induced current based on position relative to poles and magnitude
              const intensity = Math.abs(Math.sin((angle * 2 - currentAngle * 2) * Math.PI / 180)) * (magnitude / 100);
              
              return (
                <circle 
                  key={`rotor-bar-${i}`} 
                  cx={x} cy={y} r="4" 
                  fill={intensity > 0.6 ? "#ef4444" : "#fbbf24"} 
                  className="transition-colors duration-200"
                  style={{ 
                    filter: intensity > 0.6 ? `drop-shadow(0 0 ${4 * (magnitude/100)}px #ef4444)` : 'none',
                    opacity: 0.3 + (intensity * 0.7)
                  }}
                />
              );
            })}

            {/* Center Shaft */}
            <circle cx="250" cy="250" r="30" fill="#3f3f46" stroke="#71717a" strokeWidth="2" />
          </svg>

          {/* Legend */}
          <div className="absolute bottom-6 right-6 bg-zinc-950/80 border border-zinc-800 p-3 rounded-lg backdrop-blur-sm">
            <div className="text-[10px] font-bold text-zinc-500 uppercase mb-2">Flux Density (T)</div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-red-500" />
                <span className="text-[10px] text-zinc-400">1.8 - 2.0 (Saturation)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-amber-400" />
                <span className="text-[10px] text-zinc-400">1.2 - 1.5 (Normal)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-blue-500" />
                <span className="text-[10px] text-zinc-400">0.0 - 0.5 (Low)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Details */}
        <div className="flex flex-col gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-zinc-100 mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-emerald-400" />
              FEM Analysis Insights
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              Finite Element Method (FEM) simulation allows us to visualize the electromagnetic behavior within the machine's geometry that analytical equations cannot easily capture.
            </p>

            <div className="space-y-4">
              <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                <h4 className="text-sm font-bold text-zinc-200 mb-2">Magnetic Saturation</h4>
                <p className="text-xs text-zinc-500">
                  The red areas indicate regions of high flux density, typically near the stator teeth. Designers use FEM to ensure the core material doesn't saturate excessively, which would increase losses.
                </p>
              </div>

              <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                <h4 className="text-sm font-bold text-zinc-200 mb-2">Flux Leakage</h4>
                <p className="text-xs text-zinc-500">
                  FEM results show "leakage flux" that doesn't cross the air gap. This contributes to the machine's reactance but doesn't produce useful torque.
                </p>
              </div>

              <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                <h4 className="text-sm font-bold text-zinc-200 mb-2">Eddy Currents</h4>
                <p className="text-xs text-zinc-500">
                  The simulation accounts for induced currents in the rotor bars and the resulting "armature reaction" that distorts the main field.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <Activity className="w-5 h-5 text-emerald-400" />
              <span className="font-bold text-emerald-400 text-sm">Simulation Status</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-[10px] text-zinc-500 uppercase font-bold">Mesh Nodes</div>
                <div className="text-lg font-mono text-zinc-200">42,850</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase font-bold">Convergence</div>
                <div className="text-lg font-mono text-emerald-400">99.98%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
