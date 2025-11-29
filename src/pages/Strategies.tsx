import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { StrategyCard } from '@/components/cards/StrategyCard';
import { computedRoutes, type Route } from '@/data/routes';
import { Button } from '@/components/ui/button';
import { 
  CreditCard, 
  ArrowRight, 
  Download, 
  Share2,
  Sparkles,
  TrendingUp,
  Shield,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Strategies() {
  const navigate = useNavigate();
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [transferAmount, setTransferAmount] = useState(1000000);

  const calculateSavings = (route: Route) => {
    const directCost = 250; // bps for direct transfer
    const routeCost = route.totalCost;
    const savingsPercent = ((directCost - routeCost) / directCost) * 100;
    const savingsAmount = (transferAmount * savingsPercent) / 100;
    return { percent: savingsPercent.toFixed(1), amount: savingsAmount };
  };

  const handleSelectRoute = (route: Route) => {
    setSelectedRoute(route);
    
    // Navigate to RouteExplorer with the selected route
    navigate('/map', { 
      state: { 
        selectedRoute: route,
        transferAmount: transferAmount,
        fromStrategies: true
      } 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/20">
                <CreditCard className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground">Strategy Cards</h1>
                <p className="text-xs text-muted-foreground">
                  AI-optimized routes ranked by risk-adjusted returns
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  const data = {
                    transferAmount,
                    selectedRoute: selectedRoute,
                    routes: computedRoutes.map(route => ({
                      name: route.name,
                      path: route.path,
                      risk: route.totalRisk,
                      cost: route.totalCost,
                      time: route.totalTime,
                      savings: calculateSavings(route).percent,
                      savingsAmount: calculateSavings(route).amount
                    })),
                    timestamp: new Date().toISOString()
                  };
                  
                  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `strategy-analysis-${new Date().toISOString().split('T')[0]}.json`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  const shareData = {
                    title: 'Fluxara Route Strategy Analysis',
                    text: `Transfer Amount: $${(transferAmount/1000000).toFixed(1)}M USD → INR\nBest Route: ${selectedRoute?.name || 'Not selected'}\nEstimated Savings: ${selectedRoute ? calculateSavings(selectedRoute).percent + '%' : 'N/A'}`,
                    url: window.location.href
                  };
                  
                  if (navigator.share) {
                    navigator.share(shareData);
                  } else {
                    // Fallback: copy to clipboard
                    const text = `${shareData.title}\n${shareData.text}\n${shareData.url}`;
                    navigator.clipboard.writeText(text).then(() => {
                      alert('Strategy analysis copied to clipboard!');
                    });
                  }
                }}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Transfer Amount Selector */}
          <div className="glass rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Transfer Amount</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-foreground">
                    ${(transferAmount / 1000000).toFixed(1)}M
                  </span>
                  <span className="text-sm text-muted-foreground">USD → INR</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {[500000, 1000000, 2000000, 5000000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setTransferAmount(amount)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                      transferAmount === amount
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    ${amount / 1000000}M
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Cards Grid */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {computedRoutes.map((route, index) => (
            <StrategyCard
              key={route.id}
              route={route}
              index={index}
              onSelect={handleSelectRoute}
              isSelected={selectedRoute?.id === route.id}
              transferAmount={transferAmount}
            />
          ))}
        </div>

        {/* Comparison Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">AI Recommendation</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-success" />
                <span className="text-sm font-medium text-foreground">Best for Safety</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Netherlands route offers maximum regulatory protection with EU compliance standards and established DTAA framework.
              </p>
              <div className="flex items-center gap-2 text-success text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>Save ${calculateSavings(computedRoutes[0]).amount.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-warning" />
                <span className="text-sm font-medium text-foreground">Best Balance</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Singapore route provides optimal risk-adjusted returns with strong Asia-Pacific banking infrastructure.
              </p>
              <div className="flex items-center gap-2 text-warning text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>Save ${calculateSavings(computedRoutes[1]).amount.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-risk" />
                <span className="text-sm font-medium text-foreground">Max Savings</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Mauritius route maximizes tax efficiency but carries elevated GAAR risk. Suitable for experienced treasury teams.
              </p>
              <div className="flex items-center gap-2 text-risk text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>Save ${calculateSavings(computedRoutes[2]).amount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Ready to optimize your treasury flow?
            </p>
            <Button variant="glow" size="lg">
              Execute with Copilot
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
