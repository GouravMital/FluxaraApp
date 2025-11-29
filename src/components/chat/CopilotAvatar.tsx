import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Bot, Shield, AlertTriangle } from 'lucide-react';

interface CopilotAvatarProps {
  type: 'assistant' | 'security' | 'user';
  isTyping?: boolean;
  className?: string;
}

export const CopilotAvatar = ({ type, isTyping, className }: CopilotAvatarProps) => {
  const avatarConfig = {
    assistant: {
      icon: Bot,
      gradient: 'from-primary to-cyan-400',
      glow: 'shadow-[0_0_20px_-5px_hsl(173_80%_40%/0.6)]',
    },
    security: {
      icon: Shield,
      gradient: 'from-warning to-amber-400',
      glow: 'shadow-[0_0_20px_-5px_hsl(38_92%_50%/0.6)]',
    },
    user: {
      icon: null,
      gradient: 'from-secondary to-slate-600',
      glow: '',
    },
  };

  const config = avatarConfig[type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        "relative w-10 h-10 rounded-xl flex items-center justify-center",
        `bg-gradient-to-br ${config.gradient}`,
        config.glow,
        className
      )}
    >
      {Icon ? (
        <Icon className="w-5 h-5 text-background" />
      ) : (
        <span className="text-sm font-bold text-foreground">G</span>
      )}
      
      {isTyping && (
        <motion.div
          className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-success"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
        />
      )}
    </motion.div>
  );
};

export const TypingIndicator = () => (
  <div className="flex items-center gap-1 px-4 py-2">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        className="w-2 h-2 rounded-full bg-primary"
        animate={{ y: [0, -6, 0] }}
        transition={{
          repeat: Infinity,
          duration: 0.6,
          delay: i * 0.1,
        }}
      />
    ))}
  </div>
);
