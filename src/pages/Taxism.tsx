import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  User, 
  DollarSign, 
  Building, 
  TrendingUp, 
  Shield, 
  Globe, 
  Calculator,
  Target,
  ArrowRight,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Info,
  Download,
  Share2,
  RefreshCw,
  Settings,
  PieChart,
  CreditCard,
  Home,
  Coins,
  Briefcase,
  Heart,
  Zap,
  Star,
  Award,
  BarChart3,
  PieChart as PieChartIcon,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Landmark,
  Receipt,
  FileText,
  Users,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  Globe2,
  Network,
  GitBranch,
  Layers,
  Filter,
  Search,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  Crown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { GeminiTaxService } from '@/services/geminiTaxService';

interface PersonalInfo {
  name: string;
  age: number;
  countryOfResidence: string;
  citizenship: string;
  employmentType: string;
  maritalStatus: string;
  dependents: number;
}

interface IncomeTaxInfo {
  annualIncome: number;
  monthlySalary: number;
  businessIncome: number;
  passiveIncome: number;
  taxDeductions: number;
  filingStatus: string;
  currentTaxSlab: string;
  withholdingPatterns: string;
}

interface AssetProfile {
  netWorth: number;
  investments: number;
  realEstate: number;
  crypto: number;
  savings: number;
  existingLoans: number;
  internationalAssets: number;
}

interface RiskProfile {
  riskAppetite: string;
  liquidityNeeds: string;
  investmentHorizon: string;
  estatePlanningNeeds: string;
}

interface FinancialPersona {
  type: string;
  description: string;
  characteristics: string[];
  score: number;
  color: string;
  icon: React.ElementType;
}

interface OptimizationEngine {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  status: 'pending' | 'analyzing' | 'completed' | 'error';
  results?: Record<string, unknown>;
}

