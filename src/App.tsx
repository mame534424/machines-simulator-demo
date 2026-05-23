import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, 
  Cpu, 
  Zap, 
  LineChart as ChartIcon, 
  BookOpen,
  Menu,
  X,
  Waves,
  Activity
} from 'lucide-react';
import { ConstructionView } from './components/ConstructionView';
import { OperationView } from './components/OperationView';
import { PerformanceView } from './components/PerformanceView';
import { RMFInductionView } from './components/RMFInductionView';
import { FEMAnalysisView } from './components/FEMAnalysisView';
import { cn } from './lib/utils';

type ViewType = 'construction' | 'rmf-induction' | 'operation' | 'performance' | 'fem-analysis' | 'theory';

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('construction');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: 'construction', label: 'Construction', icon: Cpu, color: 'text-blue-400' },
    { id: 'rmf-induction', label: 'RMF Induction', icon: Waves, color: 'text-cyan-400' },
    { id: 'operation', label: 'Principle of Operation', icon: Zap, color: 'text-amber-400' },
    { id: 'performance', label: 'Performance Curves', icon: ChartIcon, color: 'text-emerald-400' },
    { id: 'fem-analysis', label: 'FEM Simulation', icon: Activity, color: 'text-emerald-500' },
    { id: 'theory', label: 'Theory & Equations', icon: BookOpen, color: 'text-purple-400' },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-blue-500/30">
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/20">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold tracking-tight">IM Simulator</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
        >
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      <div className="flex h-[calc(100vh-65px)] lg:h-screen overflow-hidden">
        {/* Sidebar */}
        <aside 
          className={cn(
            "fixed inset-y-0 left-0 z-40 w-72 bg-zinc-900 border-r border-zinc-800 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
            !isSidebarOpen && "-translate-x-full"
          )}
        >
          <div className="p-6 h-full flex flex-col">
            <div className="hidden lg:flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-xl shadow-blue-900/30">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-tight text-white">Induction Machine</h1>
                <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">Simulator v1.0</p>
              </div>
            </div>

            <nav className="space-y-1 flex-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id as ViewType);
                    if (window.innerWidth < 1024) setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                    activeView === item.id 
                      ? "bg-zinc-800 text-white shadow-inner" 
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
                  )}
                >
                  <item.icon className={cn("w-5 h-5 transition-colors", activeView === item.id ? item.color : "group-hover:text-zinc-400")} />
                  <span className="font-medium text-sm">{item.label}</span>
                  {activeView === item.id && (
                    <motion.div 
                      layoutId="active-pill"
                      className="absolute left-0 w-1 h-6 bg-blue-500 rounded-r-full"
                    />
                  )}
                </button>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-zinc-800">
              <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                <p className="text-[10px] uppercase font-bold text-zinc-600 mb-2 tracking-tighter">Learning Progress</p>
                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-3/4" />
                </div>
                <p className="text-[10px] text-zinc-500 mt-2">75% of modules completed</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-zinc-950 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="max-w-6xl mx-auto"
            >
              {activeView === 'construction' && <ConstructionView />}
              {activeView === 'rmf-induction' && <RMFInductionView />}
              {activeView === 'operation' && <OperationView />}
              {activeView === 'performance' && <PerformanceView />}
              {activeView === 'fem-analysis' && <FEMAnalysisView />}
              {activeView === 'theory' && (
                <div className="p-8 space-y-8">
                  <div className="prose prose-invert max-w-none">
                    <h2 className="text-3xl font-bold text-zinc-100 mb-6">Theory & Fundamental Equations</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                        <h3 className="text-blue-400 font-bold mb-4">Synchronous Speed</h3>
                        <div className="bg-zinc-950 p-4 rounded-lg font-mono text-xl text-center mb-4 border border-zinc-800">
                          Ns = (120 × f) / P
                        </div>
                        <ul className="text-sm text-zinc-400 space-y-2">
                          <li>• <span className="text-zinc-200">f:</span> Supply frequency (Hz)</li>
                          <li>• <span className="text-zinc-200">P:</span> Number of poles</li>
                          <li>• <span className="text-zinc-200">Ns:</span> Speed of RMF (RPM)</li>
                        </ul>
                      </div>

                      <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                        <h3 className="text-amber-400 font-bold mb-4">Slip (s)</h3>
                        <div className="bg-zinc-950 p-4 rounded-lg font-mono text-xl text-center mb-4 border border-zinc-800">
                          s = (Ns - Nr) / Ns
                        </div>
                        <ul className="text-sm text-zinc-400 space-y-2">
                          <li>• <span className="text-zinc-200">Ns:</span> Synchronous speed</li>
                          <li>• <span className="text-zinc-200">Nr:</span> Rotor speed</li>
                          <li>• <span className="text-zinc-200">s:</span> Fractional slip (0 to 1)</li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 p-6 bg-zinc-900 rounded-2xl border border-zinc-800">
                      <h3 className="text-emerald-400 font-bold mb-4">Torque Equation (Simplified)</h3>
                      <div className="bg-zinc-950 p-6 rounded-lg font-mono text-lg text-center mb-4 border border-zinc-800 overflow-x-auto">
                        T = (3 / ωs) × [V² × (R₂/s)] / [(R₁ + R₂/s)² + (X₁ + X₂)²]
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        This equation describes the relationship between developed torque and slip. It shows that torque is highly dependent on the square of the supply voltage and the rotor resistance.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
