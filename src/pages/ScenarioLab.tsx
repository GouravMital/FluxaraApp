import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { computedRoutes } from '@/data/routes';
import { 
  SlidersHorizontal, 
  Play, 
  RotateCcw,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Ban,
  Clock,
  Zap,
  LineChart
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';

interface Scenario {
  fxShock: number;
  offshoreban: boolean;
  priorityTime: boolean;
  riskTolerance: number;
}

const defaultScenario: Scenario = {
  fxShock: 0,
  offshoreban: false,
  priorityTime: false,
  riskTolerance: 50,
};

export default function ScenarioLab() {
  const [scenario, setScenario] = useState<Scenario>(defaultScenario);
  const [isSimulating, setIsSimulating] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleSliderChange = (key: keyof Scenario, value: number) => {
    setScenario(prev => ({ ...prev, [key]: value }));
  };

  const handleToggle = (key: keyof Scenario) => {
    setScenario(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const runSimulation = () => {
    setIsSimulating(true);
    
    // Simulate processing
    setTimeout(() => {
      // Calculate adjusted metrics based on scenario
      const fxImpact = 1 + (scenario.fxShock / 100);
      const riskMultiplier = scenario.riskTolerance / 50;
      
      const adjustedRoutes = computedRoutes.map(route => {
        let adjustedCost = route.totalCost * fxImpact;
        let adjustedRisk = route.totalRisk;
        
        if (scenario.offshoreban && route.strategy === 'aggressive') {
          adjustedCost *= 1.5;
          adjustedRisk = 90;
        }
        
        if (scenario.priorityTime) {
          adjustedCost *= 1.1;
        }
        
        return {
          ...route,
          adjustedCost: Math.round(adjustedCost),
          adjustedRisk: Math.min(Math.round(adjustedRisk * riskMultiplier), 100),
          isViable: !(scenario.offshoreban && route.strategy === 'aggressive'),
        };
      });

      // Generate projection data
      const projectionData = Array.from({ length: 12 }, (_, i) => ({
        month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
        safe: 100 + Math.random() * 10 - 5 + (scenario.fxShock * 0.5),
        balanced: 100 + Math.random() * 15 - 7 + (scenario.fxShock * 0.8),
        aggressive: scenario.offshoreban ? 60 : 100 + Math.random() * 25 - 10 + (scenario.fxShock * 1.2),
      }));

      setResults({
        routes: adjustedRoutes,
        projection: projectionData,
        recommendation: scenario.offshoreban 
          ? 'Netherlands route recommended due to offshore restrictions'
          : scenario.fxShock > 5 
            ? 'Consider hedging instruments for FX exposure'
            : 'Current scenario supports all route options',
      });
      
      setIsSimulating(false);
    }, 1500);
  };

  const resetScenario = () => {
    setScenario(defaultScenario);
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/20">
              <SlidersHorizontal className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">Scenario Lab</h1>
              <p className="text-xs text-muted-foreground">
                What-if analysis for forward-looking treasury decisions
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={resetScenario}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button variant="glow" size="sm" onClick={runSimulation} disabled={isSimulating}>
              {isSimulating ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                  Simulating...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Run Simulation
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls Panel */}
          <div className="space-y-4">
            <h2 className="text-sm font-medium text-foreground flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Scenario Parameters
            </h2>

            {/* FX Shock Slider */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-warning" />
                  <span className="text-sm font-medium text-foreground">FX Shock</span>
                </div>
                <span className={cn(
                  "text-sm font-mono",
                  scenario.fxShock > 5 ? "text-risk" : scenario.fxShock > 0 ? "text-warning" : "text-success"
                )}>
                  {scenario.fxShock > 0 ? '+' : ''}{scenario.fxShock}%
                </span>
              </div>
              <input
                type="range"
                min="-10"
                max="15"
                value={scenario.fxShock}
                onChange={(e) => handleSliderChange('fxShock', parseInt(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <p className="text-xs text-muted-foreground">
                Simulate INR/USD exchange rate volatility
              </p>
            </motion.div>

            {/* Risk Tolerance Slider */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-risk" />
                  <span className="text-sm font-medium text-foreground">Risk Tolerance</span>
                </div>
                <span className="text-sm font-mono text-foreground">
                  {scenario.riskTolerance}%
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={scenario.riskTolerance}
                onChange={(e) => handleSliderChange('riskTolerance', parseInt(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <p className="text-xs text-muted-foreground">
                Adjust acceptable risk threshold
              </p>
            </motion.div>

            {/* Toggle: Offshore Ban */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              onClick={() => handleToggle('offshoreban')}
              className={cn(
                "w-full glass rounded-xl p-4 flex items-center justify-between transition-all",
                scenario.offshoreban && "ring-2 ring-risk"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-lg",
                  scenario.offshoreban ? "bg-risk/20" : "bg-secondary"
                )}>
                  <Ban className={cn(
                    "w-4 h-4",
                    scenario.offshoreban ? "text-risk" : "text-muted-foreground"
                  )} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground">Offshore Ban</p>
                  <p className="text-xs text-muted-foreground">Block Mauritius route</p>
                </div>
              </div>
              <div className={cn(
                "w-12 h-6 rounded-full transition-colors relative",
                scenario.offshoreban ? "bg-risk" : "bg-secondary"
              )}>
                <div className={cn(
                  "absolute top-1 w-4 h-4 rounded-full bg-foreground transition-transform",
                  scenario.offshoreban ? "translate-x-7" : "translate-x-1"
                )} />
              </div>
            </motion.button>

            {/* Toggle: Prioritize Time */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => handleToggle('priorityTime')}
              className={cn(
                "w-full glass rounded-xl p-4 flex items-center justify-between transition-all",
                scenario.priorityTime && "ring-2 ring-primary"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-lg",
                  scenario.priorityTime ? "bg-primary/20" : "bg-secondary"
                )}>
                  <Clock className={cn(
                    "w-4 h-4",
                    scenario.priorityTime ? "text-primary" : "text-muted-foreground"
                  )} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground">Prioritize Speed</p>
                  <p className="text-xs text-muted-foreground">Faster routes (+10% cost)</p>
                </div>
              </div>
              <div className={cn(
                "w-12 h-6 rounded-full transition-colors relative",
                scenario.priorityTime ? "bg-primary" : "bg-secondary"
              )}>
                <div className={cn(
                  "absolute top-1 w-4 h-4 rounded-full bg-foreground transition-transform",
                  scenario.priorityTime ? "translate-x-7" : "translate-x-1"
                )} />
              </div>
            </motion.button>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-medium text-foreground flex items-center gap-2">
              <LineChart className="w-4 h-4 text-primary" />
              Simulation Results
            </h2>

            {results ? (
              <>
                {/* Recommendation Banner */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-xl p-4 border-l-4 border-primary"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">AI Recommendation</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{results.recommendation}</p>
                </motion.div>

                {/* Adjusted Routes */}
                <div className="grid grid-cols-3 gap-4">
                  {results.routes.map((route: any, index: number) => (
                    <motion.div
                      key={route.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className={cn(
                        "glass rounded-xl p-4 transition-all",
                        !route.isViable && "opacity-50"
                      )}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className={cn(
                          "text-xs font-medium px-2 py-1 rounded-full",
                          route.strategy === 'safe' ? "bg-success/20 text-success" :
                          route.strategy === 'balanced' ? "bg-warning/20 text-warning" :
                          "bg-risk/20 text-risk"
                        )}>
                          {route.strategy}
                        </span>
                        {!route.isViable && (
                          <Ban className="w-4 h-4 text-risk" />
                        )}
                      </div>
                      <p className="text-sm font-medium text-foreground mb-2">{route.name}</p>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Adj. Cost</span>
                          <span className="font-mono text-foreground">{route.adjustedCost} bps</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Adj. Risk</span>
                          <span className={cn(
                            "font-mono",
                            route.adjustedRisk < 30 ? "text-success" :
                            route.adjustedRisk < 60 ? "text-warning" : "text-risk"
                          )}>
                            {route.adjustedRisk}%
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Projection Chart */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass rounded-xl p-4"
                >
                  <h3 className="text-sm font-medium text-foreground mb-4">12-Month Cost Projection</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={results.projection}>
                        <defs>
                          <linearGradient id="safeGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="balancedGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#eab308" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="aggressiveGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 18%)" />
                        <XAxis dataKey="month" stroke="hsl(215 20% 55%)" fontSize={10} />
                        <YAxis stroke="hsl(215 20% 55%)" fontSize={10} />
                        <Tooltip 
                          contentStyle={{ 
                            background: 'hsl(222 47% 11%)', 
                            border: '1px solid hsl(217 33% 18%)',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Area type="monotone" dataKey="safe" stroke="#22c55e" fill="url(#safeGradient)" strokeWidth={2} />
                        <Area type="monotone" dataKey="balanced" stroke="#eab308" fill="url(#balancedGradient)" strokeWidth={2} />
                        <Area type="monotone" dataKey="aggressive" stroke="#ef4444" fill="url(#aggressiveGradient)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>
              </>
            ) : (
              <div className="glass rounded-xl p-12 text-center">
                <SlidersHorizontal className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">Configure Your Scenario</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Adjust the parameters on the left and click "Run Simulation" to see projected outcomes
                </p>
                <Button variant="glow" onClick={runSimulation}>
                  <Play className="w-4 h-4 mr-2" />
                  Run Your First Simulation
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
