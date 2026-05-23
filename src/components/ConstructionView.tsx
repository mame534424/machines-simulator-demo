import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, MousePointer2, Gauge } from 'lucide-react';

export const ConstructionView: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [speed, setSpeed] = useState(20);

  const windingData = [
    { phase: 'A', polarity: '+', color: '#ef4444', description: 'Phase A - Start' },
    { phase: 'C', polarity: '-', color: '#a855f7', description: 'Phase C - Return' },
    { phase: 'B', polarity: '+', color: '#fbbf24', description: 'Phase B - Start' },
    { phase: 'A', polarity: '-', color: '#ef4444', description: 'Phase A - Return' },
    { phase: 'C', polarity: '+', color: '#a855f7', description: 'Phase C - Start' },
    { phase: 'B', polarity: '-', color: '#fbbf24', description: 'Phase B - Return' },
    { phase: 'A', polarity: '+', color: '#ef4444', description: 'Phase A - Start' },
    { phase: 'C', polarity: '-', color: '#a855f7', description: 'Phase C - Return' },
    { phase: 'B', polarity: '+', color: '#fbbf24', description: 'Phase B - Start' },
    { phase: 'A', polarity: '-', color: '#ef4444', description: 'Phase A - Return' },
    { phase: 'C', polarity: '+', color: '#a855f7', description: 'Phase C - Start' },
    { phase: 'B', polarity: '-', color: '#fbbf24', description: 'Phase B - Return' },
  ];

  return (
    <div className="flex flex-col gap-8 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 flex flex-col items-center justify-center min-h-[550px] overflow-hidden relative">
          <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full z-10">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Interactive 3D View</span>
          </div>

          <div className="absolute top-4 right-4 flex flex-col items-end gap-2 z-10">
            <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase">
              <MousePointer2 className="w-3 h-3" />
              Click slots to inspect
            </div>
          </div>

          <div className="absolute bottom-4 right-4 bg-zinc-950/80 p-3 rounded-lg border border-zinc-800 backdrop-blur-sm z-10 w-48">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-zinc-500 uppercase flex items-center gap-1">
                <Gauge className="w-3 h-3" />
                Rotor Speed
              </span>
              <span className="text-[10px] font-mono text-blue-400">{speed}%</span>
            </div>
            <input 
              type="range" min="0" max="100" step="1"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full accent-blue-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <svg viewBox="0 0 600 600" className="w-full max-w-[500px] drop-shadow-2xl">
            <defs>
              <linearGradient id="statorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3f3f46" />
                <stop offset="100%" stopColor="#18181b" />
              </linearGradient>
              <linearGradient id="rotorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#71717a" />
                <stop offset="100%" stopColor="#3f3f46" />
              </linearGradient>
              <linearGradient id="copperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
              <filter id="slotGlow">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Stator Assembly (Exploded Up) */}
            <motion.g
              initial={{ y: -50 }}
              animate={{ y: -60 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            >
              {/* Outer Shell */}
              <path d="M 150 150 L 150 250 Q 150 280 300 280 Q 450 280 450 250 L 450 150 Q 450 120 300 120 Q 150 120 150 150" fill="url(#statorGrad)" stroke="#52525b" strokeWidth="1" />
              
              {/* Cooling Fins (Vents) */}
              {[...Array(8)].map((_, i) => {
                const x = 150 + (i * 300) / 7;
                return (
                  <rect key={`fin-${i}`} x={x-2} y="130" width="4" height="140" fill="#3f3f46" rx="1" opacity="0.6" />
                );
              })}

              <ellipse cx="300" cy="150" rx="150" ry="40" fill="#27272a" stroke="#52525b" strokeWidth="1" />
              
              {/* Inner Core Slots */}
              <ellipse cx="300" cy="150" rx="120" ry="32" fill="#18181b" stroke="#3f3f46" strokeWidth="1" />
              
              {/* Windings (Interactive Slots) */}
              {windingData.map((slot, i) => {
                const angle = (i * 360) / 12;
                const x = 300 + Math.cos((angle * Math.PI) / 180) * 135;
                const y = 150 + Math.sin((angle * Math.PI) / 180) * 35;
                const isSelected = selectedSlot === i;

                return (
                  <g 
                    key={`winding-${i}`} 
                    className="cursor-pointer group"
                    onClick={() => setSelectedSlot(isSelected ? null : i)}
                  >
                    <rect 
                      x={x-6} y={y} width="12" height="100" 
                      fill={isSelected ? slot.color : "#3f3f46"} 
                      opacity={isSelected ? 0.8 : 0.2} 
                      rx="3"
                      className="transition-all duration-300 group-hover:opacity-50"
                      style={{ filter: isSelected ? 'url(#slotGlow)' : 'none' }}
                    />
                    <rect 
                      x={x-2} y={y+10} width="4" height="80" 
                      fill={slot.color} 
                      opacity={isSelected ? 1 : 0.4} 
                      rx="1"
                      className="transition-all duration-300"
                    />
                  </g>
                );
              })}
              
              <text x="460" y="150" className="text-[10px] font-bold fill-zinc-500 uppercase">Stator Frame</text>
              <text x="460" y="165" className="text-[8px] fill-zinc-600 uppercase">with Cooling Fins</text>
            </motion.g>

            {/* Rotor Assembly (Exploded Down) */}
            <motion.g
              initial={{ y: 50 }}
              animate={{ y: 60 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            >
              {/* Rotating Part */}
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ 
                  duration: speed === 0 ? 0 : 20 / (speed / 20), 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
                style={{ originX: "300px", originY: "350px" }}
              >
                {/* Shaft */}
                <rect x="290" y="200" width="20" height="300" fill="#a1a1aa" rx="10" />
                
                {/* Rotor Core */}
                <path d="M 220 300 L 220 400 Q 220 430 300 430 Q 380 430 380 400 L 380 300 Q 380 270 300 270 Q 220 270 220 300" fill="url(#rotorGrad)" stroke="#52525b" strokeWidth="1" />
                <ellipse cx="300" cy="300" rx="80" ry="25" fill="#52525b" stroke="#71717a" strokeWidth="1" />

                {/* Rotor Bars */}
                {[...Array(10)].map((_, i) => {
                  const angle = (i * 360) / 10;
                  const x = 300 + Math.cos((angle * Math.PI) / 180) * 70;
                  const y = 300 + Math.sin((angle * Math.PI) / 180) * 20;
                  return (
                    <rect key={`bar-${i}`} x={x-2} y={y} width="4" height="100" fill="url(#copperGrad)" rx="2" />
                  );
                })}
                
                {/* End Rings */}
                <ellipse cx="300" cy="300" rx="75" ry="22" fill="none" stroke="#f59e0b" strokeWidth="3" opacity="0.5" />
                <ellipse cx="300" cy="400" rx="75" ry="22" fill="none" stroke="#f59e0b" strokeWidth="3" opacity="0.5" />
              </motion.g>

              {/* Bearings (Static Labels) */}
              <g>
                <rect x="285" y="210" width="30" height="15" fill="#71717a" rx="2" stroke="#3f3f46" strokeWidth="1" opacity="0.8" />
                <text x="320" y="222" className="text-[8px] fill-zinc-500 font-bold uppercase">Upper Bearing</text>
                
                <rect x="285" y="460" width="30" height="15" fill="#71717a" rx="2" stroke="#3f3f46" strokeWidth="1" opacity="0.8" />
                <text x="320" y="472" className="text-[8px] fill-zinc-500 font-bold uppercase">Lower Bearing</text>
              </g>
              
              <text x="400" y="350" className="text-[10px] font-bold fill-zinc-500 uppercase">Rotor Assembly</text>
            </motion.g>

            {/* Connecting Lines (Visualizing the Air Gap) */}
            <g opacity="0.1" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4">
              <line x1="300" y1="200" x2="300" y2="270" />
              <ellipse cx="300" cy="235" rx="120" ry="32" fill="none" />
            </g>
          </svg>

          {/* Slot Detail Card */}
          <AnimatePresence>
            {selectedSlot !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="absolute bottom-8 left-8 right-8 bg-zinc-950/90 border border-zinc-800 p-4 rounded-xl backdrop-blur-md shadow-2xl z-30"
              >
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: `${windingData[selectedSlot].color}20`, border: `1px solid ${windingData[selectedSlot].color}40` }}
                  >
                    <span className="text-xl font-bold" style={{ color: windingData[selectedSlot].color }}>
                      {windingData[selectedSlot].phase}{windingData[selectedSlot].polarity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-zinc-100">Stator Slot #{selectedSlot + 1}</h4>
                      <button 
                        onClick={() => setSelectedSlot(null)}
                        className="text-zinc-500 hover:text-zinc-300 transition-colors"
                      >
                        Close
                      </button>
                    </div>
                    <p className="text-xs text-zinc-400 mb-2">{windingData[selectedSlot].description}</p>
                    <div className="flex items-center gap-2">
                      <div className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-bold text-zinc-500 uppercase">
                        3-Phase Balanced
                      </div>
                      <div className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-bold text-zinc-500 uppercase">
                        Distributed Winding
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-2xl font-bold text-zinc-100 mb-2">Constructional Features</h2>
            <p className="text-zinc-400 leading-relaxed">
              An induction machine consists of two main parts: the stationary <strong>Stator</strong> and the rotating <strong>Rotor</strong>.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg">
              <h3 className="text-zinc-100 font-semibold mb-1 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                Stator
              </h3>
              <p className="text-sm text-zinc-400">
                Consists of a laminated steel core with slots that house the 3-phase windings. When energized, these windings create a rotating magnetic field.
              </p>
            </div>

            <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg">
              <h3 className="text-zinc-100 font-semibold mb-1 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-400" />
                Rotor (Squirrel Cage)
              </h3>
              <p className="text-sm text-zinc-400">
                The most common type. It consists of heavy copper or aluminum bars short-circuited by end rings. No external electrical connection is needed.
              </p>
            </div>

            <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg">
              <h3 className="text-zinc-100 font-semibold mb-1 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-zinc-500" />
                Mechanical Support
              </h3>
              <p className="text-sm text-zinc-400">
                Includes <strong>Bearings</strong> for smooth rotation, a <strong>Shaft</strong> to transmit torque, and <strong>Cooling Fins</strong> on the frame to dissipate heat generated by losses.
              </p>
            </div>

            <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
              <h3 className="text-blue-400 font-semibold mb-1 flex items-center gap-2 text-sm">
                <Info className="w-4 h-4" />
                Interactive Inspection
              </h3>
              <p className="text-xs text-zinc-500">
                Click on the individual stator slots in the 3D view to see how the 3-phase windings (A, B, C) are distributed around the core.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
