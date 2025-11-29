import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { watchlistItems, type WatchlistItem } from '@/data/routes';
import { Button } from '@/components/ui/button';
import { 
  Bell, 
  AlertTriangle, 
  TrendingUp, 
  Shield, 
  Plus,
  Filter,
  Search,
  ChevronRight,
  Clock,
  Globe,
  FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';

const typeConfig = {
  alert: {
    icon: AlertTriangle,
    color: 'text-warning',
    bg: 'bg-warning/10',
    border: 'border-warning/20',
  },
  pattern: {
    icon: TrendingUp,
    color: 'text-primary',
    bg: 'bg-primary/10',
    border: 'border-primary/20',
  },
  regulatory: {
    icon: Shield,
    color: 'text-risk',
    bg: 'bg-risk/10',
    border: 'border-risk/20',
  },
};

const severityConfig = {
  low: { color: 'bg-success', label: 'Low' },
  medium: { color: 'bg-warning', label: 'Medium' },
  high: { color: 'bg-risk', label: 'High' },
  critical: { color: 'bg-destructive', label: 'Critical' },
};

export default function Watchlist() {
  const [filter, setFilter] = useState<'all' | 'alert' | 'pattern' | 'regulatory'>('all');
  const [selectedItem, setSelectedItem] = useState<WatchlistItem | null>(null);

  const filteredItems = filter === 'all' 
    ? watchlistItems 
    : watchlistItems.filter(item => item.type === filter);

  const stats = {
    total: watchlistItems.length,
    critical: watchlistItems.filter(i => i.severity === 'critical' || i.severity === 'high').length,
    patterns: watchlistItems.filter(i => i.type === 'pattern').length,
    regulatory: watchlistItems.filter(i => i.type === 'regulatory').length,
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/20 relative">
                <Bell className="w-5 h-5 text-primary" />
                {stats.critical > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-risk text-[10px] font-bold flex items-center justify-center text-risk-foreground">
                    {stats.critical}
                  </span>
                )}
              </div>
              <div>
                <h1 className="font-semibold text-foreground">Watchlist & Alerts</h1>
                <p className="text-xs text-muted-foreground">
                  Real-time monitoring and pattern intelligence
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
              <Button variant="glow" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Alert
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Total Alerts</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{stats.total}</p>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-risk" />
                <span className="text-xs text-muted-foreground">High Priority</span>
              </div>
              <p className="text-2xl font-bold text-risk">{stats.critical}</p>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">Patterns</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{stats.patterns}</p>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-warning" />
                <span className="text-xs text-muted-foreground">Regulatory</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{stats.regulatory}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="flex gap-6">
          {/* Filter sidebar */}
          <aside className="w-48 space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Categories
            </p>
            {[
              { id: 'all', label: 'All Items', count: watchlistItems.length },
              { id: 'alert', label: 'Alerts', count: watchlistItems.filter(i => i.type === 'alert').length },
              { id: 'pattern', label: 'Patterns', count: watchlistItems.filter(i => i.type === 'pattern').length },
              { id: 'regulatory', label: 'Regulatory', count: watchlistItems.filter(i => i.type === 'regulatory').length },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id as typeof filter)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
                  filter === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary"
                )}
              >
                <span>{item.label}</span>
                <span className="text-xs opacity-70">{item.count}</span>
              </button>
            ))}
          </aside>

          {/* Main list */}
          <div className="flex-1 space-y-3">
            {/* Search bar */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search alerts, patterns, regulations..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-secondary border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => {
                const config = typeConfig[item.type];
                const severity = severityConfig[item.severity];
                const Icon = config.icon;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedItem(item)}
                    className={cn(
                      "glass rounded-xl p-4 cursor-pointer transition-all hover:scale-[1.01]",
                      selectedItem?.id === item.id && "ring-2 ring-primary"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn("p-2 rounded-lg", config.bg)}>
                        <Icon className={cn("w-5 h-5", config.color)} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-foreground text-sm">{item.title}</h3>
                          <span className={cn(
                            "w-2 h-2 rounded-full",
                            severity.color
                          )} />
                          <span className="text-xs text-muted-foreground">{severity.label}</span>
                        </div>
                        
                        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                          {item.description}
                        </p>
                        
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{item.timestamp.toLocaleDateString()}</span>
                          </div>
                          {item.route && (
                            <div className="flex items-center gap-1">
                              <Globe className="w-3 h-3" />
                              <span>{item.route.join(' → ')}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Detail panel */}
          {selectedItem && (
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-80 glass rounded-xl p-4 h-fit sticky top-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Details</h3>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setSelectedItem(null)}
                >
                  Close
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Title</p>
                  <p className="text-sm font-medium text-foreground">{selectedItem.title}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Description</p>
                  <p className="text-sm text-foreground">{selectedItem.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Type</p>
                    <p className="text-sm text-foreground capitalize">{selectedItem.type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Severity</p>
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "w-2 h-2 rounded-full",
                        severityConfig[selectedItem.severity].color
                      )} />
                      <span className="text-sm text-foreground capitalize">{selectedItem.severity}</span>
                    </div>
                  </div>
                </div>

                {selectedItem.route && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Affected Route</p>
                    <div className="flex items-center gap-2">
                      {selectedItem.route.map((node, i) => (
                        <span key={node} className="flex items-center text-sm">
                          <span className="px-2 py-1 rounded bg-secondary font-mono">{node}</span>
                          {i < selectedItem.route!.length - 1 && (
                            <span className="mx-1 text-primary">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-border space-y-2">
                  <Button variant="glow" className="w-full" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    View Full Report
                  </Button>
                  <Button variant="outline" className="w-full" size="sm">
                    <Bell className="w-4 h-4 mr-2" />
                    Set Reminder
                  </Button>
                </div>
              </div>
            </motion.aside>
          )}
        </div>
      </main>
    </div>
  );
}
