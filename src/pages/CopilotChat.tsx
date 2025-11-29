import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage, type Message } from '@/components/chat/ChatMessage';
import { ChatInput } from '@/components/chat/ChatInput';
import { TypingIndicator, CopilotAvatar } from '@/components/chat/CopilotAvatar';
import { computedRoutes } from '@/data/routes';
import { Sparkles, Globe, Shield, TrendingUp } from 'lucide-react';

// Simulated AI responses for the wizard flow
const wizardFlow = [
  {
    trigger: 'start',
    response: "Welcome to Fluxara! I'm your AI copilot for optimizing cross-border capital flows. Let's find the best route for your treasury needs.\n\nTo get started, what's your transfer amount and currency pair?",
    suggestions: ['$1M USD to INR', '$500K EUR to INR', '$2M USD to CNY'],
  },
  {
    trigger: 'amount',
    response: "Got it! For a $1M USD to INR transfer, I've identified several potential routes.\n\nBefore I analyze them, are there any compliance requirements I should prioritize?",
    suggestions: ['Maximize tax efficiency', 'Minimize risk', 'Fastest transfer time', 'No offshore jurisdictions'],
  },
  {
    trigger: 'priority',
    response: "I'm analyzing routes based on your preferences...\n\n🔍 Scanning treaty networks...\n📊 Calculating risk-adjusted costs...\n⚡ Optimizing for your criteria...",
    metadata: { action: 'info' as const },
  },
  {
    trigger: 'analysis_complete',
    response: "Analysis complete! I found 3 optimal routes for your $1M USD → INR transfer.\n\nThe Netherlands route offers the best balance of safety and savings with DTAA benefits reducing withholding tax from 25% to 10%.",
    metadata: { 
      route: ['USA', 'NL', 'IND'],
      savings: 28,
      action: 'route_found' as const,
    },
    suggestions: ['Show all routes on map', 'Compare strategies', 'Explain NL treaty benefits'],
  },
];

// Security advisor warnings
const securityWarnings = {
  mauritius: "⚠️ Security Advisory: The Mauritius route triggers GAAR scrutiny. India's tax authorities increased audits by 340% for this corridor in 2024. I'd recommend the Netherlands structure instead.",
  singapore: "📋 Note: Singapore route requires additional KYC documentation for amounts >$750K. Processing may take 2-3 additional days.",
  risk: "🛡️ Risk Alert: Current INR/USD volatility is elevated (2.3% weekly). Consider hedging instruments for transfers >$500K.",
};

