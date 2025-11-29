import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Route } from '@/data/routes';
import { 
  Shield, 
  Scale, 
  Zap, 
  ArrowRight, 
  TrendingDown, 
  Clock, 
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface StrategyCardProps {
  route: Route;
  index: number;
  onSelect?: (route: Route) => void;
  isSelected?: boolean;
  transferAmount?: number;
}

const strategyConfig = {
  safe: {
    icon: Shield,
    gradient: 'from-success/20 to-success/5',
    border: 'border-success/30',
    iconBg: 'bg-success/20',
    iconColor: 'text-success',
    badge: 'bg-success/20 text-success',
    label: 'Conservative',
  },
  balanced: {
    icon: Scale,
    gradient: 'from-warning/20 to-warning/5',
    border: 'border-warning/30',
    iconBg: 'bg-warning/20',
    iconColor: 'text-warning',
    badge: 'bg-warning/20 text-warning',
    label: 'Balanced',
  },
  aggressive: {
    icon: Zap,
    gradient: 'from-risk/20 to-risk/5',
    border: 'border-risk/30',
    iconBg: 'bg-risk/20',
    iconColor: 'text-risk',
    badge: 'bg-risk/20 text-risk',
    label: 'Aggressive',
  },
};

export const StrategyCard = ({ route, index, onSelect, isSelected, transferAmount = 1000000 }: StrategyCardProps) => {
  const config = strategyConfig[route.strategy];
  const Icon = config.icon;

  // Calculate actual savings amount based on transfer amount
  const calculateSavingsAmount = () => {
    const savingsPercent = route.savings / 100;
    return transferAmount * savingsPercent;
  };

  const savingsAmount = calculateSavingsAmount();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={cn(
        "relative rounded-2xl border p-6 transition-all duration-300 cursor-pointer",
        `bg-gradient-to-br ${config.gradient}`,
        config.border,
        isSelected && "ring-2 ring-primary shadow-glow"
      )}
      onClick={() => onSelect?.(route)}
    >
      {/* Badge */}
      <div className={cn(
        "absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium",
        config.badge
      )}>
        {config.label}
      </div>

      {/* Icon & Title */}
      <div className="flex items-start gap-4 mb-4">
        <div className={cn("p-3 rounded-xl", config.iconBg)}>
          <Icon className={cn("w-6 h-6", config.iconColor)} />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">{route.name}</h3>
          <div className="flex items-center gap-1 mt-1">
            {route.path.map((node, i) => (
              <span key={node} className="flex items-center text-xs text-muted-foreground">
                <span className="font-mono">{node}</span>
                {i < route.path.length - 1 && <ArrowRight className="w-3 h-3 mx-1" />}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <AlertTriangle className="w-3 h-3" />
            <span>Risk</span>
          </div>
          <div className={cn(
            "text-xl font-bold",
            route.totalRisk < 30 ? "text-success" : 
            route.totalRisk < 50 ? "text-warning" : "text-risk"
          )}>
            {route.totalRisk}%
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <TrendingDown className="w-3 h-3" />
            <span>Cost</span>
          </div>
          <div className="text-xl font-bold text-foreground">
            {route.totalCost}
            <span className="text-xs text-muted-foreground ml-1">bps</span>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>Time</span>
          </div>
          <div className="text-xl font-bold text-foreground">
            {route.totalTime}
            <span className="text-xs text-muted-foreground ml-1">days</span>
          </div>
        </div>
      </div>

      {/* Savings highlight */}
      <div className="flex items-center gap-2 p-3 rounded-xl bg-success/10 border border-success/20 mb-4">
        <TrendingDown className="w-4 h-4 text-success" />
        <div className="flex flex-col">
          <span className="text-sm font-medium text-success">
            Est. {route.savings}% savings vs direct transfer
          </span>
          <span className="text-xs text-success/80">
            Save ${savingsAmount.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Highlights */}
      <div className="space-y-2 mb-4">
        {route.highlights.map((highlight, i) => (
          <div key={i} className="flex items-start gap-2 text-xs">
            {highlight.startsWith('⚠️') ? (
              <AlertTriangle className="w-3 h-3 text-warning mt-0.5 shrink-0" />
            ) : (
              <CheckCircle className="w-3 h-3 text-success mt-0.5 shrink-0" />
            )}
            <span className="text-muted-foreground">{highlight.replace('⚠️ ', '')}</span>
          </div>
        ))}
      </div>

      {/* Action */}
      <Button 
        variant={route.strategy === 'safe' ? 'safe' : route.strategy === 'balanced' ? 'balanced' : 'aggressive'}
        className="w-full"
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.(route);
        }}
      >
        Select Route
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </motion.div>
  );
};
