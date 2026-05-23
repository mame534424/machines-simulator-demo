import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Zap, RotateCw, Activity } from 'lucide-react';

export const OperationView: React.FC = () => {
  const [poles, setPoles] = useState(4);
  const [frequency, setFrequency] = useState(50);
  const [slip, setSlip] = useState(0.05);

  const syncSpeed = (120 * frequency) / poles;
  const rotorSpeed = syncSpeed * (1 - slip);

  return (
    <div className="flex flex-col gap-8 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-6 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-zinc-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            Simulation Parameters
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2 flex justify-between">
                Number of Poles (P) <span>{poles}</span>
              </label>
              <select 
                value={poles} 
                onChange={(e) => setPoles(Number(e.target.value))}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {[2, 4, 6, 8].map(p => <option key={p} value={p}>{p} Poles</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2 flex justify-between">
                Frequency (f) <span>{frequency} Hz</span>
              </label>
              <input 
                type="range" min="10" max="100" step="1"
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2 flex justify-between">
                Slip (s) <span>{(slip * 100).toFixed(1)}%</span>
              </label>
              <input 
                type="range" min="0" max="0.2" step="0.005"
                value={slip}
                onChange={(e) => setSlip(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500">Synchronous Speed (Ns):</span>
              <span className="text-blue-400 font-mono font-bold">{syncSpeed.toFixed(0)} RPM</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500">Rotor Speed (Nr):</span>
              <span className="text-emerald-400 font-mono font-bold">{rotorSpeed.toFixed(0)} RPM</span>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-xl p-8 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          </div>

          <div className="relative w-64 h-64">
            {/* RMF Visualization */}
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-dashed border-blue-500/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 60 / (syncSpeed / 60), repeat: Infinity, ease: "linear" }}
            >
              {[...Array(poles)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${(i * 360) / poles}deg) translateY(-120px) translateX(-50%)`
                  }}
                />
              ))}
            </motion.div>

            {/* Rotor Visualization */}
            <motion.div
              className="absolute inset-4 rounded-full bg-zinc-800 border-4 border-zinc-700 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 60 / (rotorSpeed / 60), repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-1 bg-zinc-600 absolute" />
              <div className="w-1 h-full bg-zinc-600 absolute" />
              <div className="w-12 h-12 rounded-full bg-zinc-700 border-2 border-zinc-600 flex items-center justify-center">
                <RotateCw className="w-6 h-6 text-zinc-500" />
              </div>
            </motion.div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="p-4 bg-zinc-900/80 border border-zinc-800 rounded-lg">
              <h4 className="text-blue-400 font-bold text-xs uppercase tracking-wider mb-2">Rotating Magnetic Field</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                A 3-phase supply creates a magnetic field that rotates at synchronous speed (Ns = 120f/P).
              </p>
            </div>
            <div className="p-4 bg-zinc-900/80 border border-zinc-800 rounded-lg">
              <h4 className="text-emerald-400 font-bold text-xs uppercase tracking-wider mb-2">Induced Torque</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                The RMF cuts rotor bars, inducing current. By Lenz's law, the rotor tries to catch the RMF, producing torque.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