export default function CopilotChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [suggestions, setSuggestions] = useState<string[]>([
    'Start route analysis',
    "What's the safest route to India?",
    'Show me tax treaty benefits',
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Initial greeting
  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages([{
        id: '1',
        type: 'assistant',
        content: "Welcome to Fluxara! I'm your AI copilot for optimizing cross-border capital flows. Let's find the best route for your treasury needs.\n\nTo get started, tell me about your transfer requirements.",
        timestamp: new Date(),
      }]);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const simulateResponse = (userMessage: string) => {
    setIsTyping(true);

    // Determine response based on user input
    let response: Message;
    let newSuggestions: string[] = [];

    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('$') || lowerMessage.includes('usd') || lowerMessage.includes('inr') || lowerMessage.includes('amount')) {
      response = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "Got it! For your USD to INR transfer, I've identified several potential routes through major financial hubs.\n\nBefore I run the analysis, what's your primary objective?",
        timestamp: new Date(),
      };
      newSuggestions = ['Maximize tax efficiency', 'Minimize risk exposure', 'Fastest transfer time', 'Balance cost and safety'];
      setCurrentStep(1);
    } else if (lowerMessage.includes('tax') || lowerMessage.includes('efficiency') || lowerMessage.includes('minimize') || lowerMessage.includes('maximize')) {
      response = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "Analyzing routes with your priorities in mind...\n\n✓ Scanned 12 treaty corridors\n✓ Evaluated 8 holding company structures\n✓ Risk-scored 15 intermediate jurisdictions\n\nI found 3 optimal strategies for your transfer:",
        timestamp: new Date(),
        metadata: {
          route: ['USA', 'NL', 'IND'],
          savings: 28,
          action: 'route_found',
        },
      };
      newSuggestions = ['View on map', 'Compare all strategies', 'Why Netherlands?', 'Show Singapore route'];
      setCurrentStep(2);
    } else if (lowerMessage.includes('mauritius') || lowerMessage.includes('offshore')) {
      // Security warning for Mauritius
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now().toString() + '-security',
          type: 'security',
          content: securityWarnings.mauritius,
          timestamp: new Date(),
          metadata: { action: 'warning' },
        }]);
      }, 1500);

      response = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "The Mauritius route offers the highest tax efficiency at 35% savings, but comes with elevated regulatory risk. Let me flag this for our security advisor...",
        timestamp: new Date(),
      };
      newSuggestions = ['Show safer alternatives', 'Explain GAAR risks', 'Proceed anyway'];
    } else if (lowerMessage.includes('map') || lowerMessage.includes('view')) {
      response = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "I've highlighted the recommended routes on the global map. You can explore the Route Explorer tab for an interactive view.\n\nThe thickness of each line represents transaction volume, and colors indicate risk levels:\n🟢 Green: Low risk\n🟡 Yellow: Medium risk\n🔴 Red: High risk",
        timestamp: new Date(),
      };
      newSuggestions = ['Open Route Explorer', 'Filter by risk level', 'Show treaty routes only'];
    } else if (lowerMessage.includes('compare') || lowerMessage.includes('strateg')) {
      response = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "Here's a comparison of the top 3 strategies:\n\n1️⃣ **Safe (Netherlands)**: 20% risk, 28% savings, 3 days\n2️⃣ **Balanced (Singapore)**: 24% risk, 22% savings, 3 days  \n3️⃣ **Aggressive (Mauritius)**: 60% risk, 35% savings, 3 days\n\nFor a $1M transfer, the Netherlands route would save approximately $280K in taxes with minimal regulatory exposure.",
        timestamp: new Date(),
      };
      newSuggestions = ['Select Netherlands route', 'Why is Mauritius risky?', 'Run scenario analysis'];
    } else if (lowerMessage.includes('start') || lowerMessage.includes('analysis') || lowerMessage.includes('begin')) {
      response = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "Let's begin your route analysis! I'll help you find the optimal path for your cross-border capital flow.\n\nFirst, tell me:\n• Transfer amount (e.g., $1M)\n• Source → Destination (e.g., USA → India)\n• Any specific requirements?",
        timestamp: new Date(),
      };
      newSuggestions = ['$1M USD to India', '$500K USD to Singapore', 'Show example routes'];
    } else {
      response = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "I understand you're looking for capital route optimization. Let me help you find the best path.\n\nI can assist with:\n• Route analysis and optimization\n• Tax treaty benefits\n• Risk assessment\n• Compliance requirements\n\nWhat would you like to explore?",
        timestamp: new Date(),
      };
      newSuggestions = ['Start new analysis', 'Show popular routes', 'Explain how it works'];
    }

    // Simulate typing delay
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, response]);
      setSuggestions(newSuggestions);
    }, 1500 + Math.random() * 1000);
  };

  const handleSend = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setSuggestions([]);
    simulateResponse(content);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-cyan-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-background" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-success animate-pulse" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">Fluxara Copilot</h1>
              <p className="text-xs text-muted-foreground">Your AI Treasury Advisor</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-xs text-success font-medium">AI Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Stats */}
      <div className="border-b border-border p-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="glass rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Globe className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Active Corridors</p>
              <p className="font-semibold text-foreground">47</p>
            </div>
          </div>
          <div className="glass rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-success/20">
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Avg. Savings</p>
              <p className="font-semibold text-success">24.5%</p>
            </div>
          </div>
          <div className="glass rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-warning/20">
              <Shield className="w-4 h-4 text-warning" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Risk Score</p>
              <p className="font-semibold text-foreground">Low</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        <AnimatePresence mode="popLayout">
          {messages.map((message, index) => (
            <ChatMessage key={message.id} message={message} index={index} />
          ))}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <CopilotAvatar type="assistant" isTyping />
            <div className="glass rounded-2xl rounded-bl-md">
              <TypingIndicator />
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-border p-4">
        <ChatInput 
          onSend={handleSend}
          disabled={isTyping}
          suggestions={suggestions}
        />
      </div>
    </div>
  );
}
