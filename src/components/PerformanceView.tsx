import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, Info } from 'lucide-react';

export const PerformanceView: React.FC = () => {
  // Simplified Induction Motor Torque Equation
  // T = (3 * V^2 * R2/s) / (ws * [(R1 + R2/s)^2 + (X1 + X2)^2])
  
  const generateData = () => {
    const data = [];
    const V = 230; // Phase voltage
    const R1 = 0.5;
    const X1 = 1.2;
    const R2 = 0.4;
    const X2 = 1.0;
    const f = 50;
    const P = 4;
    const ws = (2 * Math.PI * f) / (P / 2);

    for (let s = 0.001; s <= 1.0; s += 0.01) {
      const Nr = (120 * f / P) * (1 - s);
      const torque = (3 * Math.pow(V, 2) * (R2 / s)) / (ws * (Math.pow(R1 + R2 / s, 2) + Math.pow(X1 + X2, 2)));
      data.push({
        speed: Math.round(Nr),
        torque: parseFloat(torque.toFixed(2)),
        slip: parseFloat(s.toFixed(3))
      });
    }
    return data.reverse(); // Speed from 0 to Ns
  };

  const data = useMemo(() => generateData(), []);
  const maxTorque = Math.max(...data.map(d => d.torque));
  const breakdownSpeed = data.find(d => d.torque === maxTorque)?.speed;

  return (
    <div className="flex flex-col gap-8 p-6">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              Torque-Speed Characteristic
            </h3>
            <p className="text-zinc-400 text-sm">Typical performance curve for a Squirrel Cage Induction Motor</p>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <div className="text-xs text-zinc-500 uppercase font-bold">Max Torque</div>
              <div className="text-emerald-400 font-mono font-bold">{maxTorque.toFixed(1)} Nm</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-zinc-500 uppercase font-bold">Breakdown Speed</div>
              <div className="text-blue-400 font-mono font-bold">{breakdownSpeed} RPM</div>
            </div>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis 
                dataKey="speed" 
                stroke="#71717a" 
                fontSize={12}
                label={{ value: 'Speed (RPM)', position: 'bottom', offset: 10, fill: '#71717a' }}
              />
              <YAxis 
                stroke="#71717a" 
                fontSize={12}
                label={{ value: 'Torque (Nm)', angle: -90, position: 'insideLeft', fill: '#71717a' }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }}
                itemStyle={{ color: '#10b981' }}
                labelStyle={{ color: '#71717a' }}
              />
              <ReferenceLine x={1500} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Ns', fill: '#ef4444', fontSize: 10 }} />
              <Line 
                type="monotone" 
                dataKey="torque" 
                stroke="#10b981" 
                strokeWidth={3} 
                dot={false}
                activeDot={{ r: 6, fill: '#10b981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-xl">
          <div className="flex items-center gap-2 mb-3 text-zinc-100 font-semibold">
            <Info className="w-4 h-4 text-blue-400" />
            Starting Torque
          </div>
          <p className="text-sm text-zinc-400">
            The torque produced at zero speed (s=1). Induction motors have moderate starting torque, which can be improved by increasing rotor resistance.
          </p>
        </div>

        <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-xl">
          <div className="flex items-center gap-2 mb-3 text-zinc-100 font-semibold">
            <Info className="w-4 h-4 text-emerald-400" />
            Pull-out Torque
          </div>
          <p className="text-sm text-zinc-400">
            Also known as breakdown torque. It is the maximum torque the motor can produce. If the load exceeds this, the motor will stall.
          </p>
        </div>

        <div className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-xl">
          <div className="flex items-center gap-2 mb-3 text-zinc-100 font-semibold">
            <Info className="w-4 h-4 text-amber-400" />
            Stable Region
          </div>
          <p className="text-sm text-zinc-400">
            The region between breakdown torque and synchronous speed. This is where the motor normally operates under load.
          </p>
        </div>
      </div>
    </div>
  );
};
