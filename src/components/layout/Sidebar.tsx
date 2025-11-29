import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  MessageSquare, 
  Map, 
  CreditCard, 
  SlidersHorizontal, 
  Bell,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', icon: MessageSquare, label: 'Copilot', description: 'AI Assistant' },
  { path: '/map', icon: Map, label: 'Route Explorer', description: 'Global Map' },
  { path: '/strategies', icon: CreditCard, label: 'Strategies', description: 'Route Cards' },
  { path: '/scenarios', icon: SlidersHorizontal, label: 'Scenario Lab', description: 'What-If Analysis' },
  { path: '/watchlist', icon: Bell, label: 'Watchlist', description: 'Alerts & Intel' },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-gradient-dark border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-success animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground tracking-tight">Fluxara</h1>
            <p className="text-xs text-muted-foreground">RouteCopilot</p>
          </div>
        </NavLink>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  "relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full"
                  />
                )}
                <Icon className={cn("w-5 h-5", isActive && "text-primary")} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs text-muted-foreground truncate">{item.description}</p>
                </div>
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      {/* Stats Card */}
      <div className="p-4 border-t border-border">
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-xs font-medium text-foreground">Today's Savings</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-gradient">$247K</span>
            <span className="text-xs text-success">+23%</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Across 14 optimized routes</p>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          TRAE Hackathon 2025 · Hyderabad
        </p>
      </div>
    </aside>
  );
};
