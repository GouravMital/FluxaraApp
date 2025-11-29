import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { RouteMap } from '@/components/map/RouteMap';
import { computedRoutes, nodes, edges, getRoutesByStrategy, getRoutesBySector } from '@/data/routes';
import { Button } from '@/components/ui/button';
import { 
  Globe, 
  Filter, 
  Layers, 
  ZoomIn,
  Route,
  AlertTriangle,
  TrendingDown,
  Clock,
  Building2,
  Briefcase,
  Users
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RouteExplorer() {
  const location = useLocation();
  const [selectedRoute, setSelectedRoute] = useState<string[] | undefined>(undefined);
  const [activeFilter, setActiveFilter] = useState<'all' | 'safe' | 'balanced' | 'aggressive'>('all');
  const [viewMode, setViewMode] = useState<'strategy' | 'sector' | 'beneficiary'>('strategy');
  const [selectedFromStrategies, setSelectedFromStrategies] = useState<any>(null);

  // Handle navigation from Strategies page
  useEffect(() => {
    if (location.state?.fromStrategies && location.state?.selectedRoute) {
      const { selectedRoute: routeFromStrategies, transferAmount } = location.state;
      
      // Set the selected route path
      setSelectedRoute(routeFromStrategies.path);
      
      // Set the appropriate filter based on the route strategy
      setActiveFilter(routeFromStrategies.strategy);
      
      // Store the route info for display
      setSelectedFromStrategies({
        name: routeFromStrategies.name,
        transferAmount: transferAmount
      });
      
      // Show a notification or highlight the selected route
      console.log(`Route selected from Strategies: ${routeFromStrategies.name}`);
      console.log(`Transfer amount: $${(transferAmount / 1000000).toFixed(1)}M`);
    }
  }, [location]);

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

  const sectors = ['Equity Investment', 'Holding Structure', 'Financing', 'Intellectual Property', 'Technology', 'Manufacturing'];
  const beneficiaries = ['Operating Company', 'Corporate Group', 'Fund/HNI', 'PE Fund', 'Pension Fund', 'Sovereign Wealth Fund', 'Mutual Fund'];

  const getFilteredRoutes = () => {
    if (activeFilter === 'all') return quickRoutes;
    return getRoutesByStrategy(activeFilter as 'safe' | 'balanced' | 'aggressive');
  };

  const getSectorStats = () => {
    return sectors.map(sector => ({
      name: sector,
      count: getRoutesBySector(sector).length,
      avgRisk: Math.round(getRoutesBySector(sector).reduce((sum, route) => sum + route.riskScore, 0) / getRoutesBySector(sector).length) || 0
    }));
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-dark">
      {/* Notification Banner for Route from Strategies */}
      {selectedFromStrategies && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary/20 border-b border-primary/30 p-3"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Route className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Route Selected from Strategies: <span className="text-primary">{selectedFromStrategies.name}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Transfer Amount: ${(selectedFromStrategies.transferAmount / 1000000).toFixed(1)}M USD → INR
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedFromStrategies(null)}
              className="text-muted-foreground hover:text-foreground"
            >
              ✕
            </Button>
          </div>
        </motion.div>
      )}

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
                Advanced Capital Flow Optimization
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-secondary/50 rounded-lg p-1">
              <button
                onClick={() => setViewMode('strategy')}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-medium transition-all",
                  viewMode === 'strategy' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Briefcase className="w-3 h-3 inline mr-1" />
                Strategy
              </button>
              <button
                onClick={() => setViewMode('sector')}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-medium transition-all",
                  viewMode === 'sector' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Building2 className="w-3 h-3 inline mr-1" />
                Sector
              </button>
              <button
                onClick={() => setViewMode('beneficiary')}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-medium transition-all",
                  viewMode === 'beneficiary' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Users className="w-3 h-3 inline mr-1" />
                Beneficiary
              </button>
            </div>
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
            <div className="grid grid-cols-2 gap-2 mb-3">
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
            
            {viewMode === 'strategy' && (
              <div className="text-xs text-muted-foreground">
                Filter by risk strategy: Safe (low risk), Balanced (medium risk), Aggressive (high risk)
              </div>
            )}
            {viewMode === 'sector' && (
              <div className="text-xs text-muted-foreground">
                View routes by industry sector and transaction type
              </div>
            )}
            {viewMode === 'beneficiary' && (
              <div className="text-xs text-muted-foreground">
                Filter by beneficiary type: Operating companies, funds, pension funds, etc.
              </div>
            )}
          </div>

          {/* Routes Display */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {viewMode === 'strategy' && (
              <>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                  Recommended Routes
                </p>
                
                {getFilteredRoutes().map((route, index) => (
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
                    
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                      <span className="font-medium">{route.transactionType}</span>
                      <span>•</span>
                      <span>{route.sector}</span>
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
              </>
            )}

            {viewMode === 'sector' && (
              <>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                  Routes by Sector
                </p>
                
                {getSectorStats().map((sector, index) => (
                  <motion.div
                    key={sector.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-4 mb-3"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{sector.name}</span>
                      <span className="text-xs text-muted-foreground">{sector.count} routes</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <AlertTriangle className={cn(
                          "w-3 h-3",
                          sector.avgRisk < 30 ? "text-success" : 
                          sector.avgRisk < 50 ? "text-warning" : "text-risk"
                        )} />
                        <span className="text-muted-foreground">Avg Risk: {sector.avgRisk}%</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </>
            )}

            {viewMode === 'beneficiary' && (
              <>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                  Routes by Beneficiary
                </p>
                
                {beneficiaries.map((beneficiary, index) => {
                  const beneficiaryRoutes = edges.filter(e => e.beneficiary === beneficiary);
                  const avgRisk = beneficiaryRoutes.length > 0 
                    ? Math.round(beneficiaryRoutes.reduce((sum, route) => sum + route.riskScore, 0) / beneficiaryRoutes.length)
                    : 0;
                  
                  return (
                    <motion.button
                      key={beneficiary}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="w-full text-left glass rounded-xl p-4 mb-3 hover:scale-[1.02] transition-all"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">{beneficiary}</span>
                        <span className="text-xs text-muted-foreground">{beneficiaryRoutes.length} routes</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs">
                        <div className="flex items-center gap-1">
                          <AlertTriangle className={cn(
                            "w-3 h-3",
                            avgRisk < 30 ? "text-success" : 
                            avgRisk < 50 ? "text-warning" : "text-risk"
                          )} />
                          <span className="text-muted-foreground">Avg Risk: {avgRisk}%</span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </>
            )}
          </div>


        </aside>

        {/* Map */}
        <div className="flex-1 relative">
          <RouteMap
            selectedRoute={selectedRoute}
            className="h-full"
          />
          

        </div>
      </div>
    </div>
  );
}