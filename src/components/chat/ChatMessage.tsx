import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { CopilotAvatar } from './CopilotAvatar';
import { AlertTriangle, CheckCircle, Info, TrendingUp } from 'lucide-react';

export interface Message {
  id: string;
  type: 'user' | 'assistant' | 'security';
  content: string;
  timestamp: Date;
  metadata?: {
    route?: string[];
    risk?: number;
    savings?: number;
    action?: 'route_found' | 'warning' | 'info' | 'success';
  };
}

interface ChatMessageProps {
  message: Message;
  index: number;
}

export const ChatMessage = ({ message, index }: ChatMessageProps) => {
  const isUser = message.type === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "flex gap-3 mb-4",
        isUser && "flex-row-reverse"
      )}
    >
      <CopilotAvatar type={message.type} />
      
      <div className={cn(
        "max-w-[75%] space-y-2",
        isUser && "items-end"
      )}>
        <div className={cn(
          "rounded-2xl px-4 py-3",
          isUser 
            ? "bg-primary text-primary-foreground rounded-br-md" 
            : "glass rounded-bl-md"
        )}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
        
        {/* Metadata cards */}
        {message.metadata?.route && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-xl p-3 space-y-2"
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3" />
              <span>Recommended Route</span>
            </div>
            <div className="flex items-center gap-2">
              {message.metadata.route.map((node, i) => (
                <span key={node} className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded-md bg-secondary text-xs font-mono font-medium">
                    {node}
                  </span>
                  {i < message.metadata!.route!.length - 1 && (
                    <span className="text-primary">→</span>
                  )}
                </span>
              ))}
            </div>
            {message.metadata.savings && (
              <div className="flex items-center gap-2 text-success text-xs">
                <CheckCircle className="w-3 h-3" />
                <span>Est. savings: {message.metadata.savings}%</span>
              </div>
            )}
          </motion.div>
        )}

        {message.metadata?.action === 'warning' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-warning/10 border border-warning/20 text-warning text-xs"
          >
            <AlertTriangle className="w-3 h-3" />
            <span>Risk advisory attached</span>
          </motion.div>
        )}
        
        <p className={cn(
          "text-xs text-muted-foreground",
          isUser && "text-right"
        )}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </motion.div>
  );
};
