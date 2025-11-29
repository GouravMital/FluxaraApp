// @ts-expect-error – package not installed, using stub for now
import { GoogleGenerativeAI } from '@google/generative-ai';

interface UserProfile {
  name: string;
  age: number;
  countryOfResidence: string;
  citizenship: string;
  employmentType: string;
  annualIncome: number;
  taxDeductions: number;
  filingStatus: string;
  currentTaxSlab: string;
  withholdingPatterns: string;
  investments: number;
  realEstate: number;
  crypto: number;
  savings: number;
  netWorth: number;
  existingLoans: number;
  riskAppetite: string;
  liquidityNeeds: string;
  investmentHorizon: string;
  businessIncome: number;
  passiveIncome: number;
  internationalAssets: number;
  estatePlanningNeeds: string;
}

interface TaxAnalysis {
  jurisdictionAnalysis: {
    country: string;
    taxRules: string[];
    slabs: Array<{income: number; rate: number}>;
    exemptions: string[];
    residencyStatus: string;
    taxTreaties: string[];
    territorialTaxRules: string[];
  };
  incomeAnalysis: {
    taxBracket: string;
    effectiveRate: number;
    missingDeductions: string[];
    withholdingGap: number;
    businessIncomeOptimization: string[];
    passiveIncomeStrategies: string[];
  };
  assetAnalysis: {
    assetMix: { [key: string]: number };
    liquidityScore: number;
    cashflowPattern: string;
    riskProfile: string;
    internationalExposure: number;
    assetProtectionGaps: string[];
  };
  userDNAScore: {
    incomeLevel: string;
    assetDiversification: number;
    debtHealth: number;
    taxEfficiency: number;
    overallScore: number;
    riskTolerance: string;
    liquidityProfile: string;
    investmentTimeline: string;
    complexityLevel: string;
  };
}

interface OptimizationBlueprint {
  buyBorrowDie: {
    suitability: number;
    recommendations: string[];
    loanCapacity: number;
    assetPurchaseTiming: string[];
    inheritanceEfficiency: number;
    buyPhaseAnalysis: {
      optimalAssets: string[];
      timingStrategy: string;
      taxBenefits: string[];
    };
    borrowingStrategy: {
      loanToValueBands: string[];
      serviceabilityMetrics: string[];
      riskConsiderations: string[];
    };
    wealthTransfer: {
      steppedUpBasisOpportunities: string[];
      interGenerationalStrategies: string[];
      estatePlanningTools: string[];
    };
  };
  ppliAnalysis: {
    eligibility: boolean;
    score: number;
    reasons: string[];
    alternatives: string[];
    benefits: string[];
    assetProtectionCheck: {
      shieldableAssets: string[];
      protectionLevel: string;
      legalStructures: string[];
    };
    insuranceEligibility: {
      incomeCriteria: boolean;
      netWorthCriteria: boolean;
      ageCriteria: boolean;
      healthConsiderations: string[];
    };
    ppliDesignSuggestion: {
      structureType: string;
      premiumFinancing: string;
      investmentOptions: string[];
      complianceRequirements: string[];
    };
  };
  globalStructuring: {
    currentExposure: string[];
    optimizationOpportunities: string[];
    jurisdictionRecommendations: string[];
    treatyBenefits: string[];
    riskFlags: string[];
    residencyModel: {
      currentResidency: string;
      alternativeOptions: string[];
      citizenshipPaths: string[];
      taxImpactSimulations: string[];
    };
    optimalJurisdictionMap: {
      recommendedPath: string;
      timeline: string;
      costAnalysis: string[];
      complianceRequirements: string[];
    };
    crossBorderOptimizer: {
      treatyNetworks: string[];
      withholdingOptimization: string[];
      transferPricingBenefits: string[];
      complianceSafeguards: string[];
    };
  };
  finalRecommendations: {
    priorityActions: string[];
    estimatedSavings: number;
    riskLevel: string;
    implementationTimeline: string[];
    liquidityStrategies: string[];
    complianceSafetyLevels: string[];
    alternativeOptions: string[];
  };
}

