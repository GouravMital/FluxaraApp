import { useState } from 'react';
import { motion } from 'framer-motion';
import { RouteMap } from '@/components/map/RouteMap';
import { computedRoutes, nodes, edges } from '@/data/routes';
import { Button } from '@/components/ui/button';
import { 
  Globe, 
  Filter, 
  Layers, 
  ZoomIn,
  Route,
  AlertTriangle,
  TrendingDown,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RouteExplorer() {
  const [selectedRoute, setSelectedRoute] = useState<string[] | undefined>(undefined);
  const [activeFilter, setActiveFilter] = useState<'all' | 'safe' | 'balanced' | 'aggressive'>('all');

  const routeFilters = [
    { id: 'all', label: 'All Routes', count: edges.length },
    { id: 'safe', label: 'Low Risk', count: edges.filter(e => e.riskScore < 30).length },
    { id: 'balanced', label: 'Medium Risk', count: edges.filter(e => e.riskScore >= 30 && e.riskScore < 50).length },
    { id: 'aggressive', label: 'High Risk', count: edges.filter(e => e.riskScore >= 50).length },
  ];

  const quickRoutes = computedRoutes.map(r => ({
    ...r,
    color: r.strategy === 'safe' ? 'success' : r.strategy === 'balanced' ? 'warning' : 'risk',
  }));

  return (
    <div className="h-screen flex flex-col bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/20">
              <Globe className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">Route Explorer</h1>
              <p className="text-xs text-muted-foreground">
                Interactive Global Capital Flow Map
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Layers className="w-4 h-4 mr-2" />
              Layers
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Sidebar */}
        <aside className="w-80 border-r border-border flex flex-col bg-card/50">
          {/* Filter tabs */}
          <div className="p-4 border-b border-border">
            <div className="grid grid-cols-2 gap-2">
              {routeFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id as typeof activeFilter)}
                  className={cn(
                    "px-3 py-2 rounded-lg text-xs font-medium transition-all",
                    activeFilter === filter.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {filter.label}
                  <span className="ml-1 opacity-70">({filter.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Routes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Recommended Routes
            </p>
            
            {quickRoutes.map((route, index) => (
              <motion.button
                key={route.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedRoute(route.path)}
                className={cn(
                  "w-full text-left glass rounded-xl p-4 transition-all hover:scale-[1.02]",
                  selectedRoute?.join('-') === route.path.join('-') && "ring-2 ring-primary"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{route.name}</span>
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-xs font-medium",
                    route.strategy === 'safe' ? "bg-success/20 text-success" :
                    route.strategy === 'balanced' ? "bg-warning/20 text-warning" :
                    "bg-risk/20 text-risk"
                  )}>
                    {route.strategy}
                  </span>
                </div>
                
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                  {route.path.map((node, i) => (
                    <span key={node} className="flex items-center">
                      <span className="font-mono">{node}</span>
                      {i < route.path.length - 1 && <span className="mx-1">→</span>}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="flex items-center gap-1">
                    <AlertTriangle className={cn(
                      "w-3 h-3",
                      route.totalRisk < 30 ? "text-success" : 
                      route.totalRisk < 50 ? "text-warning" : "text-risk"
                    )} />
                    <span className="text-muted-foreground">{route.totalRisk}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingDown className="w-3 h-3 text-success" />
                    <span className="text-muted-foreground">{route.totalCost}bps</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-muted-foreground">{route.totalTime}d</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Stats */}
          <div className="p-4 border-t border-border">
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Route className="w-4 h-4 text-primary" />
                <span className="text-xs font-medium text-foreground">Network Stats</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-muted-foreground">Nodes</div>
                  <div className="font-semibold text-foreground">{nodes.length}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Edges</div>
                  <div className="font-semibold text-foreground">{edges.length}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Treaties</div>
                  <div className="font-semibold text-foreground">{edges.filter(e => e.treatyBenefit).length}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Avg Risk</div>
                  <div className="font-semibold text-foreground">
                    {Math.round(edges.reduce((a, b) => a + b.riskScore, 0) / edges.length)}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Map */}
        <div className="flex-1 relative">
          <RouteMap
            selectedRoute={selectedRoute}
            className="h-full"
          />
          
          {/* Floating action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2"
          >
            <div className="glass rounded-full px-4 py-2 flex items-center gap-3">
              <p className="text-xs text-muted-foreground">
                {selectedRoute 
                  ? `Viewing: ${selectedRoute.join(' → ')}`
                  : 'Click a route to explore'
                }
              </p>
              {selectedRoute && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setSelectedRoute(undefined)}
                  className="text-xs"
                >
                  Clear
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
