import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Info, Zap } from 'lucide-react';

export const RMFInductionView: React.FC = () => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => (prev + 0.05) % (2 * Math.PI));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Calculate phase values
  const phaseA = Math.sin(time);
  const phaseB = Math.sin(time - (2 * Math.PI) / 3);
  const phaseC = Math.sin(time - (4 * Math.PI) / 3);

  // Individual Vectors (pulsating along their axes)
  const vAx = phaseA;
  const vAy = 0;

  const vBx = phaseB * Math.cos((2 * Math.PI) / 3);
  const vBy = phaseB * Math.sin((2 * Math.PI) / 3);

  const vCx = phaseC * Math.cos((4 * Math.PI) / 3);
  const vCy = phaseC * Math.sin((4 * Math.PI) / 3);

  // Resultant Vector (Vector Sum)
  const resX = vAx + vBx + vCx;
  const resY = vAy + vBy + vCy;

  // Scaling for visualization
  const scale = 80;

  // Waveform data for the chart
  const chartData = useMemo(() => {
    const data = [];
    for (let i = 0; i <= 40; i++) {
      const t = (i / 20) * Math.PI;
      data.push({
        t: i,
        A: Math.sin(t),
        B: Math.sin(t - (2 * Math.PI) / 3),
        C: Math.sin(t - (4 * Math.PI) / 3),
      });
    }
    return data;
  }, []);

  const currentTimeIndex = Math.floor((time / (2 * Math.PI)) * 40);

  return (
    <div className="flex flex-col gap-8 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Vector Diagram */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[400px]">
          <h3 className="text-zinc-100 font-bold mb-8 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            Flux Vector Summation
          </h3>
          
          <svg viewBox="0 0 300 300" className="w-full max-w-[280px]">
            {/* Axis */}
            <line x1="150" y1="20" x2="150" y2="280" stroke="#27272a" strokeWidth="1" />
            <line x1="20" y1="150" x2="280" y2="150" stroke="#27272a" strokeWidth="1" />
            <circle cx="150" cy="150" r="100" fill="none" stroke="#27272a" strokeWidth="1" strokeDasharray="4 4" />

            {/* Phase Vectors (Individual) */}
            {/* Phase A (0 deg) */}
            <line 
              x1="150" y1="150" 
              x2={150 + vAx * scale} 
              y2={150 - vAy * scale} 
              stroke="#ef4444" strokeWidth="3" strokeLinecap="round"
            />
            {/* Phase B (120 deg) */}
            <line 
              x1="150" y1="150" 
              x2={150 + vBx * scale} 
              y2={150 - vBy * scale} 
              stroke="#3b82f6" strokeWidth="3" strokeLinecap="round"
            />
            {/* Phase C (240 deg) */}
            <line 
              x1="150" y1="150" 
              x2={150 + vCx * scale} 
              y2={150 - vCy * scale} 
              stroke="#10b981" strokeWidth="3" strokeLinecap="round"
            />

            {/* Resultant Vector */}
            <line 
              x1="150" y1="150" 
              x2={150 + resX * scale} 
              y2={150 - resY * scale} 
              stroke="#fbbf24" strokeWidth="5" strokeLinecap="round"
            />
            <circle cx={150 + resX * scale} cy={150 - resY * scale} r="4" fill="#fbbf24" />
            
            {/* Labels */}
            <text x="240" y="145" fill="#ef4444" fontSize="12" fontWeight="bold">ΦA</text>
            <text x="80" y="260" fill="#3b82f6" fontSize="12" fontWeight="bold">ΦB</text>
            <text x="80" y="40" fill="#10b981" fontSize="12" fontWeight="bold">ΦC</text>
            <text x={160 + resX * scale} y={140 - resY * scale} fill="#fbbf24" fontSize="14" fontWeight="bold">ΦR</text>
          </svg>

          <div className="mt-8 grid grid-cols-3 gap-4 w-full text-center">
            <div className="text-[10px] uppercase font-bold text-red-500">Phase A</div>
            <div className="text-[10px] uppercase font-bold text-blue-500">Phase B</div>
            <div className="text-[10px] uppercase font-bold text-emerald-500">Phase C</div>
          </div>
        </div>

        {/* Waveforms */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col">
          <h3 className="text-zinc-100 font-bold mb-6 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-400" />
            3-Phase Current Waveforms
          </h3>
          
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <YAxis hide domain={[-1.2, 1.2]} />
                <XAxis hide />
                <Line type="monotone" dataKey="A" stroke="#ef4444" strokeWidth={2} dot={false} isAnimationActive={false} />
                <Line type="monotone" dataKey="B" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
                <Line type="monotone" dataKey="C" stroke="#10b981" strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
            
            {/* Time Indicator */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-white/30 z-10"
              style={{ left: `${(currentTimeIndex / 40) * 100}%` }}
            />
          </div>

          <div className="mt-6 space-y-4">
            <p className="text-sm text-zinc-400 leading-relaxed">
              When 3-phase currents flow through windings displaced by 120°, they produce three pulsating fluxes. 
            </p>
            
            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
              <h4 className="text-xs font-bold text-zinc-200 uppercase mb-3">Live Calculation (θ = {((time * 180) / Math.PI).toFixed(0)}°)</h4>
              <div className="space-y-2 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-red-500">ΦA = sin(θ)</span>
                  <span className="text-zinc-300">{phaseA.toFixed(3)} Φm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-500">ΦB = sin(θ - 120°)</span>
                  <span className="text-zinc-300">{phaseB.toFixed(3)} Φm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-500">ΦC = sin(θ - 240°)</span>
                  <span className="text-zinc-300">{phaseC.toFixed(3)} Φm</span>
                </div>
                <div className="pt-2 border-t border-zinc-800 flex justify-between font-bold">
                  <span className="text-amber-400">Resultant ΦR</span>
                  <span className="text-amber-400">{(Math.sqrt(resX * resX + resY * resY)).toFixed(3)} Φm</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
              <h4 className="text-xs font-bold text-zinc-200 uppercase mb-3">Mathematical Verification</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-500">At θ = 0°:</span>
                  <span className="text-zinc-300 font-mono">ΦA=0, ΦB=-0.866, ΦC=0.866 → ΦR=1.5Φm</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-500">At θ = 60°:</span>
                  <span className="text-zinc-300 font-mono">ΦA=0.866, ΦB=-0.866, ΦC=0 → ΦR=1.5Φm</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-500">At θ = 120°:</span>
                  <span className="text-zinc-300 font-mono">ΦA=0.866, ΦB=0, ΦC=-0.866 → ΦR=1.5Φm</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
              <p className="text-xs text-zinc-300 font-medium">
                The mathematical sum of these three fluxes results in a <span className="text-amber-400">Resultant Flux (ΦR)</span> that:
              </p>
              <ul className="mt-2 space-y-1 text-[11px] text-zinc-500">
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-amber-400" />
                  Has a constant magnitude of 1.5 × Φmax
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-amber-400" />
                  Rotates at a constant speed (Synchronous Speed)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