class GeminiTaxService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || 'demo-key';
    if (!apiKey || apiKey === 'demo-key') {
      console.warn('Gemini API key is not configured - using demo mode');
      this.genAI = null as any;
      this.model = null as any;
    } else {
      this.genAI = new GoogleGenerativeAI(apiKey);
      this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
    }
  }

  async performComprehensiveTaxAnalysis(userProfile: Partial<UserProfile>): Promise<{
    analysis: TaxAnalysis;
    blueprint: OptimizationBlueprint;
    rawResponse: string;
  }> {
    // Demo mode - return fallback data immediately
    if (!this.model) {
      console.log('Running in demo mode - using fallback analysis');
      return {
        analysis: this.getFallbackTaxAnalysis(userProfile),
        blueprint: this.getFallbackBlueprint(userProfile),
        rawResponse: 'Demo mode - Fallback analysis data'
      };
    }

    const prompt = this.generateTaxAnalysisPrompt(userProfile);
    
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Parse the AI response into structured data
      const structuredData = this.parseTaxAnalysisResponse(text, userProfile);
      
      return {
        analysis: structuredData.analysis,
        blueprint: structuredData.blueprint,
        rawResponse: text
      };
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      // Return fallback data if API fails
      return {
        analysis: this.getFallbackTaxAnalysis(userProfile),
        blueprint: this.getFallbackBlueprint(userProfile),
        rawResponse: 'API Error - Using fallback analysis'
      };
    }
  }

  private generateTaxAnalysisPrompt(userProfile: Partial<UserProfile>): string {
    return `
You are an expert international tax analyst and wealth management advisor. Analyze the following user profile and provide comprehensive tax optimization strategies.

USER PROFILE:
- Name: ${userProfile.name || 'Not specified'}
- Age: ${userProfile.age || 'Not specified'}
- Country of Residence: ${userProfile.countryOfResidence || 'Not specified'}
- Citizenship: ${userProfile.citizenship || 'Not specified'}
- Employment Type: ${userProfile.employmentType || 'Not specified'}
- Annual Income: $${userProfile.annualIncome?.toLocaleString() || 'Not specified'}
- Business Income: $${userProfile.businessIncome?.toLocaleString() || 'Not specified'}
- Passive Income: $${userProfile.passiveIncome?.toLocaleString() || 'Not specified'}
- Tax Deductions: $${userProfile.taxDeductions?.toLocaleString() || 'Not specified'}
- Filing Status: ${userProfile.filingStatus || 'Not specified'}
- Total Net Worth: $${userProfile.netWorth?.toLocaleString() || 'Not specified'}
- Investments: $${userProfile.investments?.toLocaleString() || 'Not specified'}
- Real Estate: $${userProfile.realEstate?.toLocaleString() || 'Not specified'}
- Crypto Assets: $${userProfile.crypto?.toLocaleString() || 'Not specified'}
- International Assets: $${userProfile.internationalAssets?.toLocaleString() || 'Not specified'}
- Existing Loans: $${userProfile.existingLoans?.toLocaleString() || 'Not specified'}
- Risk Appetite: ${userProfile.riskAppetite || 'Not specified'}
- Liquidity Needs: ${userProfile.liquidityNeeds || 'Not specified'}
- Investment Horizon: ${userProfile.investmentHorizon || 'Not specified'}
- Estate Planning Needs: ${userProfile.estatePlanningNeeds || 'Not specified'}

PROVIDE A COMPREHENSIVE ANALYSIS INCLUDING:

1. JURISDICTION ANALYSIS:
- Current tax residency status and implications
- Applicable tax rules and regulations
- Tax brackets and progressive rates
- Available exemptions and deductions
- Tax treaty benefits
- Territorial vs worldwide taxation rules

2. INCOME TAX OPTIMIZATION:
- Current tax bracket analysis
- Effective tax rate calculation
- Missing deduction opportunities
- Withholding optimization strategies
- Business income structuring recommendations
- Passive income tax strategies

3. ASSET PORTFOLIO ANALYSIS:
- Asset allocation assessment
- Liquidity analysis
- International exposure evaluation
- Asset protection gaps
- Cash flow patterns
- Risk profile alignment

4. BUY-BORROW-DIE STRATEGY:
- Suitability assessment (0-100 score)
- Optimal asset acquisition timing
- Loan-to-value recommendations
- Tax-efficient borrowing strategies
- Wealth transfer optimization
- Inheritance efficiency modeling

5. PPLI (PRIVATE PLACEMENT LIFE INSURANCE) FEASIBILITY:
- Eligibility assessment
- Asset protection opportunities
- Premium financing options
- Investment flexibility analysis
- Compliance requirements
- Alternative structures if not eligible

6. GLOBAL TAX STRUCTURING:
- Current tax exposure identification
- Jurisdiction optimization opportunities
- Residency/citizenship planning paths
- Cross-border tax treaty benefits
- Withholding tax minimization
- Compliance risk assessment

7. FINAL RECOMMENDATIONS:
- Priority action items
- Estimated tax savings potential
- Implementation timeline
- Risk level assessment
- Liquidity management strategies
- Alternative optimization options

Provide specific, actionable recommendations with dollar amounts, percentages, and timelines where applicable. Consider the user's risk tolerance, liquidity needs, and investment timeline.

Format your response as structured JSON with clear sections for each analysis component. Include confidence scores and risk assessments for each recommendation.
`;
  }

  private parseTaxAnalysisResponse(text: string, userProfile: Partial<UserProfile>): {
    analysis: TaxAnalysis;
    blueprint: OptimizationBlueprint;
  } {
    try {
      // Try to extract JSON from the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          analysis: parsed.analysis || this.getFallbackTaxAnalysis(userProfile),
          blueprint: parsed.blueprint || this.getFallbackBlueprint(userProfile)
        };
      }
    } catch (error) {
      console.warn('Failed to parse JSON response, using fallback:', error);
    }
    
    // Fallback to structured analysis based on text content
    return {
      analysis: this.getFallbackTaxAnalysis(userProfile),
      blueprint: this.getFallbackBlueprint(userProfile)
    };
  }

  private getFallbackTaxAnalysis(userProfile: Partial<UserProfile>): TaxAnalysis {
    const netWorth = userProfile.netWorth || 0;
    const annualIncome = userProfile.annualIncome || 0;
    const hasInternational = userProfile.internationalAssets && userProfile.internationalAssets > 0;
    
    return {
      jurisdictionAnalysis: {
        country: userProfile.countryOfResidence || 'United States',
        taxRules: [
          'Progressive income tax system',
          'Capital gains tax on investments',
          'Dividend tax rates vary by holding period',
          'Property tax on real estate holdings'
        ],
        slabs: this.getTaxSlabs(userProfile.countryOfResidence || 'United States'),
        exemptions: [
          'Standard deduction',
          'Retirement contribution deductions',
          'Health savings account contributions',
          'Education-related tax benefits'
        ],
        residencyStatus: 'Tax Resident',
        taxTreaties: hasInternational ? ['US-India Tax Treaty', 'US-UK Tax Treaty'] : ['Domestic tax treatment'],
        territorialTaxRules: ['Worldwide income taxation', 'Foreign tax credit available']
      },
      incomeAnalysis: {
        taxBracket: this.getTaxBracket(annualIncome),
        effectiveRate: this.getEffectiveRate(annualIncome),
        missingDeductions: [
          'Maximize retirement contributions',
          'Health savings account setup',
          'Education credits optimization',
          'Business expense deductions'
        ],
        withholdingGap: Math.round(annualIncome * 0.02),
        businessIncomeOptimization: [
          'Consider S-Corporation election',
          'Implement accountable plan',
          'Maximize Section 199A deduction'
        ],
        passiveIncomeStrategies: [
          'Real estate professional status',
          'Material participation optimization',
          'Passive activity loss grouping'
        ]
      },
      assetAnalysis: {
        assetMix: {
          'Investments': userProfile.investments || 0,
          'Real Estate': userProfile.realEstate || 0,
          'Cryptocurrency': userProfile.crypto || 0,
          'Cash/Savings': userProfile.savings || 0
        },
        liquidityScore: this.calculateLiquidityScore(userProfile),
        cashflowPattern: 'Stable with seasonal variations',
        riskProfile: userProfile.riskAppetite || 'Moderate',
        internationalExposure: userProfile.internationalAssets || 0,
        assetProtectionGaps: [
          'Limited liability entity setup',
          'Insurance coverage review',
          'Estate planning documentation'
        ]
      },
      userDNAScore: {
        incomeLevel: annualIncome > 200000 ? 'High' : annualIncome > 75000 ? 'Medium' : 'Low',
        assetDiversification: this.calculateDiversificationScore(userProfile),
        debtHealth: this.calculateDebtHealth(userProfile),
        taxEfficiency: this.calculateTaxEfficiency(userProfile),
        overallScore: Math.round((this.calculateDiversificationScore(userProfile) + this.calculateDebtHealth(userProfile) + this.calculateTaxEfficiency(userProfile)) / 3),
        riskTolerance: userProfile.riskAppetite || 'Moderate',
        liquidityProfile: userProfile.liquidityNeeds || 'Balanced',
        investmentTimeline: userProfile.investmentHorizon || 'Medium-term',
        complexityLevel: netWorth > 1000000 ? 'High' : netWorth > 250000 ? 'Medium' : 'Low'
      }
    };
  }

  private getFallbackBlueprint(userProfile: Partial<UserProfile>): OptimizationBlueprint {
    const netWorth = userProfile.netWorth || 0;
    const annualIncome = userProfile.annualIncome || 0;
    const age = userProfile.age || 35;
    
    return {
      buyBorrowDie: {
        suitability: Math.min(95, Math.max(30, 
          (netWorth > 500000 ? 25 : 0) + 
          (annualIncome > 150000 ? 25 : 0) + 
          (age < 55 ? 20 : 10) +
          20
        )),
        recommendations: [
          'Consider real estate investment for depreciation benefits',
          'Implement securities-based lending for liquidity',
          'Utilize tax-loss harvesting for investment portfolio',
          'Structure debt for tax deductibility'
        ],
        loanCapacity: Math.round(netWorth * 0.4),
        assetPurchaseTiming: ['Q1 2025', 'Q3 2025'],
        inheritanceEfficiency: 75,
        buyPhaseAnalysis: {
          optimalAssets: ['Rental real estate', 'Dividend stocks', 'Municipal bonds'],
          timingStrategy: 'Dollar-cost averaging with tax-loss harvesting',
          taxBenefits: ['Depreciation deductions', '1031 exchanges', 'Opportunity zone investments']
        },
        borrowingStrategy: {
          loanToValueBands: ['50-60% for real estate', '25-35% for securities', '40-50% for business assets'],
          serviceabilityMetrics: ['Debt-to-income ratio < 43%', 'Credit score > 740', 'Liquid reserves 6-12 months'],
          riskConsiderations: ['Interest rate risk', 'Asset value volatility', 'Cash flow sustainability']
        },
        wealthTransfer: {
          steppedUpBasisOpportunities: ['Hold appreciated securities until death', 'Real estate with depreciation recapture'],
          interGenerationalStrategies: ['Grantor retained annuity trusts', 'Family limited partnerships'],
          estatePlanningTools: ['Revocable living trust', 'Irrevocable life insurance trust']
        }
      },
      ppliAnalysis: {
        eligibility: netWorth > 1000000 && annualIncome > 200000,
        score: netWorth > 1000000 && annualIncome > 200000 ? 85 : 0,
        reasons: netWorth > 1000000 && annualIncome > 200000 ? [
          'High net worth suitable for PPLI',
          'Income level supports premium payments',
          'Complex asset portfolio benefits from wrapper',
          'Estate planning needs align with PPLI benefits'
        ] : [
          'Net worth below PPLI threshold',
          'Income insufficient for optimal premium financing'
        ],
        alternatives: netWorth > 1000000 && annualIncome > 200000 ? [
          'Traditional life insurance',
          'Variable universal life',
          'Private placement variable annuity'
        ] : [
          'Term life insurance',
          'Whole life insurance',
          'Indexed universal life'
        ],
        benefits: [
          'Tax-deferred growth',
          'Asset protection from creditors',
          'Estate planning efficiency',
          'Investment flexibility'
        ],
        assetProtectionCheck: {
          shieldableAssets: ['Investment securities', 'Real estate', 'Business interests'],
          protectionLevel: netWorth > 2000000 ? 'High' : 'Medium',
          legalStructures: ['Irrevocable life insurance trust', 'Family limited partnership']
        },
        insuranceEligibility: {
          incomeCriteria: annualIncome > 200000,
          netWorthCriteria: netWorth > 1000000,
          ageCriteria: age >= 18 && age <= 75,
          healthConsiderations: ['Standard risk classification', 'Medical examination required']
        },
        ppliDesignSuggestion: {
          structureType: 'Private placement variable life insurance',
          premiumFinancing: 'Bank financing available for qualified applicants',
          investmentOptions: ['Hedge funds', 'Private equity', 'Real estate funds'],
          complianceRequirements: ['Accredited investor status', 'Suitability documentation']
        }
      },
      globalStructuring: {
        currentExposure: [
          `${userProfile.countryOfResidence || 'US'} tax on worldwide income`,
          'State/provincial tax obligations',
          'Social security/Medicare taxes'
        ],
        optimizationOpportunities: netWorth > 2000000 ? [
          'Consider territorial tax jurisdiction',
          'Multi-entity holding structure',
          'Cross-border tax treaty benefits'
        ] : [
          'State tax optimization',
          'Retirement account maximization',
          'Tax-efficient investing'
        ],
        jurisdictionRecommendations: netWorth > 5000000 ? [
          'Portugal (NHR program)',
          'UAE (territorial taxation)',
          'Singapore (favorable treaties)'
        ] : [
          'Domestic optimization focus',
          'State tax planning',
          'Federal tax minimization'
        ],
        treatyBenefits: [
          'Foreign tax credits',
          'Reduced withholding rates',
          'Exchange of information protections'
        ],
        riskFlags: [
          'PFIC rules for international funds',
          'FBAR reporting requirements',
          'Controlled foreign corporation rules'
        ],
        residencyModel: {
          currentResidency: userProfile.countryOfResidence || 'United States',
          alternativeOptions: netWorth > 3000000 ? [
            'Portugal non-habitual resident',
            'Italy flat tax regime',
            'Greece non-dom program'
          ] : [
            'State tax planning',
            'Federal optimization'
          ],
          citizenshipPaths: [
            'Investment citizenship programs',
            'Naturalization pathways',
            'Economic citizenship options'
          ],
          taxImpactSimulations: [
            'Territorial vs worldwide taxation',
            'Exit tax implications',
            'Wealth transfer considerations'
          ]
        },
        optimalJurisdictionMap: {
          recommendedPath: netWorth > 5000000 ? 'US → Portugal → UAE' : 'Domestic optimization',
          timeline: netWorth > 5000000 ? '3-5 year implementation' : 'Annual review cycle',
          costAnalysis: [
            'Legal and professional fees',
            'Compliance and reporting costs',
            'Potential exit taxes'
          ],
          complianceRequirements: [
            'Residency documentation',
            'Tax treaty applications',
            'Ongoing reporting obligations'
          ]
        },
        crossBorderOptimizer: {
          treatyNetworks: ['US-Portugal', 'US-UAE', 'Portugal-UAE'],
          withholdingOptimization: ['Dividend withholding', 'Interest withholding', 'Royalty withholding'],
          transferPricingBenefits: ['Arm\'s length pricing', 'Advance pricing agreements'],
          complianceSafeguards: ['Transfer pricing documentation', 'Country-by-country reporting']
        }
      },
      finalRecommendations: {
        priorityActions: [
          'Maximize retirement contributions',
          'Implement tax-loss harvesting',
          'Review withholding allowances',
          'Consider entity structuring'
        ],
        estimatedSavings: Math.round(Math.min(100000, Math.max(5000, (annualIncome * 0.05) + (netWorth * 0.01)))),
        riskLevel: netWorth > 2000000 ? 'Medium' : 'Low to Medium',
        implementationTimeline: ['Immediate (30 days)', 'Short-term (3 months)', 'Annual review'],
        liquidityStrategies: [
          'Maintain 6-month emergency fund',
          'Utilize securities-based lending',
          'Structure real estate equity access'
        ],
        complianceSafetyLevels: [
          'Conservative tax positions',
          'Well-documented strategies',
          'Professional review recommended'
        ],
        alternativeOptions: [
          'Focus on federal tax optimization only',
          'State-specific tax planning',
          'Industry-specific deductions'
        ]
      }
    };
  }

  private getTaxSlabs(country: string): Array<{income: number; rate: number}> {
    if (country === 'India') {
      return [
        { income: 0, rate: 0 },
        { income: 250000, rate: 5 },
        { income: 500000, rate: 20 },
        { income: 1000000, rate: 30 }
      ];
    }
    // Default US tax brackets
    return [
      { income: 0, rate: 10 },
      { income: 11000, rate: 12 },
      { income: 44725, rate: 22 },
      { income: 95375, rate: 24 },
      { income: 182100, rate: 32 },
      { income: 231250, rate: 35 },
      { income: 578125, rate: 37 }
    ];
  }

  private getTaxBracket(income: number): string {
    if (income > 578125) return '37%';
    if (income > 231250) return '35%';
    if (income > 182100) return '32%';
    if (income > 95375) return '24%';
    if (income > 44725) return '22%';
    if (income > 11000) return '12%';
    return '10%';
  }

  private getEffectiveRate(income: number): number {
    // Simplified effective rate calculation
    if (income > 500000) return 32;
    if (income > 200000) return 28;
    if (income > 100000) return 24;
    if (income > 50000) return 20;
    return 15;
  }

  private calculateLiquidityScore(userProfile: Partial<UserProfile>): number {
    const liquidAssets = (userProfile.savings || 0) + (userProfile.investments || 0) * 0.8;
    const totalAssets = (userProfile.netWorth || 0) + 1;
    return Math.round((liquidAssets / totalAssets) * 100);
  }

  private calculateDiversificationScore(userProfile: Partial<UserProfile>): number {
    const assets = [
      userProfile.investments || 0,
      userProfile.realEstate || 0,
      userProfile.crypto || 0,
      userProfile.savings || 0
    ];
    const total = assets.reduce((sum, asset) => sum + asset, 0);
    if (total === 0) return 50;
    
    const concentrations = assets.map(asset => (asset / total) * 100);
    const maxConcentration = Math.max(...concentrations);
    return Math.round(Math.max(20, 100 - maxConcentration));
  }

  private calculateDebtHealth(userProfile: Partial<UserProfile>): number {
    const netWorth = userProfile.netWorth || 0;
    const debt = userProfile.existingLoans || 0;
    if (netWorth === 0) return 50;
    
    const debtRatio = debt / netWorth;
    if (debtRatio < 0.3) return 90;
    if (debtRatio < 0.5) return 70;
    if (debtRatio < 0.7) return 50;
    return 30;
  }

  private calculateTaxEfficiency(userProfile: Partial<UserProfile>): number {
    const annualIncome = userProfile.annualIncome || 0;
    const deductions = userProfile.taxDeductions || 0;
    
    if (annualIncome === 0) return 50;
    
    const deductionRatio = deductions / annualIncome;
    if (deductionRatio > 0.25) return 85;
    if (deductionRatio > 0.15) return 70;
    if (deductionRatio > 0.1) return 55;
    return 40;
  }

  async generateTaxAdvice(query: string, userProfile: Partial<UserProfile>): Promise<string> {
    const prompt = `
Based on this user profile:
${JSON.stringify(userProfile, null, 2)}

Answer this tax-related question:
${query}

Provide specific, actionable advice with relevant tax code references and dollar amounts where applicable.
`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating tax advice:', error);
      return 'I apologize, but I\'m unable to provide specific tax advice at this moment. Please consult with a qualified tax professional for personalized advice.';
    }
  }
}

export const geminiTaxService = new GeminiTaxService();
export { GeminiTaxService };