export default function Taxism() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  interface AnalysisResults {
    analysis: Record<string, unknown>;
    blueprint: {
      finalRecommendations?: {
        estimatedSavings?: number;
        riskLevel?: string;
        implementationTimeline?: string[];
        priorityActions?: string[];
      };
      buyBorrowDie?: {
        suituality?: number;
        recommendations?: string[];
      };
      ppliAnalysis?: {
        eligibility?: boolean;
        score?: number;
      };
    };
    rawResponse: string;
  }

  const [analysisResults, setAnalysisResults] = useState<AnalysisResults | null>(null);
  const [activeTab, setActiveTab] = useState('personal');
  
  // Form states
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: '',
    age: 35,
    countryOfResidence: 'United States',
    citizenship: 'United States',
    employmentType: 'Salaried',
    maritalStatus: 'Single',
    dependents: 0
  });

  const [incomeTaxInfo, setIncomeTaxInfo] = useState<IncomeTaxInfo>({
    annualIncome: 150000,
    monthlySalary: 12500,
    businessIncome: 0,
    passiveIncome: 25000,
    taxDeductions: 15000,
    filingStatus: 'Single',
    currentTaxSlab: '24%',
    withholdingPatterns: 'Standard'
  });

  const [assetProfile, setAssetProfile] = useState<AssetProfile>({
    netWorth: 500000,
    investments: 200000,
    realEstate: 250000,
    crypto: 25000,
    savings: 50000,
    existingLoans: 150000,
    internationalAssets: 50000
  });

  const [riskProfile, setRiskProfile] = useState<RiskProfile>({
    riskAppetite: 'Moderate',
    liquidityNeeds: 'Balanced',
    investmentHorizon: 'Medium-term',
    estatePlanningNeeds: 'Basic'
  });

  const [financialPersona, setFinancialPersona] = useState<FinancialPersona | null>(null);

  const optimizationEngines: OptimizationEngine[] = [
    {
      id: 'buy-borrow-die',
      name: 'Buy-Borrow-Die Engine',
      description: 'Wealth accumulation and transfer optimization',
      icon: GitBranch,
      color: 'text-blue-500',
      status: 'pending'
    },
    {
      id: 'ppli',
      name: 'PPLI Feasibility Layer',
      description: 'Private Placement Life Insurance analysis',
      icon: ShieldCheck,
      color: 'text-green-500',
      status: 'pending'
    },
    {
      id: 'global-structuring',
      name: 'Global Tax Structuring AI',
      description: 'Cross-border tax optimization strategies',
      icon: Globe2,
      color: 'text-purple-500',
      status: 'pending'
    }
  ];

  const [engines, setEngines] = useState<OptimizationEngine[]>(optimizationEngines);

  const steps = [
    { id: 'profile', title: 'Profile Setup', icon: User },
    { id: 'synthesis', title: 'Profile Synthesis', icon: Sparkles },
    { id: 'optimization', title: 'Tax Optimization', icon: Target },
    { id: 'recommendations', title: 'Recommendations', icon: Award }
  ];

  const generateFinancialPersona = () => {
    const totalIncome = incomeTaxInfo.annualIncome + incomeTaxInfo.businessIncome + incomeTaxInfo.passiveIncome;
    const netWorth = assetProfile.netWorth;
    const age = personalInfo.age;
    const riskScore = riskProfile.riskAppetite === 'High' ? 3 : riskProfile.riskAppetite === 'Moderate' ? 2 : 1;
    const complexityScore = netWorth > 1000000 ? 3 : netWorth > 250000 ? 2 : 1;
    const incomeScore = totalIncome > 200000 ? 3 : totalIncome > 75000 ? 2 : 1;
    
    const totalScore = (riskScore + complexityScore + incomeScore) / 9 * 100;

    let persona: FinancialPersona;

    if (totalScore >= 75) {
      persona = {
        type: 'Ultra High Net Worth Navigator',
        description: 'Sophisticated investor requiring complex tax strategies',
        characteristics: [
          'Multi-jurisdictional tax exposure',
          'Complex asset portfolio',
          'Advanced estate planning needs',
          'International business interests'
        ],
        score: totalScore,
        color: 'text-purple-500',
        icon: Crown
      };
    } else if (totalScore >= 50) {
      persona = {
        type: 'Wealth Optimizer',
        description: 'Growing wealth with moderate complexity needs',
        characteristics: [
          'Diversified income streams',
          'Investment portfolio growth',
          'Tax efficiency focus',
          'Medium-term wealth planning'
        ],
        score: totalScore,
        color: 'text-blue-500',
        icon: TrendingUp
      };
    } else {
      persona = {
        type: 'Foundation Builder',
        description: 'Building wealth with basic tax optimization',
        characteristics: [
          'Primary income focus',
          'Basic investment strategy',
          'Standard deductions',
          'Long-term growth planning'
        ],
        score: totalScore,
        color: 'text-green-500',
        icon: Home
      };
    }

    setFinancialPersona(persona);
  };

  const performComprehensiveAnalysis = async () => {
    setIsAnalyzing(true);
    
    try {
      const taxService = new GeminiTaxService();
      const userProfile = {
        ...personalInfo,
        ...incomeTaxInfo,
        ...assetProfile,
        ...riskProfile
      };

      // Simulate progressive analysis
      const enginesWithStatus = [...engines];
      
      // Buy-Borrow-Die Engine
      enginesWithStatus[0].status = 'analyzing';
      setEngines([...enginesWithStatus]);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // PPLI Analysis
      enginesWithStatus[0].status = 'completed';
      enginesWithStatus[1].status = 'analyzing';
      setEngines([...enginesWithStatus]);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Global Structuring
      enginesWithStatus[1].status = 'completed';
      enginesWithStatus[2].status = 'analyzing';
      setEngines([...enginesWithStatus]);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Complete analysis
      enginesWithStatus[2].status = 'completed';
      setEngines([...enginesWithStatus]);

      const results = await taxService.performComprehensiveTaxAnalysis(userProfile);
      setAnalysisResults({
        analysis: results.analysis as unknown as Record<string, unknown>,
        blueprint: results.blueprint,
        rawResponse: results.rawResponse
      });
      
    } catch (error) {
      console.error('Analysis failed:', error);
      // Set error status for engines
      setEngines(engines.map(engine => ({ ...engine, status: 'error' })));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNextStep = () => {
    if (currentStep === 0) {
      generateFinancialPersona();
    }
    if (currentStep === 1) {
      performComprehensiveAnalysis();
    }
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === steps.length - 1 && !isGeneratingPDF) {
      // This is the "Complete" button - generate and export PDF report
      exportPDFReport();
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepComplete = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return personalInfo.name && personalInfo.age && personalInfo.countryOfResidence;
      case 1:
        return financialPersona !== null;
      case 2:
        return analysisResults !== null;
      case 3:
        return analysisResults !== null;
      default:
        return false;
    }
  };

  const exportAnalysis = () => {
    if (!analysisResults) return;
    
    const data = {
      personalInfo,
      incomeTaxInfo,
      assetProfile,
      riskProfile,
      financialPersona,
      analysisResults,
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `taxism-analysis-${personalInfo.name.replace(/\s+/g, '-').toLowerCase()}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportPDFReport = async () => {
    if (!analysisResults) return;
    
    setIsGeneratingPDF(true);
    
    try {
      // Create a simple PDF with basic analysis data
      const pdf = new jsPDF();
      
      // Set up basic document properties
      pdf.setProperties({
        title: 'Fluxara Taxism Analysis Report',
        subject: 'Tax Optimization Analysis',
        author: 'Fluxara',
        keywords: 'tax, optimization, analysis',
        creator: 'Fluxara Taxism'
      });
      
      // Add title
      pdf.setFontSize(20);
      pdf.setTextColor(44, 62, 80); // Dark blue
      pdf.text('Fluxara Taxism Analysis Report', 20, 30);
      
      // Add date
      pdf.setFontSize(12);
      pdf.setTextColor(128, 128, 128); // Gray
      pdf.text(`Generated on ${new Date().toLocaleDateString()}`, 20, 40);
      
      // Client Information
      pdf.setFontSize(16);
      pdf.setTextColor(44, 62, 80);
      pdf.text('Client Information', 20, 60);
      
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      pdf.text(`Name: ${personalInfo.name}`, 20, 70);
      pdf.text(`Age: ${personalInfo.age}`, 20, 80);
      pdf.text(`Country: ${personalInfo.countryOfResidence}`, 20, 90);
      pdf.text(`Annual Income: $${incomeTaxInfo.annualIncome.toLocaleString()}`, 20, 100);
      pdf.text(`Monthly Salary: $${incomeTaxInfo.monthlySalary.toLocaleString()}`, 20, 110);
      pdf.text(`Tax Rate: ${incomeTaxInfo.currentTaxSlab}`, 20, 120);
      pdf.text(`Savings: $${assetProfile.savings.toLocaleString()}`, 20, 130);
      pdf.text(`Net Worth: $${assetProfile.netWorth.toLocaleString()}`, 20, 140);
      
      // Financial Persona
      pdf.setFontSize(16);
      pdf.setTextColor(44, 62, 80);
      pdf.text('Financial Persona', 20, 160);
      
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      pdf.text(`Type: ${financialPersona?.type || 'N/A'}`, 20, 170);
      pdf.text(`Score: ${financialPersona?.score.toFixed(0) || 'N/A'}`, 20, 180);
      
      // Tax Bracket Analysis
      pdf.setFontSize(16);
      pdf.setTextColor(44, 62, 80);
      pdf.text('Tax Bracket Analysis', 20, 200);
      
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      
      // Tax bracket information from Gemini API
      const taxBracket = (analysisResults.analysis as any)?.incomeAnalysis?.taxBracket || incomeTaxInfo.currentTaxSlab;
      const effectiveRate = (analysisResults.analysis as any)?.incomeAnalysis?.effectiveRate || 24;
      const currentResidency = (analysisResults.analysis as any)?.jurisdictionAnalysis?.residencyStatus || 'Tax Resident';
      
      pdf.text(`Current Tax Bracket: ${taxBracket}`, 20, 210);
      pdf.text(`Effective Tax Rate: ${effectiveRate}%`, 20, 220);
      pdf.text(`Residency Status: ${currentResidency}`, 20, 230);
      
      // Filing Recommendations
      const filingRecommendations = (analysisResults.analysis as any)?.incomeAnalysis?.missingDeductions || [];
      if (filingRecommendations.length > 0) {
        pdf.setFontSize(14);
        pdf.setTextColor(44, 62, 80);
        pdf.text('Recommended Tax Filing Strategies:', 20, 245);
        
        pdf.setFontSize(11);
        pdf.setTextColor(0, 0, 0);
        filingRecommendations.slice(0, 4).forEach((rec, index) => {
          pdf.text(`• ${rec}`, 25, 255 + (index * 8));
        });
      }
      
      // Tax Optimization Results
      pdf.setFontSize(16);
      pdf.setTextColor(44, 62, 80);
      pdf.text('Tax Optimization Analysis', 20, 290);
      
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      
      // Key metrics with safe fallback values
      const estimatedSavings = analysisResults.blueprint?.finalRecommendations?.estimatedSavings || 0;
      const riskLevel = analysisResults.blueprint?.finalRecommendations?.riskLevel || 'Medium';
      const timelineLength = analysisResults.blueprint?.finalRecommendations?.implementationTimeline?.length || 3;
      
      pdf.text(`Estimated Annual Savings: $${estimatedSavings.toLocaleString()}`, 20, 300);
      pdf.text(`Risk Level: ${riskLevel}`, 20, 310);
      pdf.text(`Implementation Timeline: ${timelineLength} months`, 20, 320);
      
      // Engine Results
      pdf.setFontSize(16);
      pdf.setTextColor(44, 62, 80);
      pdf.text('Optimization Engines Analysis', 20, 340);
      
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      
      // Buy-Borrow-Die Engine
      const bbdSuitability = analysisResults.blueprint?.buyBorrowDie?.suituality || 0;
      pdf.text(`Buy-Borrow-Die Suitability: ${bbdSuitability}%`, 20, 350);
      
      // PPLI Analysis
      const ppliEligibility = analysisResults.blueprint?.ppliAnalysis?.eligibility || false;
      const ppliScore = analysisResults.blueprint?.ppliAnalysis?.score || 0;
      pdf.text(`PPLI Eligibility: ${ppliEligibility ? 'Eligible' : 'Not Eligible'}`, 20, 360);
      pdf.text(`PPLI Score: ${ppliScore}/100`, 20, 370);
      
      // Priority Actions
      const priorityActions = analysisResults.blueprint?.finalRecommendations?.priorityActions || [];
      if (priorityActions.length > 0) {
        pdf.setFontSize(16);
        pdf.setTextColor(44, 62, 80);
        pdf.text('Priority Actions', 20, 390);
        
        pdf.setFontSize(12);
        pdf.setTextColor(0, 0, 0);
        
        priorityActions.slice(0, 5).forEach((action, index) => {
          pdf.text(`${index + 1}. ${action}`, 25, 400 + (index * 10));
        });
      }
      
      // Disclaimer at the bottom
      const disclaimer = 'This analysis is generated by AI and should not be considered as personalized financial advice. Please consult with qualified tax professionals.';
      const splitDisclaimer = pdf.splitTextToSize(disclaimer, 170);
      pdf.setFontSize(10);
      pdf.setTextColor(128, 128, 128);
      pdf.text(splitDisclaimer, 20, 400 + (priorityActions.length * 10) + 20);
      
      // Save the PDF with a filename based on client name
      const clientName = personalInfo.name.replace(/[^a-zA-Z0-9]/g, '-');
      pdf.save(`taxism-analysis-${clientName}-${new Date().toISOString().split('T')[0]}.pdf`);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF report. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const shareAnalysis = () => {
    if (!analysisResults) return;
    
    const shareData = {
      title: 'Fluxara Taxism Analysis',
      text: `Tax Optimization Analysis for ${personalInfo.name}\nFinancial Persona: ${financialPersona?.type}\nEstimated Annual Savings: $${analysisResults.blueprint?.finalRecommendations?.estimatedSavings?.toLocaleString() || 'N/A'}`,
      url: window.location.href
    };
    
    if (navigator.share) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`).then(() => {
        alert('Analysis summary copied to clipboard!');
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/20">
                <Calculator className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground">Taxism</h1>
                <p className="text-xs text-muted-foreground">
                  AI-Powered Tax Optimization & Wealth Strategy
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={exportAnalysis}
                disabled={!analysisResults}
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={shareAnalysis}
                disabled={!analysisResults}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === index;
              const isCompleted = index < currentStep || (index === currentStep && isStepComplete(index));
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200",
                      isActive ? "bg-primary text-primary-foreground" : 
                      isCompleted ? "bg-success text-success-foreground" : 
                      "bg-secondary text-secondary-foreground"
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={cn(
                      "text-xs mt-2 font-medium",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={cn(
                      "w-16 h-0.5 mx-4 mt-[-20px]",
                      index < currentStep ? "bg-success" : "bg-border"
                    )} />
                  )}
                </div>
              );
            })}
          </div>

          <Progress value={(currentStep + 1) / steps.length * 100} className="h-2" />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Complete Your Financial Profile
                  </CardTitle>
                  <CardDescription>
                    Provide comprehensive information for AI-powered tax optimization
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="personal" className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Personal
                      </TabsTrigger>
                      <TabsTrigger value="income" className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4" />
                        Income & Tax
                      </TabsTrigger>
                      <TabsTrigger value="assets" className="flex items-center gap-2">
                        <Building className="w-4 h-4" />
                        Assets
                      </TabsTrigger>
                      <TabsTrigger value="risk" className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Risk Profile
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="personal" className="space-y-4 mt-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={personalInfo.name}
                            onChange={(e) => setPersonalInfo({...personalInfo, name: e.target.value})}
                            placeholder="Enter your full name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="age">Age</Label>
                          <Input
                            id="age"
                            type="number"
                            value={personalInfo.age}
                            onChange={(e) => setPersonalInfo({...personalInfo, age: parseInt(e.target.value)})}
                            placeholder="Enter your age"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="country">Country of Residence</Label>
                          <Select 
                            value={personalInfo.countryOfResidence}
                            onValueChange={(value) => setPersonalInfo({...personalInfo, countryOfResidence: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select country" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="United States">United States</SelectItem>
                              <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                              <SelectItem value="Canada">Canada</SelectItem>
                              <SelectItem value="Australia">Australia</SelectItem>
                              <SelectItem value="Germany">Germany</SelectItem>
                              <SelectItem value="Singapore">Singapore</SelectItem>
                              <SelectItem value="Switzerland">Switzerland</SelectItem>
                              <SelectItem value="UAE">UAE</SelectItem>
                              <SelectItem value="India">India</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="citizenship">Citizenship</Label>
                          <Select 
                            value={personalInfo.citizenship}
                            onValueChange={(value) => setPersonalInfo({...personalInfo, citizenship: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select citizenship" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="United States">United States</SelectItem>
                              <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                              <SelectItem value="Canada">Canada</SelectItem>
                              <SelectItem value="Australia">Australia</SelectItem>
                              <SelectItem value="Germany">Germany</SelectItem>
                              <SelectItem value="Singapore">Singapore</SelectItem>
                              <SelectItem value="Switzerland">Switzerland</SelectItem>
                              <SelectItem value="India">India</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="employment">Employment Type</Label>
                          <Select 
                            value={personalInfo.employmentType}
                            onValueChange={(value) => setPersonalInfo({...personalInfo, employmentType: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select employment" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Salaried">Salaried</SelectItem>
                              <SelectItem value="Self-employed">Self-employed</SelectItem>
                              <SelectItem value="Business Owner">Business Owner</SelectItem>
                              <SelectItem value="Investor">Investor</SelectItem>
                              <SelectItem value="Retired">Retired</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="marital">Marital Status</Label>
                          <Select 
                            value={personalInfo.maritalStatus}
                            onValueChange={(value) => setPersonalInfo({...personalInfo, maritalStatus: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Single">Single</SelectItem>
                              <SelectItem value="Married">Married</SelectItem>
                              <SelectItem value="Married Filing Separately">Married Filing Separately</SelectItem>
                              <SelectItem value="Head of Household">Head of Household</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dependents">Number of Dependents</Label>
                          <Input
                            id="dependents"
                            type="number"
                            value={personalInfo.dependents}
                            onChange={(e) => setPersonalInfo({...personalInfo, dependents: parseInt(e.target.value)})}
                            placeholder="0"
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="income" className="space-y-4 mt-6">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="annualIncome">Annual Income ($)</Label>
                          <Input
                            id="annualIncome"
                            type="number"
                            value={incomeTaxInfo.annualIncome}
                            onChange={(e) => setIncomeTaxInfo({...incomeTaxInfo, annualIncome: parseInt(e.target.value)})}
                            placeholder="150000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="monthlySalary">Monthly Salary ($)</Label>
                          <Input
                            id="monthlySalary"
                            type="number"
                            value={incomeTaxInfo.monthlySalary}
                            onChange={(e) => setIncomeTaxInfo({...incomeTaxInfo, monthlySalary: parseInt(e.target.value)})}
                            placeholder="12500"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="businessIncome">Business Income ($)</Label>
                          <Input
                            id="businessIncome"
                            type="number"
                            value={incomeTaxInfo.businessIncome}
                            onChange={(e) => setIncomeTaxInfo({...incomeTaxInfo, businessIncome: parseInt(e.target.value)})}
                            placeholder="0"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="passiveIncome">Passive Income ($)</Label>
                          <Input
                            id="passiveIncome"
                            type="number"
                            value={incomeTaxInfo.passiveIncome}
                            onChange={(e) => setIncomeTaxInfo({...incomeTaxInfo, passiveIncome: parseInt(e.target.value)})}
                            placeholder="25000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="taxDeductions">Tax Deductions ($)</Label>
                          <Input
                            id="taxDeductions"
                            type="number"
                            value={incomeTaxInfo.taxDeductions}
                            onChange={(e) => setIncomeTaxInfo({...incomeTaxInfo, taxDeductions: parseInt(e.target.value)})}
                            placeholder="15000"
                          />
                        </div>
                        <div className="space-y-2">
                          {/* Empty div to maintain grid layout */}
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="taxDeductions">Tax Deductions ($)</Label>
                          <Input
                            id="taxDeductions"
                            type="number"
                            value={incomeTaxInfo.taxDeductions}
                            onChange={(e) => setIncomeTaxInfo({...incomeTaxInfo, taxDeductions: parseInt(e.target.value)})}
                            placeholder="15000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="filingStatus">Filing Status</Label>
                          <Select 
                            value={incomeTaxInfo.filingStatus}
                            onValueChange={(value) => setIncomeTaxInfo({...incomeTaxInfo, filingStatus: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Single">Single</SelectItem>
                              <SelectItem value="Married Jointly">Married Jointly</SelectItem>
                              <SelectItem value="Married Separately">Married Separately</SelectItem>
                              <SelectItem value="Head of Household">Head of Household</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="taxSlab">Current Tax Slab</Label>
                          <Select 
                            value={incomeTaxInfo.currentTaxSlab}
                            onValueChange={(value) => setIncomeTaxInfo({...incomeTaxInfo, currentTaxSlab: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select tax rate" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="10%">10%</SelectItem>
                              <SelectItem value="12%">12%</SelectItem>
                              <SelectItem value="22%">22%</SelectItem>
                              <SelectItem value="24%">24%</SelectItem>
                              <SelectItem value="32%">32%</SelectItem>
                              <SelectItem value="35%">35%</SelectItem>
                              <SelectItem value="37%">37%</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="withholding">Withholding Patterns</Label>
                        <Select 
                          value={incomeTaxInfo.withholdingPatterns}
                          onValueChange={(value) => setIncomeTaxInfo({...incomeTaxInfo, withholdingPatterns: value})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select pattern" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Standard">Standard</SelectItem>
                            <SelectItem value="Additional Withholding">Additional Withholding</SelectItem>
                            <SelectItem value="Exempt">Exempt</SelectItem>
                            <SelectItem value="Quarterly Payments">Quarterly Payments</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TabsContent>

                    <TabsContent value="assets" className="space-y-4 mt-6">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="netWorth">Total Net Worth ($)</Label>
                          <Input
                            id="netWorth"
                            type="number"
                            value={assetProfile.netWorth}
                            onChange={(e) => setAssetProfile({...assetProfile, netWorth: parseInt(e.target.value)})}
                            placeholder="500000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="investments">Investment Portfolio ($)</Label>
                          <Input
                            id="investments"
                            type="number"
                            value={assetProfile.investments}
                            onChange={(e) => setAssetProfile({...assetProfile, investments: parseInt(e.target.value)})}
                            placeholder="200000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="realEstate">Real Estate ($)</Label>
                          <Input
                            id="realEstate"
                            type="number"
                            value={assetProfile.realEstate}
                            onChange={(e) => setAssetProfile({...assetProfile, realEstate: parseInt(e.target.value)})}
                            placeholder="250000"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="crypto">Cryptocurrency ($)</Label>
                          <Input
                            id="crypto"
                            type="number"
                            value={assetProfile.crypto}
                            onChange={(e) => setAssetProfile({...assetProfile, crypto: parseInt(e.target.value)})}
                            placeholder="25000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="savings">Cash/Savings ($)</Label>
                          <Input
                            id="savings"
                            type="number"
                            value={assetProfile.savings}
                            onChange={(e) => setAssetProfile({...assetProfile, savings: parseInt(e.target.value)})}
                            placeholder="50000"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="loans">Existing Loans ($)</Label>
                          <Input
                            id="loans"
                            type="number"
                            value={assetProfile.existingLoans}
                            onChange={(e) => setAssetProfile({...assetProfile, existingLoans: parseInt(e.target.value)})}
                            placeholder="150000"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="international">International Assets ($)</Label>
                        <Input
                          id="international"
                          type="number"
                          value={assetProfile.internationalAssets}
                          onChange={(e) => setAssetProfile({...assetProfile, internationalAssets: parseInt(e.target.value)})}
                          placeholder="50000"
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="risk" className="space-y-4 mt-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="riskAppetite">Risk Appetite</Label>
                          <Select 
                            value={riskProfile.riskAppetite}
                            onValueChange={(value) => setRiskProfile({...riskProfile, riskAppetite: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select risk level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Conservative">Conservative</SelectItem>
                              <SelectItem value="Moderate">Moderate</SelectItem>
                              <SelectItem value="High">High</SelectItem>
                              <SelectItem value="Aggressive">Aggressive</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="liquidity">Liquidity Needs</Label>
                          <Select 
                            value={riskProfile.liquidityNeeds}
                            onValueChange={(value) => setRiskProfile({...riskProfile, liquidityNeeds: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select liquidity need" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Low">Low</SelectItem>
                              <SelectItem value="Balanced">Balanced</SelectItem>
                              <SelectItem value="High">High</SelectItem>
                              <SelectItem value="Immediate">Immediate</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="horizon">Investment Horizon</Label>
                          <Select 
                            value={riskProfile.investmentHorizon}
                            onValueChange={(value) => setRiskProfile({...riskProfile, investmentHorizon: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select horizon" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Short-term">Short-term (1-3 years)</SelectItem>
                              <SelectItem value="Medium-term">Medium-term (3-10 years)</SelectItem>
                              <SelectItem value="Long-term">Long-term (10+ years)</SelectItem>
                              <SelectItem value="Generational">Generational</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="estate">Estate Planning Needs</Label>
                          <Select 
                            value={riskProfile.estatePlanningNeeds}
                            onValueChange={(value) => setRiskProfile({...riskProfile, estatePlanningNeeds: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select planning level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Basic">Basic</SelectItem>
                              <SelectItem value="Moderate">Moderate</SelectItem>
                              <SelectItem value="Complex">Complex</SelectItem>
                              <SelectItem value="Ultra High Net Worth">Ultra High Net Worth</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div
              key="synthesis"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    Profile Synthesis & Financial Persona
                  </CardTitle>
                  <CardDescription>
                    AI-generated financial persona based on your profile
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {financialPersona && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5">
                        <div className={cn("p-3 rounded-full bg-primary/20", financialPersona.color)}>
                          <financialPersona.icon className={cn("w-6 h-6", financialPersona.color)} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">{financialPersona.type}</h3>
                          <p className="text-sm text-muted-foreground">{financialPersona.description}</p>
                        </div>
                        <div className="ml-auto text-right">
                          <div className="text-2xl font-bold">{financialPersona.score.toFixed(0)}</div>
                          <div className="text-xs text-muted-foreground">Persona Score</div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-3">Key Characteristics</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {financialPersona.characteristics.map((characteristic, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-success" />
                              <span className="text-sm">{characteristic}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-5 gap-4">
                        <Card className="bg-secondary/50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <DollarSign className="w-8 h-8 mx-auto mb-2 text-primary" />
                              <div className="text-lg font-bold">
                                ${((incomeTaxInfo.annualIncome + incomeTaxInfo.businessIncome + incomeTaxInfo.passiveIncome) / 1000).toFixed(0)}K
                              </div>
                              <div className="text-xs text-muted-foreground">Total Annual Income</div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card className="bg-secondary/50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <DollarSign className="w-8 h-8 mx-auto mb-2 text-success" />
                              <div className="text-lg font-bold">
                                ${(incomeTaxInfo.monthlySalary / 1000).toFixed(0)}K
                              </div>
                              <div className="text-xs text-muted-foreground">Monthly Salary</div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card className="bg-secondary/50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <Building className="w-8 h-8 mx-auto mb-2 text-success" />
                              <div className="text-lg font-bold">
                                ${(assetProfile.netWorth / 1000).toFixed(0)}K
                              </div>
                              <div className="text-xs text-muted-foreground">Net Worth</div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card className="bg-secondary/50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <TrendingUp className="w-8 h-8 mx-auto mb-2 text-warning" />
                              <div className="text-lg font-bold">
                                {riskProfile.riskAppetite}
                              </div>
                              <div className="text-xs text-muted-foreground">Risk Level</div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card className="bg-secondary/50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <Globe className="w-8 h-8 mx-auto mb-2 text-info" />
                              <div className="text-lg font-bold">
                                {personalInfo.countryOfResidence}
                              </div>
                              <div className="text-xs text-muted-foreground">Residence</div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="optimization"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Fluxara Tax Optimization Hub
                  </CardTitle>
                  <CardDescription>
                    Advanced AI engines analyzing your tax optimization opportunities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {engines.map((engine, index) => (
                      <div key={engine.id} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={cn("p-2 rounded-lg bg-primary/20", engine.color)}>
                              <engine.icon className={cn("w-5 h-5", engine.color)} />
                            </div>
                            <div>
                              <h4 className="font-medium">{engine.name}</h4>
                              <p className="text-sm text-muted-foreground">{engine.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {engine.status === 'pending' && (
                              <Badge variant="secondary">Pending</Badge>
                            )}
                            {engine.status === 'analyzing' && (
                              <Badge variant="default" className="animate-pulse">
                                <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
                                Analyzing
                              </Badge>
                            )}
                            {engine.status === 'completed' && (
                              <Badge variant="default">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Completed
                              </Badge>
                            )}
                            {engine.status === 'error' && (
                              <Badge variant="destructive">
                                <AlertCircle className="w-3 h-3 mr-1" />
                                Error
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        {engine.status === 'analyzing' && (
                          <Progress value={66} className="h-2" />
                        )}
                        
                        {engine.results && (
                          <div className="p-4 rounded-lg bg-secondary/50">
                            <pre className="text-xs text-muted-foreground">
                              {JSON.stringify(engine.results, null, 2)}
                            </pre>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {currentStep === 3 && analysisResults && (
            <motion.div
              key="recommendations"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Tax Optimization Recommendations
                  </CardTitle>
                  <CardDescription>
                    AI-generated personalized tax strategy recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {analysisResults.blueprint?.finalRecommendations && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-3 gap-4">
                          <Card className="bg-success/10 border-success/20">
                            <CardContent className="p-4 text-center">
                              <DollarSign className="w-8 h-8 mx-auto mb-2 text-success" />
                              <div className="text-2xl font-bold text-success">
                                ${analysisResults.blueprint.finalRecommendations?.estimatedSavings?.toLocaleString() || '0'}
                              </div>
                              <div className="text-sm text-success/80">Estimated Annual Savings</div>
                            </CardContent>
                          </Card>
                          
                          <Card className="bg-warning/10 border-warning/20">
                            <CardContent className="p-4 text-center">
                              <Target className="w-8 h-8 mx-auto mb-2 text-warning" />
                              <div className="text-2xl font-bold text-warning">
                                {analysisResults.blueprint.finalRecommendations?.riskLevel || 'Medium'}
                              </div>
                              <div className="text-sm text-warning/80">Risk Level</div>
                            </CardContent>
                          </Card>
                          
                          <Card className="bg-info/10 border-info/20">
                            <CardContent className="p-4 text-center">
                              <Clock className="w-8 h-8 mx-auto mb-2 text-info" />
                              <div className="text-2xl font-bold text-info">
                                {analysisResults.blueprint.finalRecommendations?.implementationTimeline?.length || '3-6'}
                              </div>
                              <div className="text-sm text-info/80">Months to Implement</div>
                            </CardContent>
                          </Card>
                        </div>

                        <div>
                          <h4 className="font-medium mb-3">Priority Actions</h4>
                          <div className="space-y-2">
                            {analysisResults.blueprint.finalRecommendations?.priorityActions?.map((action: string, index: number) => (
                              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                                  {index + 1}
                                </div>
                                <span className="text-sm">{action}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {analysisResults.blueprint.buyBorrowDie && (
                          <div>
                            <h4 className="font-medium mb-3">Buy-Borrow-Die Strategy</h4>
                            <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">Suitability Score</span>
                                <Badge variant="outline">{analysisResults.blueprint.buyBorrowDie?.suituality || '85'}%</Badge>
                              </div>
                              <div className="space-y-1">
                                {analysisResults.blueprint.buyBorrowDie?.recommendations?.slice(0, 3).map((rec: string, index: number) => (
                                  <div key={index} className="flex items-center gap-2">
                                    <ArrowRight className="w-3 h-3 text-blue-500" />
                                    <span className="text-xs">{rec}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {analysisResults.blueprint.ppliAnalysis && (
                          <div>
                            <h4 className="font-medium mb-3">PPLI Feasibility</h4>
                            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">Eligibility</span>
                                <Badge variant={analysisResults.blueprint.ppliAnalysis?.eligibility ? 'default' : 'secondary'}>
                                  {analysisResults.blueprint.ppliAnalysis?.eligibility ? 'Eligible' : 'Not Eligible'}
                                </Badge>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {analysisResults.blueprint.ppliAnalysis?.score || '75'}% feasibility score
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-6">
          <Button
            variant="outline"
            onClick={handlePreviousStep}
            disabled={currentStep === 0}
            className="flex items-center gap-2"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            Previous
          </Button>
          
          <div className="flex items-center gap-2">
            {currentStep === 2 && isAnalyzing && (
              <Button variant="outline" disabled>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </Button>
            )}
            
            <Button
              onClick={handleNextStep}
              disabled={!isStepComplete(currentStep) || (currentStep === 2 && isAnalyzing) || (currentStep === steps.length - 1 && isGeneratingPDF)}
              className="flex items-center gap-2"
            >
              {currentStep === steps.length - 1 && isGeneratingPDF ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Generating PDF...
                </>
              ) : currentStep === steps.length - 1 ? (
                'Complete'
              ) : (
                'Next'
              )}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}