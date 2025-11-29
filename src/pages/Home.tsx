import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Brain, FileText, Globe, Shield, TrendingUp, Zap, Users, Target, Calculator } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Tax Optimization",
      description: "Leverage advanced AI engines to analyze your financial situation and discover optimal tax strategies tailored to your profile.",
      color: "text-primary"
    },
    {
      icon: Globe,
      title: "Global Tax Structuring",
      description: "Explore international tax optimization strategies with our Global Tax Structuring AI for cross-border wealth management.",
      color: "text-success"
    },
    {
      icon: Shield,
      title: "Wealth Preservation",
      description: "Utilize the Buy-Borrow-Die strategy and PPLI feasibility analysis to protect and grow your wealth efficiently.",
      color: "text-purple-500"
    },
    {
      icon: FileText,
      title: "Smart PDF Reports",
      description: "Generate comprehensive tax analysis reports with AI-driven insights, tax bracket analysis, and filing recommendations.",
      color: "text-warning"
    }
  ];

  const tools = [
    {
      icon: Calculator,
      title: "Taxism Calculator",
      description: "Advanced tax optimization engine with multi-step workflow",
      path: "/taxism",
      color: "bg-primary",
      highlight: "New"
    },
    {
      icon: Target,
      title: "Route Explorer",
      description: "Discover optimal capital routing strategies",
      path: "/map",
      color: "bg-success"
    },
    {
      icon: TrendingUp,
      title: "Strategies",
      description: "Comprehensive wealth management strategies",
      path: "/strategies",
      color: "bg-purple-500"
    },
    {
      icon: Zap,
      title: "Scenario Lab",
      description: "Test financial scenarios and outcomes",
      path: "/scenarios",
      color: "bg-warning"
    },
    {
      icon: Users,
      title: "AI Copilot",
      description: "Interactive financial assistant",
      path: "/",
      color: "bg-destructive"
    }
  ];

  const stats = [
    { label: "Active Users", value: "10K+" },
    { label: "Tax Strategies", value: "500+" },
    { label: "Countries", value: "50+" },
    { label: "Success Rate", value: "98%" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-teal-500/10 to-primary/5"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center space-y-8">
            {/* Logo and Title */}
            <div className="space-y-4">
              <div className="flex justify-center">
                <img 
                  src="/logo.jpg" 
                  alt="Fluxara Logo" 
                  className="h-24 w-24 rounded-full shadow-2xl border-4 border-primary/20"
                />
              </div>
              <h1 className="text-6xl font-bold bg-gradient-to-r from-primary to-teal-400 bg-clip-text text-transparent">
                Fluxara
              </h1>
              <p className="text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Your AI-Powered Financial Navigation Platform
              </p>
            </div>
            
            {/* Main Description */}
            <div className="max-w-4xl mx-auto space-y-6">
              <p className="text-xl text-foreground/80 leading-relaxed">
                Navigate the complex world of wealth management with intelligent AI-driven insights. 
                Fluxara combines cutting-edge technology with financial expertise to optimize your tax strategies, 
                preserve wealth, and unlock global opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-teal-500 hover:from-primary/90 hover:to-teal-600 text-primary-foreground px-8 py-6 text-lg rounded-xl shadow-lg"
                  onClick={() => navigate('/taxism')}
                >
                  <Calculator className="mr-2 h-5 w-5" />
                  Try Taxism Calculator
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg rounded-xl"
                  onClick={() => navigate('/strategies')}
                >
                  Explore Strategies
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/30 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose Fluxara?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We combine artificial intelligence with financial expertise to deliver unparalleled wealth management solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border border-border shadow-lg hover:shadow-xl transition-all duration-300 bg-card/80 backdrop-blur-sm">
                  <CardContent className="p-8 text-center space-y-4">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} bg-opacity-10`}>
                      <Icon className={`w-8 h-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-20 bg-gradient-to-r from-secondary/20 to-primary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Explore Our Tools
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our suite of intelligent financial tools designed to optimize your wealth management strategy.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Card 
                  key={index} 
                  className="cursor-pointer hover:shadow-xl transition-all duration-300 border border-border bg-card group"
                  onClick={() => navigate(tool.path)}
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${tool.color} text-white`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      {tool.highlight && (
                        <span className="bg-success/20 text-success text-xs font-medium px-2 py-1 rounded-full">
                          {tool.highlight}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                    <div className="flex items-center text-primary text-sm font-medium group-hover:translate-x-1 transition-transform">
                      Explore <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-primary-foreground">
              Ready to Optimize Your Financial Future?
            </h2>
            <p className="text-xl text-primary-foreground/90">
              Join thousands of users who are already benefiting from AI-powered financial insights and tax optimization strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 text-lg rounded-xl shadow-lg"
                onClick={() => navigate('/taxism')}
              >
                Get Started Now
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-lg rounded-xl"
                onClick={() => navigate('/strategies')}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <img src="/logo.jpg" alt="Fluxara" className="h-10 w-10 rounded-full" />
              <span className="text-xl font-bold text-foreground">Fluxara</span>
            </div>
            <div className="text-muted-foreground">
              © 2024 Fluxara. AI-Powered Financial Navigation.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;