/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Leaf,
  Flame,
  Zap,
  TrendingDown,
  BookOpen,
  Users,
  Compass,
  Trash2,
  Plus,
  Award,
  Info,
  X,
  Bus,
  Car,
  Calendar,
  ChevronRight,
  TrendingUp,
  Coins,
  CheckCircle,
  HelpCircle,
  Activity,
  Trees,
  Volume2,
  VolumeX,
  Sparkles,
  Search,
  MessageSquare
} from 'lucide-react';

import {
  CARBON_MULTIPLIERS,
  LogEntry,
  QUIZ_MODULES,
  INSIGHTS,
  INITIAL_LEADERBOARD,
  POPULAR_TRANSIT_ROUTES,
  CarbonCoefficient,
  TransitRouteSimulation,
  QuizModule,
  InsightCard
} from './data';

export default function App() {
  // Navigation Tabs state
  const [activeTab, setActiveTab] = useState<'dashboard' | 'commute' | 'education' | 'community'>('dashboard');

  // Interactive configurations
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [showNotification, setShowNotification] = useState<{message: string, type: 'success' | 'info'} | null>(null);

  // Core metrics & Logs state persistence
  const [logs, setLogs] = useState<LogEntry[]>(() => {
    const saved = localStorage.getItem('carbonflow_logs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    // Return sample starter log records
    return [
      { id: '1', date: '2026-06-15', category: 'consumption', name: 'Red Meat (Beef/Lamb) Meal', sourceId: 'beef-meal', quantity: 2, emissions: 12.0 },
      { id: '2', date: '2026-06-17', category: 'energy', name: 'Electricity (Grid Mains)', sourceId: 'electricity', quantity: 18, emissions: 6.84 },
      { id: '3', date: '2026-06-18', category: 'transport', name: 'Petrol Passenger Vehicle', sourceId: 'petrol-car', quantity: 45, emissions: 7.65 },
      { id: '4', date: '2026-06-19', category: 'consumption', name: 'Vegan/Plant-based Meal', sourceId: 'vegan-meal', quantity: 3, emissions: 1.2 },
      { id: '5', date: '2026-06-20', category: 'transport', name: 'Metro / Underground Train', sourceId: 'metro-rail', quantity: 22, emissions: 0.66, saved: 3.08 }
    ];
  });

  // Target Budget Configuration
  const [co2Budget, setCo2Budget] = useState<number>(() => {
    const saved = localStorage.getItem('carbonflow_budget');
    return saved ? parseFloat(saved) : 400; // default 400kg monthly limit
  });

  // Commute Savings Stat (calculated dynamically and saved to keep total cumulative)
  const [commuteSavings, setCommuteSavings] = useState<number>(() => {
    const saved = localStorage.getItem('carbonflow_savings');
    return saved ? parseFloat(saved) : 84.2;
  });

  // User Stats (streak, points, planted trees)
  const [streakDays, setStreakDays] = useState<number>(() => {
    const saved = localStorage.getItem('carbonflow_streak');
    return saved ? parseInt(saved, 10) : 14;
  });
  const [points, setPoints] = useState<number>(() => {
    const saved = localStorage.getItem('carbonflow_points');
    return saved ? parseInt(saved, 10) : 390;
  });
  const [plantedTrees, setPlantedTrees] = useState<number>(() => {
    const saved = localStorage.getItem('carbonflow_trees');
    return saved ? parseInt(saved, 10) : 4;
  });

  // Quiz unlocked badges state
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(() => {
    const saved = localStorage.getItem('carbonflow_badges');
    return saved ? JSON.parse(saved) : ['transit-pro'];
  });

  // Community Pledges Feed state
  const [communityPledges, setCommunityPledges] = useState<Array<{id: string, name: string, content: string, likes: number, time: string}>>([
    { id: 'p1', name: 'Dina Shore', content: 'Swapped all kitchen lights for standard low-wattage LEDs today! 💡', likes: 7, time: '2h ago' },
    { id: 'p2', name: 'Sarah Jenkins', content: 'Biked 10km to Greenwich and back. Pure muscle power! 🚴‍♀️', likes: 14, time: '5h ago' },
    { id: 'p3', name: 'Juliet Vance', content: 'Making vegan chili today! Over 5kg of CO2 avoided vs beef cooking 🌶️🥗', likes: 21, time: '1d ago' },
  ]);
  const [newPledgeText, setNewPledgeText] = useState<string>('');

  // Forms state
  const [isLogDrawerOpen, setIsLogDrawerOpen] = useState<boolean>(false);
  const [logCategory, setLogCategory] = useState<'energy' | 'transport' | 'consumption'>('consumption');
  const [logSourceId, setLogSourceId] = useState<string>('beef-meal');
  const [logQuantity, setLogQuantity] = useState<number>(1);
  const [logDate, setLogDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  // Advanced Route Simulator state
  const [selectedRouteId, setSelectedRouteId] = useState<string>('london-route-1');
  const [customDistance, setCustomDistance] = useState<string>('10');
  const [isCustomDistance, setIsCustomDistance] = useState<boolean>(false);
  const [selectedSimTransit, setSelectedSimTransit] = useState<string>('metro-rail');

  // Education state
  const [activeEduModuleId, setActiveEduModuleId] = useState<string>('eco-diet');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<string | null>(null); // moduleId

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('carbonflow_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('carbonflow_budget', co2Budget.toString());
  }, [co2Budget]);

  useEffect(() => {
    localStorage.setItem('carbonflow_savings', commuteSavings.toString());
  }, [commuteSavings]);

  useEffect(() => {
    localStorage.setItem('carbonflow_streak', streakDays.toString());
  }, [streakDays]);

  useEffect(() => {
    localStorage.setItem('carbonflow_points', points.toString());
  }, [points]);

  useEffect(() => {
    localStorage.setItem('carbonflow_trees', plantedTrees.toString());
  }, [plantedTrees]);

  useEffect(() => {
    localStorage.setItem('carbonflow_badges', JSON.stringify(unlockedBadges));
  }, [unlockedBadges]);

  // Audio Feedbacks
  const triggerAudioTick = (frequency: number, type: 'sine' | 'triangle' | 'square' = 'sine', duration: number = 0.15) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (error) {
      // Ignored
    }
  };

  const notifyUser = (message: string, type: 'success' | 'info' = 'success') => {
    setShowNotification({ message, type });
    if (type === 'success') {
      triggerAudioTick(523.25, 'sine', 0.25); // high pitch pleasant C5
    } else {
      triggerAudioTick(349.23, 'sine', 0.15); // pleasant F4
    }
    setTimeout(() => {
      setShowNotification(null);
    }, 4500);
  };

  // Check Category options when logCategory updates
  useEffect(() => {
    const list = CARBON_MULTIPLIERS.filter(m => m.category === logCategory);
    if (list.length > 0 && !list.map(l => l.id).includes(logSourceId)) {
      setLogSourceId(list[0].id);
    }
  }, [logCategory]);

  // Calculate current month's total emissions
  const totalEmissionsThisMonth = Number(
    logs.reduce((acc, entry) => acc + entry.emissions, 0).toFixed(1)
  );

  // Handle Actionable Insight Completion
  const claimInsightChallenge = (insight: InsightCard) => {
    // Add real logs mimicking this reduction
    const dateStr = new Date().toISOString().split('T')[0];
    const newLog: LogEntry = {
      id: `insight-log-${Date.now()}`,
      date: dateStr,
      category: insight.category,
      name: `Impact Choice: ${insight.title}`,
      sourceId: `co2-saving-${insight.id}`,
      quantity: 1,
      emissions: 0, // This is an offset challenge, doesn't add emissions
      saved: insight.savingsKg
    };

    setLogs([newLog, ...logs]);
    setCommuteSavings(prev => Number((prev + insight.savingsKg).toFixed(1)));
    setPoints(prev => prev + insight.rewardPoints);
    notifyUser(`Completed challenge "${insight.title}"! Avoided ${insight.savingsKg}kg CO₂e & earned +${insight.rewardPoints} points!`, 'success');
  };

  // Add standard Log Entry
  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (logQuantity <= 0) return;

    const source = CARBON_MULTIPLIERS.find(m => m.id === logSourceId);
    if (!source) return;

    const computedCO2 = Number((source.value * logQuantity).toFixed(2));
    
    // Simulate commuter savings if transit or active travel is selected
    let simulatedSavings = 0;
    if (logCategory === 'transport') {
      // Car baseline is ~0.17 kg per km. If they took bus/train/bike, they avoided emissions!
      const baselineEmissions = 0.17 * logQuantity;
      if (computedCO2 < baselineEmissions) {
        simulatedSavings = Number((baselineEmissions - computedCO2).toFixed(1));
        setCommuteSavings(prev => Number((prev + simulatedSavings).toFixed(1)));
      }
    }

    const newLog: LogEntry = {
      id: `user-log-${Date.now()}`,
      date: logDate,
      category: logCategory,
      name: source.name,
      sourceId: logSourceId,
      quantity: logQuantity,
      emissions: computedCO2,
      ...(simulatedSavings > 0 ? { saved: simulatedSavings } : {})
    };

    setLogs([newLog, ...logs]);
    setPoints(prev => prev + 15); // reward for regular logging
    setIsLogDrawerOpen(false);
    
    notifyUser(`Successfully logged: ${source.name} (${logQuantity} ${source.unit}). Emitted ${computedCO2}kg CO₂e. Captured +15 Eco Points!`, 'success');
  };

  // Handle Delete Log
  const handleDeleteLog = (id: string, emissions: number, saved?: number) => {
    const list = logs.filter(log => log.id !== id);
    setLogs(list);
    if (saved && saved > 0) {
      setCommuteSavings(prev => Math.max(0, Number((prev - saved).toFixed(1))));
    }
    triggerAudioTick(293.66, 'triangle', 0.1); // D4 warning
    notifyUser('Carbon record removed. Stats updated successfully.', 'info');
  };

  // Execute Simulated Commute Shift
  const handleTransitSimulationLog = (route: TransitRouteSimulation, modeId: string) => {
    const source = CARBON_MULTIPLIERS.find(m => m.id === modeId);
    if (!source) return;

    const travelEmissions = Number((source.value * route.distanceKm).toFixed(2));
    // Baseline is standard Petrol Car
    const baselineEmissions = Number((0.17 * route.distanceKm).toFixed(2));
    const savedCO2 = Math.max(0, Number((baselineEmissions - travelEmissions).toFixed(2)));

    const newLog: LogEntry = {
      id: `sim-log-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      category: 'transport',
      name: `Commuted via ${source.name} [${route.from} ➔ ${route.to}]`,
      sourceId: modeId,
      quantity: route.distanceKm,
      emissions: travelEmissions,
      saved: savedCO2
    };

    setLogs([newLog, ...logs]);
    setCommuteSavings(prev => Number((prev + savedCO2).toFixed(1)));
    setPoints(prev => prev + 25); // Higher reward for simulated green routing

    notifyUser(`Logged commute for route "${route.name}"! Avoided ${savedCO2}kg of carbon. +25 Eco points!`, 'success');
  };

  // Check Quiz answers
  const handleAnswerSelect = (questionId: string, optionIndex: number) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleQuizSubmit = (module: QuizModule) => {
    // Audit all answers correct and match module.questions
    let allCorrect = true;
    module.questions.forEach((q) => {
      if (quizAnswers[q.id] !== q.correctIndex) {
        allCorrect = false;
      }
    });

    setQuizSubmitted(module.id);

    if (allCorrect) {
      // Award points & badge if not already unlocked
      let badgeAdded = false;
      if (!unlockedBadges.includes(module.badgeId)) {
        setUnlockedBadges(prev => [...prev, module.badgeId]);
        badgeAdded = true;
      }
      
      const newPoints = badgeAdded ? 150 : 50; // extra 100 for newly earned badge
      setPoints(prev => prev + newPoints);
      
      triggerAudioTick(783.99, 'sine', 0.35); // G5 victory note
      notifyUser(`Congratulations! You passed the quiz for "${module.title}"! ${badgeAdded ? `Unlocked active [${module.badgeName}] badge!` : ''} Earned +${newPoints} points.`, 'success');
    } else {
      triggerAudioTick(233.08, 'square', 0.3); // A#3 fail tone
      notifyUser('Some questions were incorrect. Please review the insights above and try again!', 'info');
    }
  };

  const handleRestartQuiz = (moduleId: string) => {
    // Reset answers for specific quiz questions
    const module = QUIZ_MODULES.find(m => m.id === moduleId);
    if (!module) return;
    
    const nextAnswers = { ...quizAnswers };
    module.questions.forEach(q => {
      delete nextAnswers[q.id];
    });
    setQuizAnswers(nextAnswers);
    if (quizSubmitted === moduleId) {
      setQuizSubmitted(null);
    }
    triggerAudioTick(440, 'sine', 0.1);
  };

  const handlePostPledge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPledgeText.trim()) return;

    const newPledge = {
      id: `pledge-${Date.now()}`,
      name: 'You',
      content: newPledgeText,
      likes: 0,
      time: 'Just now'
    };

    setCommunityPledges([newPledge, ...communityPledges]);
    setNewPledgeText('');
    setPoints(prev => prev + 10); // Reward for pledging

    notifyUser('Eco-pledge shared in the community feed! +10 Points rewarded.', 'success');
  };

  // Like community feed
  const handleLikePledge = (id: string) => {
    setCommunityPledges(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
    triggerAudioTick(587.33, 'sine', 0.1); // D5 chime
  };

  // Fast check-in action
  const handleDailyCheckIn = () => {
    setStreakDays(prev => prev + 1);
    setPoints(prev => prev + 20);
    notifyUser('Daily check-in completed! Streak prolonged. Keep up the high efficiency lifestyle! 🔥 +20 points.', 'success');
  };

  // Convert points to Plant trees simulation
  const handlePlantVirtualTree = () => {
    if (points < 100) {
      notifyUser('You need at least 100 Eco Points to plant a virtual tree. Complete daily quizzes and log travel to grow points!', 'info');
      return;
    }
    setPoints(prev => prev - 100);
    setPlantedTrees(prev => prev + 1);
    notifyUser('Awesome! Standardized coordinates have registered 1 virtual tree in the local reforestation biome! 🌲', 'success');
  };

  // Active route calculation for simulation summary
  const currRoute = POPULAR_TRANSIT_ROUTES.find(r => r.id === selectedRouteId) || POPULAR_TRANSIT_ROUTES[0];
  const activeDistance = isCustomDistance ? Number(customDistance) || 5 : currRoute.distanceKm;

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#F5F7F2] font-sans text-[#2D3628]">
      
      {/* Dynamic Toast / Popup Notifications */}
      {showNotification && (
        <div id="notification-toast" className={`fixed top-4 right-4 z-50 flex items-center gap-3 p-4 rounded-xl shadow-lg border text-sm max-w-md animate-bounce transform transition-all duration-300 ${
          showNotification.type === 'success' 
            ? 'bg-[#E1E8DC] text-[#2D3628] border-[#5B824B]' 
            : 'bg-[#FDFCFB] text-[#D97706] border-[#D97706]/30'
        }`}>
          <div className="text-xl">{showNotification.type === 'success' ? '🌱' : '💡'}</div>
          <div>{showNotification.message}</div>
          <button onClick={() => setShowNotification(null)} className="ml-2 hover:opacity-60 text-stone-500">
            <X size={15} />
          </button>
        </div>
      )}

      {/* Header element tailored strictly to Natural Tones styling specs */}
      <header id="app-header" className="h-auto md:h-16 flex flex-col md:flex-row items-center justify-between px-6 py-3 md:py-0 bg-white border-b border-[#DDE3D9] shrink-0 gap-4 md:gap-0 shadow-sm z-30">
        
        {/* Title and Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-[#5B824B] rounded-lg flex items-center justify-center text-white shadow-sm">
            <Leaf size={20} className="stroke-2 fill-emerald-100/10" />
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight text-[#3A4D39]">CarbonFlow</span>
            <span className="text-[9px] block bg-[#E1E8DC] text-[#3A4D39] px-1.5 py-0.2 rounded font-mono font-bold tracking-widest mt-[-2px]">ACTIVE TRACKER</span>
          </div>
        </div>

        {/* Global Navigation with matching hover and border metrics */}
        <nav className="flex items-center gap-1 md:gap-6 text-sm font-medium text-[#5C6B58]">
          <button
            id="tab-btn-dashboard"
            onClick={() => { setActiveTab('dashboard'); triggerAudioTick(330, 'sine', 0.1); }}
            className={`px-3 py-2 md:py-5 border-b-2 font-semibold transition-all ${
              activeTab === 'dashboard' 
                ? 'text-[#5B824B] border-[#5B824B]' 
                : 'border-transparent hover:text-[#3A4D39]'
            }`}
          >
            Dashboard
          </button>
          
          <button
            id="tab-btn-commute"
            onClick={() => { setActiveTab('commute'); triggerAudioTick(349, 'sine', 0.1); }}
            className={`px-3 py-2 md:py-5 border-b-2 font-semibold transition-all ${
              activeTab === 'commute' 
                ? 'text-[#5B824B] border-[#5B824B]' 
                : 'border-transparent hover:text-[#3A4D39]'
            }`}
          >
            Commute Simulator
          </button>
          
          <button
            id="tab-btn-education"
            onClick={() => { setActiveTab('education'); triggerAudioTick(392, 'sine', 0.1); }}
            className={`px-3 py-2 md:py-5 border-b-2 font-semibold transition-all ${
              activeTab === 'education' 
                ? 'text-[#5B824B] border-[#5B824B]' 
                : 'border-transparent hover:text-[#3A4D39]'
            }`}
          >
            Education & Quiz
          </button>
          
          <button
            id="tab-btn-community"
            onClick={() => { setActiveTab('community'); triggerAudioTick(440, 'sine', 0.1); }}
            className={`px-3 py-2 md:py-5 border-b-2 font-semibold transition-all ${
              activeTab === 'community' 
                ? 'text-[#5B824B] border-[#5B824B]' 
                : 'border-transparent hover:text-[#3A4D39]'
            }`}
          >
            Community
          </button>
        </nav>

        {/* Interactive Stats Panel & Sound Toggle */}
        <div className="flex items-center gap-4">
          <button 
            id="sound-toggle-btn"
            onClick={() => { setSoundEnabled(!soundEnabled); triggerAudioTick(440, 'sine', 0.1); }}
            className="p-1 px-2 rounded-lg bg-[#F5F7F2] border border-[#DDE3D9] hover:bg-white text-xs font-serif italic text-[#3A4D39] flex items-center gap-1.5 transition-colors"
            title={soundEnabled ? "Mute interface feedback noises" : "Unmute interface feedback noises"}
          >
            {soundEnabled ? <Volume2 size={13} className="text-[#5B824B]" /> : <VolumeX size={13} className="text-stone-400" />}
            <span className="hidden sm:inline">{soundEnabled ? 'FX On' : 'Silent'}</span>
          </button>

          <button
            id="streak-action-btn"
            onClick={handleDailyCheckIn}
            className="text-right cursor-pointer group bg-[#FDFCFB] hover:bg-[#FFEFCF] border border-[#DDE3D9] p-1.5 md:p-1 px-3 rounded-xl transition-all shadow-sm"
            title="Fast daily check-in to increase your count!"
          >
            <p className="text-[10px] text-[#828D7C] uppercase font-bold tracking-wider group-hover:text-[#D97706] transition-colors">Daily Streak</p>
            <p className="text-sm font-bold text-[#D97706] flex items-center justify-end gap-1">
              🔥 {streakDays} Days <span className="text-xs group-hover:scale-125 transition-transform">⚡</span>
            </p>
          </button>
          
          <div className="hidden sm:flex flex-col items-end">
            <span id="player-badge-name" className="text-xs font-bold text-[#3A4D39] bg-[#E1E8DC] px-2 py-0.5 rounded-full inline-block">
              🏡 Forest Guardian
            </span>
            <span className="text-[10px] text-[#828D7C]">{points} Eco-Points</span>
          </div>

          <div className="w-10 h-10 rounded-full bg-[#E1E8DC] border-2 border-[#5B824B] flex items-center justify-center overflow-hidden shrink-0 shadow-sm">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User Avatar" />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto w-full">
        
        {/* LEFT COLUMN/SQUARE (Dynamic Content matching activeTab) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Dashboard View */}
          {activeTab === 'dashboard' && (
            <>
              {/* Stat Cards - Exact Matching Styling */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Metric 1: Monthly Emissions */}
                <div id="stat-emissions-card" className="bg-white p-5 rounded-2xl border border-[#DDE3D9] shadow-sm relative group hover:border-[#5B824B] transition-all">
                  <span className="absolute top-4 right-4 bg-[#F5F7F2] p-1 rounded text-emerald-800">
                    <Activity size={16} />
                  </span>
                  <p className="text-xs font-bold text-[#828D7C] uppercase tracking-wider">Current Month CO2e</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <h3 id="monthly-emissions-value" className="text-3xl font-extrabold text-[#2D3628]">{totalEmissionsThisMonth}</h3>
                    <span className="text-[#5C6B58] text-sm font-medium">kg</span>
                  </div>
                  <p className="text-xs text-[#5B824B] mt-2 font-medium flex items-center gap-1">
                    <TrendingDown size={14} /> 
                    {totalEmissionsThisMonth > co2Budget ? (
                      <span className="text-amber-700 font-bold">Over budget by {(totalEmissionsThisMonth - co2Budget).toFixed(1)}kg</span>
                    ) : (
                      <span>{(100 - (totalEmissionsThisMonth / co2Budget) * 100).toFixed(0)}% below budget ceiling</span>
                    )}
                  </p>
                </div>

                {/* Metric 2: Transit Offset Savings */}
                <div id="stat-savings-card" className="bg-white p-5 rounded-2xl border border-[#DDE3D9] shadow-sm relative group hover:border-[#5B824B] transition-all">
                  <span className="absolute top-4 right-4 bg-[#E1E8DC] p-1 rounded text-amber-700">
                    <Award size={16} />
                  </span>
                  <p className="text-xs font-bold text-[#828D7C] uppercase tracking-wider">Commute Savings</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <h3 id="commute-savings-value" className="text-3xl font-extrabold text-[#2D3628]">{commuteSavings}</h3>
                    <span className="text-[#5C6B58] text-sm font-medium">kg</span>
                  </div>
                  <p className="text-xs text-[#5B824B] mt-2 font-medium font-serif italic">
                    Equivalent to {Math.max(1, Math.round(commuteSavings / 20))} native trees planted
                  </p>
                </div>

                {/* Metric 3: Target Goal */}
                <div id="stat-budget-card" className="bg-white p-5 rounded-2xl border border-[#DDE3D9] shadow-sm bg-gradient-to-br from-[#FDFCFB] to-[#F5F7F2] flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center">
                      <p className="text-xs font-bold text-[#828D7C] uppercase tracking-wider">CO₂ Budget Goal</p>
                      <span className="text-xs font-semibold px-2 py-0.5 bg-neutral-100 rounded-md">Limit: {co2Budget}kg</span>
                    </div>
                    {/* Linear Progress Bar */}
                    <div className="mt-4 h-2.5 w-full bg-[#E1E8DC] rounded-full overflow-hidden">
                      <div 
                        id="budget-progress-bar"
                        className={`h-full transition-all duration-500 ${
                          (totalEmissionsThisMonth / co2Budget) > 1 
                            ? 'bg-rose-500' 
                            : (totalEmissionsThisMonth / co2Budget) > 0.85 
                              ? 'bg-amber-500' 
                              : 'bg-[#5B824B]'
                        }`} 
                        style={{ width: `${Math.min(100, (totalEmissionsThisMonth / co2Budget) * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  {/* Slider to interactively adjust target limit */}
                  <div className="mt-3">
                    <div className="flex justify-between items-center mt-1">
                      <label htmlFor="budget-slider" className="text-[10px] font-bold text-[#828D7C] uppercase">Adjust Budget</label>
                      <span className="text-[10px] font-mono font-bold text-[#3A4D39]">{co2Budget} kg</span>
                    </div>
                    <input 
                      id="budget-slider"
                      type="range" 
                      min="150" 
                      max="800" 
                      value={co2Budget} 
                      onChange={(e) => setCo2Budget(Number(e.target.value))}
                      className="w-full accent-[#5B824B] h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

              </div>

              {/* Weekly Graph Area - Interactive SVG */}
              <div className="bg-white p-6 rounded-3xl border border-[#DDE3D9] shadow-sm flex flex-col flex-1">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6">
                  <div>
                    <h2 className="font-serif text-xl text-[#3A4D39] italic">Weekly Segment Impact</h2>
                    <p className="text-xs text-stone-500">Daily logged greenhouse gas metrics (Food, Transport, Utilities)</p>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F5F7F2] p-1 rounded-lg border border-[#DDE3D9]">
                    <span className="px-3 py-1 bg-white rounded-md shadow-xs text-xs font-bold text-[#5C6B58]">
                      Dynamic Multipliers
                    </span>
                    <button 
                      onClick={() => {
                        // Generate sample logs with slight random variations for variety
                        const nextLogs = logs.map(l => ({
                          ...l,
                          emissions: Number((l.emissions * (0.8 + Math.random() * 0.4)).toFixed(1))
                        }));
                        setLogs(nextLogs);
                        notifyUser('Simulated real-time energy meter delta check-in.', 'info');
                      }}
                      className="px-2 py-1 text-[10px] bg-[#E1E8DC] hover:bg-[#5B824B] hover:text-white transition-colors rounded font-mono text-[#3A4D39]"
                    >
                      Sync Meter
                    </button>
                  </div>
                </div>

                {/* Simulated Chart representation containing real calculations and hover tooltip */}
                <div className="flex-1 min-h-[180px] flex items-end justify-between gap-2 md:gap-4 px-2 pt-4">
                  {/* Sum logs by recent weekday ranges Monday -> Sunday */}
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, idx) => {
                    // Split logs evenly across days for visual display
                    const dayLogs = logs.filter(l => {
                      // Custom deterministic day of week assignment based on ID or index
                      const idxOfEntry = logs.indexOf(l);
                      return idxOfEntry % 7 === idx;
                    });
                    
                    const dayTotal = Number(dayLogs.reduce((sum, l) => sum + l.emissions, 0).toFixed(1));
                    
                    // Max emissions parameter to calibrate height (e.g. 25kg max height)
                    const normalizedHeightPercent = Math.min(100, Math.max(12, (dayTotal / 25) * 100));

                    // Category colors mix
                    let hasTransport = dayLogs.some(l => l.category === 'transport');
                    let hasConsumption = dayLogs.some(l => l.category === 'consumption');
                    let columnColor = '#5B824B'; // default organic green
                    if (dayTotal === 0) {
                      columnColor = '#E1E8DC';
                    } else if (hasTransport && hasConsumption) {
                      columnColor = '#8DA674'; // combo
                    } else if (hasTransport) {
                      columnColor = '#D9B08C'; // clay orange / transportation
                    } else {
                      columnColor = '#3A4D39'; // intense forest dark green
                    }

                    return (
                      <div key={day} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end relative">
                        {/* Hover Popover Tooltip */}
                        <div className="absolute bottom-full mb-2 bg-[#2D3628] text-white p-2 rounded-lg text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 w-28 text-center shadow-md">
                          <p className="font-bold border-b border-white/20 pb-0.5 mb-1 text-stone-300">{day}</p>
                          <p className="text-emerald-300">{dayTotal} kg CO₂e</p>
                          <p className="text-[8px] text-stone-300">{dayLogs.length} logged items</p>
                        </div>

                        {/* Interactive Bar */}
                        <div 
                          className="w-full rounded-t-lg transition-all duration-300 group-hover:scale-x-105 group-hover:brightness-95 cursor-pointer shadow-xs min-h-[20px]"
                          style={{ 
                            height: `${normalizedHeightPercent}%`,
                            backgroundColor: columnColor 
                          }}
                        >
                          <div className="w-full h-full flex items-center justify-center">
                            {dayTotal > 0 && (
                              <span className="text-[9px] text-[#F5F7F2] font-mono font-bold block rotate-[-90px] sm:rotate-0">
                                {Math.round(dayTotal)}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-[9px] md:text-[10px] font-bold text-[#828D7C] tracking-wide uppercase shrink-0">
                          {day.substring(0, 3)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Legend Indicator */}
                <div className="mt-4 pt-3 border-t border-[#DDE3D9] flex flex-wrap gap-4 text-[10px] font-mono text-[#5C6B58] justify-center">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#3A4D39]"></span>
                    <span>Direct Consumption (Meals/Goods)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#D9B08C]"></span>
                    <span>Transit & Travel</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#5B824B]"></span>
                    <span>Home & Grid Utilities</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#E1E8DC]"></span>
                    <span>Empty Log / No Action</span>
                  </div>
                </div>
              </div>

              {/* Interactive Quick Logging trigger and Insight Challenges */}
              <div className="bg-[#E1E8DC]/40 border border-[#DDE3D9] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white rounded-xl text-stone-700 shadow-xs border border-[#DDE3D9]">
                    <Plus size={22} className="text-[#5B824B]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#3A4D39]">Have new carbon activity to log?</h4>
                    <p className="text-xs text-[#5C6B58]">Record grid power, dinner meals, or mileage to maintain precise statistics.</p>
                  </div>
                </div>
                <button
                  id="open-log-button"
                  onClick={() => { setIsLogDrawerOpen(true); triggerAudioTick(440, 'sine', 0.15); }}
                  className="w-full sm:w-auto bg-[#5B824B] hover:bg-[#3A4D39] text-white text-xs font-bold py-2.5 px-5 rounded-full transition-colors flex items-center justify-center gap-2 shadow-sm shrink-0"
                >
                  <Plus size={14} /> Add Footprint Log
                </button>
              </div>

              {/* Actionable Insights Sub-grid (Direct Interactive claim button) */}
              <div>
                <h3 className="font-serif text-lg text-[#3A4D39] italic mb-4">Recommended Actions To Lower Footprint</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {INSIGHTS.slice(0, 2).map((item) => (
                    <div 
                      key={item.id} 
                      className="bg-[#E1E8DC]/50 border border-dashed border-[#5B824B]/30 rounded-2xl p-4 flex items-center gap-4 group justify-between hover:bg-[#E1E8DC]/75 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-xs border border-stone-200 shrink-0">
                          {item.emoji}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#3A4D39]">{item.title}</h4>
                          <p className="text-xs text-[#5C6B58] leading-snug">{item.description}</p>
                          <div className="flex gap-2 items-center mt-1">
                            <span className="text-[10px] bg-white px-2 py-0.5 rounded font-bold text-[#5B824B]">
                              -{item.savingsKg} kg CO₂
                            </span>
                            <span className="text-[10px] font-mono text-[#828D7C]">
                              +{item.rewardPoints} Pts
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => claimInsightChallenge(item)}
                        className="bg-white hover:bg-[#5B824B] hover:text-white border border-[#DDE3D9] text-[#3A4D39] text-[10px] font-bold py-1.5 px-3 rounded-full transition-colors shrink-0"
                      >
                        Claim
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Logs History Table */}
              <div className="bg-white p-5 rounded-2xl border border-[#DDE3D9] shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-serif text-lg text-[#3A4D39] italic">Recent Activity Log</h3>
                    <p className="text-[11px] text-[#828D7C]">Double check logged entries to verify emissions math</p>
                  </div>
                  <span className="text-xs bg-[#F5F7F2] border border-[#DDE3D9] px-2.5 py-1 rounded-full text-[#3A4D39] font-semibold">
                    Total: {logs.length} Entries
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-[#2D3628]">
                    <thead>
                      <tr className="border-b border-[#DDE3D9] text-[#828D7C] uppercase tracking-wider text-[10px]">
                        <th className="py-2">Date</th>
                        <th className="py-2">Category</th>
                        <th className="py-2">Activity Details</th>
                        <th className="py-2 text-right">Qty</th>
                        <th className="py-2 text-right">Carbon (kg)</th>
                        <th className="py-2 text-right">Savings</th>
                        <th className="py-2 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {logs.slice(0, 10).map((log) => (
                        <tr key={log.id} className="hover:bg-[#F5F7F2]/60 transition-colors">
                          <td className="py-3 font-mono font-medium text-stone-500 whitespace-nowrap">{log.date}</td>
                          <td className="py-3 whitespace-nowrap">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              log.category === 'consumption' ? 'bg-[#E1E8DC] text-[#3A4D39]' :
                              log.category === 'transport' ? 'bg-amber-100 text-[#D97706]' : 'bg-blue-100 text-blue-800'
                            }`}>
                              {log.category}
                            </span>
                          </td>
                          <td className="py-3 font-medium text-stone-900">{log.name}</td>
                          <td className="py-3 text-right font-mono text-stone-600">{log.quantity}</td>
                          <td className="py-3 text-right font-mono font-bold text-stone-900">
                            {log.emissions > 0 ? `${log.emissions} kg` : '0 kg (offset)'}
                          </td>
                          <td className="py-3 text-right font-mono text-emerald-700 font-semibold">
                            {log.saved ? `↓ ${log.saved}kg` : '-'}
                          </td>
                          <td className="py-3 text-center">
                            <button
                              onClick={() => handleDeleteLog(log.id, log.emissions, log.saved)}
                              className="text-stone-400 hover:text-red-600 transition-colors inline-block"
                              title="Delete log record"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {logs.length === 0 && (
                  <div className="text-center py-8 text-[#828D7C] text-sm">
                    🌲 There are no footprint logs yet. Click 'Add Footprint Log' to get started!
                  </div>
                )}
              </div>
            </>
          )}

          {/* Commute Simulator View */}
          {activeTab === 'commute' && (
            <div className="bg-white p-6 rounded-3xl border border-[#DDE3D9] shadow-sm flex flex-col gap-6">
              
              <div>
                <h2 className="font-serif text-2xl text-[#3A4D39] italic">Eco-Route Commute Analytics</h2>
                <p className="text-sm text-[#5C6B58] mt-1">
                  Compare public transport and active commuting models to evaluate potential emissions offset.
                </p>
              </div>

              {/* Preconfigured Station vs Custom Input Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Popular Stations Choice */}
                <div className="p-4 bg-[#F5F7F2] rounded-2xl border border-[#DDE3D9]">
                  <h4 className="text-xs font-bold uppercase text-[#828D7C] mb-2 tracking-wide">Select Simulated Popular Route</h4>
                  <div className="space-y-2">
                    {POPULAR_TRANSIT_ROUTES.map((route) => (
                      <button
                        key={route.id}
                        onClick={() => {
                          setSelectedRouteId(route.id);
                          setIsCustomDistance(false);
                          triggerAudioTick(350, 'sine', 0.1);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex justify-between items-center ${
                          selectedRouteId === route.id && !isCustomDistance
                            ? 'bg-white border border-[#5B824B] shadow-xs scale-[1.01]'
                            : 'bg-white/50 border border-transparent hover:bg-white'
                        }`}
                      >
                        <div>
                          <span className="font-bold text-[#3A4D39] block">{route.name}</span>
                          <span className="text-[10px] text-stone-500">{route.from} ➔ {route.to}</span>
                        </div>
                        <span className="text-right shrink-0 font-mono font-bold text-[#5B824B]">
                          {route.distanceKm} km
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Mileage Config */}
                <div className="p-4 bg-[#F5F7F2] rounded-2xl border border-[#DDE3D9] flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase text-[#828D7C] mb-3 tracking-wide">Or Input Custom Trip Distance</h4>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="e.g. 15"
                        value={customDistance}
                        onChange={(e) => {
                          setCustomDistance(e.target.value);
                          setIsCustomDistance(true);
                        }}
                        className="bg-white border border-[#DDE3D9] rounded-lg px-3 py-2 text-xs font-bold w-24 text-center focus:outline-none focus:ring-1 focus:ring-[#5B824B]"
                      />
                      <span className="flex items-center text-xs text-[#5C6B58] font-bold font-mono">km distance</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-200">
                    <button
                      onClick={() => { 
                        setIsCustomDistance(true); 
                        notifyUser(`Switched commute simulator to custom ${customDistance}km calculation dashboard.`, "info");
                      }}
                      className={`w-full text-center py-2 text-xs font-bold rounded-xl transition-all ${
                        isCustomDistance 
                          ? 'bg-[#5B824B] text-white' 
                          : 'bg-white text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      {isCustomDistance ? 'Custom Mode Active' : 'Switch to Custom Distance'}
                    </button>
                  </div>
                </div>

              </div>

              {/* Dynamic Carbon Footprint Comparison Grid */}
              <div className="p-4 bg-white rounded-2xl border border-[#DDE3D9] md:p-6 shadow-xs">
                <h3 className="font-serif text-lg text-[#3A4D39] italic mb-3">CO₂e Emissions Intensity for {activeDistance} km</h3>
                <p className="text-xs text-[#828D7C] mb-5">
                  See how public transit choices significantly drop cumulative greenhouse gas metrics vs petrol SUVs.
                </p>

                <div className="space-y-4">
                  {CARBON_MULTIPLIERS.filter(m => m.category === 'transport').map((mode) => {
                    const modeEmissions = Number((mode.value * activeDistance).toFixed(2));
                    // Baseline is petrol-car
                    const petrolBaseline = Number((0.17 * activeDistance).toFixed(2));
                    const isBetter = modeEmissions < petrolBaseline;
                    const savedKg = Math.max(0, Number((petrolBaseline - modeEmissions).toFixed(1)));
                    
                    // Width calc (petrol as 100% max reference)
                    const maxWeightRef = Math.max(1, petrolBaseline);
                    const widthPercent = Math.min(100, (modeEmissions / maxWeightRef) * 100);

                    return (
                      <div key={mode.id} className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-[#3A4D39] flex items-center gap-1.5">
                            {mode.id === 'bicycle-walk' ? '🚲' :
                             mode.id.includes('bus') ? '🚌' :
                             mode.id.includes('car') ? '🚗' : '🚇'}
                            {mode.name}
                          </span>
                          <span className="font-mono text-[11px]">
                            <strong className={modeEmissions === 0 ? 'text-emerald-700' : 'text-stone-900'}>
                              {modeEmissions} kg CO₂e
                            </strong>
                            <span className="text-xs text-stone-400"> ({mode.value} kg/km)</span>
                          </span>
                        </div>
                        
                        <div className="h-6 w-full bg-neutral-100 rounded-lg overflow-hidden flex items-center relative">
                          <div 
                            className={`h-full transition-all duration-500 rounded-r-sm ${
                              mode.id === 'bicycle-walk' ? 'bg-[#5B824B]/20 w-[1%]' :
                              mode.id === 'petrol-car' ? 'bg-red-300' : 
                              mode.id.includes('ev') ? 'bg-[#8DA674]' : 'bg-[#5B824B]'
                            }`}
                            style={{ width: `${widthPercent || 1}%` }}
                          ></div>
                          
                          {/* Saved metrics pills inside/adjacent to progress */}
                          {isBetter && savedKg > 0 && (
                            <span className="absolute left-3 text-[10px] font-bold text-stone-700 pointer-events-none">
                              🌱 You avoid {savedKg} kg gas emissions!
                            </span>
                          )}
                          {mode.id === 'petrol-car' && (
                            <span className="absolute right-3 text-[10px] uppercase tracking-wider font-mono font-bold text-red-950 pointer-events-none">
                              Baseline
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Multi-Method Direct Trip logger */}
              <div className="bg-[#5B824B]/5 p-5 rounded-2xl border border-dashed border-[#5B824B]/30">
                <h4 className="text-sm font-bold text-[#3A4D39] mb-2 flex items-center gap-1.5">
                  <Sparkles size={16} className="text-[#5B824B]" />
                  Verify transport choice & log directly to history
                </h4>
                <p className="text-xs text-[#5C6B58] mb-4">
                  Did you ride one of the transit options above today? Select it and log below to quickly update your statistics and unlock milestones.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <select
                    value={selectedSimTransit}
                    onChange={(e) => setSelectedSimTransit(e.target.value)}
                    className="flex-1 bg-white border border-[#DDE3D9] rounded-xl px-3 py-2 text-xs font-bold text-[#3A4D39] focus:outline-none focus:ring-1 focus:ring-[#5B824B]"
                  >
                    {CARBON_MULTIPLIERS.filter(m => m.category === 'transport').map((mode) => (
                      <option key={mode.id} value={mode.id}>
                        {mode.name} (Avoids standard passenger CO2)
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={() => {
                      handleTransitSimulationLog(currRoute, selectedSimTransit);
                    }}
                    className="bg-[#5B824B] hover:bg-[#3A4D39] text-white text-xs font-bold py-2.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs"
                  >
                    🌱 Log Transit Shift
                  </button>
                </div>
                <div className="mt-3 text-[10px] text-stone-500 font-mono text-center md:text-left">
                  *Savings are calculated comparing this travel selection versus a standard single-occupant Petrol SUV baseline.
                </div>
              </div>

            </div>
          )}

          {/* Education & Quiz View */}
          {activeTab === 'education' && (
            <div className="bg-white p-6 rounded-3xl border border-[#DDE3D9] shadow-sm flex flex-col gap-6">
              
              <div>
                <h2 className="font-serif text-2xl text-[#3A4D39] italic">Sustainable Education & Eco-Audit</h2>
                <p className="text-sm text-[#5C6B58] mt-1">
                  Read dynamic materials vetted against standard IPCC metrics guidelines and take the interactive badge quizzes.
                </p>
              </div>

              {/* Sub-Tabs Selector inside Education */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-stone-100 pb-3">
                {QUIZ_MODULES.map((mod) => {
                  const isCompleted = unlockedBadges.includes(mod.badgeId);
                  return (
                    <button
                      key={mod.id}
                      onClick={() => {
                        setActiveEduModuleId(mod.id);
                        triggerAudioTick(440, 'sine', 0.1);
                      }}
                      className={`text-left p-3 rounded-xl transition-all border flex items-center justify-between ${
                        activeEduModuleId === mod.id
                          ? 'bg-[#E1E8DC] border-[#5B824B] shadow-xs scale-[1.01]'
                          : 'bg-[#FDFCFB] hover:bg-stone-50 border-stone-200'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-lg shrink-0">{mod.emoji}</span>
                        <div>
                          <p className="text-xs font-bold text-[#3A4D39] line-clamp-1">{mod.title}</p>
                          <span className="text-[9px] text-[#828D7C] font-mono">{mod.difficulty}</span>
                        </div>
                      </div>
                      {isCompleted && (
                        <span className="text-xs text-amber-700 bg-white rounded-full p-1 shadow-sm shrink-0" title="Badge unlocked!">
                          🏅
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Render Selected Article Content */}
              {QUIZ_MODULES.map((mod) => {
                if (mod.id !== activeEduModuleId) return null;
                const isBadgeUnlocked = unlockedBadges.includes(mod.badgeId);

                return (
                  <div key={mod.id} className="space-y-6">
                    
                    {/* Article Reading Block */}
                    <article className="space-y-4 bg-[#F5F7F2] p-5 rounded-2xl border border-[#DDE3D9]">
                      <div className="flex justify-between items-center bg-white px-3 py-1.5 rounded-lg border border-[#DDE3D9]">
                        <span className="text-[10px] font-bold text-[#5B824B] uppercase tracking-wider">
                          📚 Climate Academy ({mod.readTime})
                        </span>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                          mod.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-900' :
                          mod.difficulty === 'Eco-Advocate' ? 'bg-amber-100 text-[#D97706]' : 'bg-rose-100 text-rose-900'
                        }`}>
                          {mod.difficulty}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl font-bold text-[#3A4D39] italic">{mod.title}</h3>
                      
                      <div className="space-y-3 text-xs text-[#2D3628] leading-relaxed">
                        {mod.content.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>

                      <div className="pt-2 italic text-[11px] text-[#828D7C] border-t border-stone-200">
                        Vetted against EPA climate statistics & Green Transit carbon indexes (2024 revised).
                      </div>
                    </article>

                    {/* Interactive Quiz Console */}
                    <div className="p-5 bg-[#3A4D39] rounded-2xl text-white relative overflow-hidden">
                      {/* Leaf overlay decoration */}
                      <div className="absolute top-0 right-0 p-8 text-white opacity-5 pointer-events-none">
                        <Leaf size={140} />
                      </div>

                      <div className="relative z-10 space-y-4">
                        <div className="flex items-center justify-between border-b border-emerald-950 pb-2">
                          <h4 className="font-serif text-lg italic text-[#E1E8DC] flex items-center gap-1.5">
                            Quiz: Earn standard [{mod.badgeName}] Badge
                          </h4>
                          <span className="text-xs text-[#8DA674] font-mono font-bold">
                            Reward: +100 to +150 Points
                          </span>
                        </div>

                        {isBadgeUnlocked && (
                          <div className="bg-[#5B824B]/30 border border-[#8DA674]/40 p-3 rounded-xl text-xs text-[#E1E8DC] flex items-center gap-2">
                            <span>🏅</span>
                            <p>You have already unlocked the <strong>{mod.badgeName} Badge</strong>! You can retry as many times as you like to review explanations.</p>
                          </div>
                        )}

                        <div className="space-y-6">
                          {mod.questions.map((q, qIdx) => {
                            const selectedAnswer = quizAnswers[q.id];
                            const isSubmitted = quizSubmitted === mod.id;
                            const isCorrect = selectedAnswer === q.correctIndex;

                            return (
                              <div key={q.id} className="space-y-2 text-xs">
                                <p className="font-bold text-[#F5F7F2]">{qIdx + 1}. {q.question}</p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                  {q.options.map((opt, optIdx) => {
                                    const isThisSelected = selectedAnswer === optIdx;
                                    
                                    let btnStyle = 'bg-stone-800/40 hover:bg-stone-800/80 text-stone-200 border-zinc-700';
                                    if (isThisSelected) {
                                      btnStyle = 'bg-[#8DA674] text-white border-[#8DA674] ring-1 ring-white/30';
                                    }

                                    // Coloring after submit
                                    if (isSubmitted) {
                                      if (optIdx === q.correctIndex) {
                                        btnStyle = 'bg-emerald-600 text-white border-emerald-500 font-bold';
                                      } else if (isThisSelected && !isCorrect) {
                                        btnStyle = 'bg-rose-900 border-rose-900 text-rose-200 cursor-not-allowed';
                                      } else {
                                        btnStyle = 'opacity-40 bg-transparent border-transparent text-stone-400 cursor-not-allowed';
                                      }
                                    }

                                    return (
                                      <button
                                        key={optIdx}
                                        type="button"
                                        disabled={isSubmitted}
                                        onClick={() => {
                                          handleAnswerSelect(q.id, optIdx);
                                          triggerAudioTick(440 + (optIdx * 50), 'sine', 0.1);
                                        }}
                                        className={`w-full text-left p-2.5 rounded-xl border transition-all ${btnStyle}`}
                                      >
                                        <span className="font-bold mr-1">{['A', 'B', 'C', 'D'][optIdx]}.</span> {opt}
                                      </button>
                                    );
                                  })}
                                </div>

                                {isSubmitted && (
                                  <div className="p-2.5 bg-black/20 rounded-md text-[11px] text-[#DDE3D9] flex items-start gap-1.5 mt-1 border-l-2 border-amber-500">
                                    <Info size={14} className="text-amber-500 shrink-0 mt-0.5" />
                                    <p>
                                      <strong className={isCorrect ? 'text-emerald-300' : 'text-stone-300'}>
                                        {isCorrect ? 'Correct!' : 'Incorrect.'}
                                      </strong> {q.explanation}
                                    </p>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Submission and Reset Controls */}
                        <div className="pt-3 flex gap-3 justify-end">
                          {quizSubmitted === mod.id ? (
                            <button
                              onClick={() => handleRestartQuiz(mod.id)}
                              className="bg-stone-800 hover:bg-stone-700 text-stone-100 text-xs font-bold py-2 px-4 rounded-xl transition-colors"
                            >
                              Reset Quiz & Try Again
                            </button>
                          ) : (
                            <button
                              onClick={() => handleQuizSubmit(mod)}
                              disabled={mod.questions.some(q => quizAnswers[q.id] === undefined)}
                              className={`text-xs font-bold py-2 px-5 rounded-xl transition-all ${
                                mod.questions.every(q => quizAnswers[q.id] !== undefined)
                                  ? 'bg-[#8DA674] hover:bg-[#5B824B] text-white cursor-pointer'
                                  : 'bg-stone-700 text-stone-400 cursor-not-allowed'
                              }`}
                            >
                              Submit Audit Answers
                            </button>
                          )}
                        </div>

                      </div>
                    </div>

                  </div>
                );
              })}

            </div>
          )}

          {/* Social Community View */}
          {activeTab === 'community' && (
            <div className="bg-white p-6 rounded-3xl border border-[#DDE3D9] shadow-sm flex flex-col gap-6">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h2 className="font-serif text-2xl text-[#3A4D39] italic">Eco-Pledge Community Hub</h2>
                  <p className="text-sm text-[#5C6B58] mt-1">
                    Exchange actions, post climate pledges, and see other Forest Guardians in real-time.
                  </p>
                </div>
                <div onClick={handlePlantVirtualTree} className="cursor-pointer bg-emerald-50 hover:bg-emerald-100 p-2 text-xs text-[#3A4D39] border border-emerald-100 rounded-xl flex items-center gap-2 font-bold shrink-0 transition-all">
                  <span>🌲 Plant a Tree</span>
                  <span className="bg-[#5B824B] text-white px-2 py-0.5 rounded-full font-serif italic">100 Pts</span>
                </div>
              </div>

              {/* Planted trees progress card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Seed Reforestation card */}
                <div className="bg-gradient-to-br from-[#E1E8DC]/40 to-[#F5F7F2] border border-[#DDE3D9] rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-3xl shadow-xs shrink-0">
                      🌲
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#3A4D39]">Your Virtual Forest</h4>
                      <p className="text-xs text-stone-500">Reforestation project contribution.</p>
                      <span className="text-[10px] text-stone-400 block mt-0.5">Coords: Lat 51.5, Lon -0.12 (UK Biome)</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold font-serif text-[#3A4D39]">{plantedTrees}</p>
                    <p className="text-[10px] font-bold uppercase text-[#828D7C]">Trees Seeding</p>
                  </div>
                </div>

                {/* Redeem point trigger quick info */}
                <div className="bg-[#FDFCFB] border border-[#DDE3D9] rounded-2xl p-4 flex flex-col justify-between">
                  <p className="text-xs text-stone-600 leading-snug">
                    Convert 100 accumulated eco-points to directly seed another simulated native tree in your biome! Active checking awards point incentives.
                  </p>
                  <button
                    onClick={handlePlantVirtualTree}
                    className="w-full text-center bg-[#5B824B] hover:bg-[#3A4D39] text-white font-bold text-xs py-2 rounded-xl transition-all mt-2"
                  >
                    Redeem {points} Points (Costs 100)
                  </button>
                </div>

              </div>

              {/* Pledge Broadcast Input Form */}
              <div className="p-4 bg-[#F5F7F2] rounded-2xl border border-[#DDE3D9]">
                <h4 className="text-xs font-bold uppercase text-[#828D7C] mb-3 tracking-wider">Broadcast Your Eco-Pledge</h4>
                
                <form onSubmit={handlePostPledge} className="space-y-3">
                  <textarea
                    rows={2}
                    value={newPledgeText}
                    onChange={(e) => setNewPledgeText(e.target.value)}
                    placeholder="I pledge to turn off standby plugs tonight... or took public transport!"
                    className="w-full bg-white border border-[#DDE3D9] rounded-xl p-3 text-xs text-[#2D3628] focus:outline-none focus:ring-1 focus:ring-[#5B824B] placeholder-stone-400"
                    maxLength={150}
                  ></textarea>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-stone-400 font-mono">
                      {150 - newPledgeText.length} characters left
                    </span>
                    <button
                      type="submit"
                      disabled={!newPledgeText.trim()}
                      className={`text-xs font-bold py-2 px-5 rounded-full transition-all ${
                        newPledgeText.trim()
                          ? 'bg-[#5B824B] hover:bg-[#3A4D39] text-white cursor-pointer'
                          : 'bg-stone-300 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Broadcast Pledge 🚀
                    </button>
                  </div>
                </form>
              </div>

              {/* Pledge Feed list */}
              <div className="space-y-4">
                <h3 className="font-serif text-lg text-[#3A4D39] italic">Recent Guardian Streams</h3>
                
                <div className="divide-y divide-stone-100">
                  {communityPledges.map((p) => {
                    return (
                      <div key={p.id} className="py-3 flex gap-3 items-start justify-between">
                        <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#E1E8DC] border border-[#5B824B]/30 flex items-center justify-center font-bold text-stone-700 text-xs text-center uppercase">
                            {p.name.substring(0, 2)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-stone-900">{p.name}</span>
                              <span className="text-[9px] text-[#828D7C] font-mono">{p.time}</span>
                            </div>
                            <p className="text-xs text-stone-700 mt-1 leading-relaxed">{p.content}</p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleLikePledge(p.id)}
                          className="flex items-center gap-1.5 px-2 py-1 bg-[#F5F7F2] hover:bg-[#E1E8DC] rounded-lg text-[10px] text-stone-600 transition-colors shrink-0 font-mono"
                        >
                          <span>💚 Like</span>
                          <span className="font-bold text-[#5B824B]">{p.likes}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT COLUMN SIDEBAR (Leaderboard, Badges, Daily Tip) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Active Leaders with responsive points calculation and rankings */}
          <div className="bg-white rounded-3xl border border-[#DDE3D9] shadow-sm p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-lg text-[#3A4D39] italic mb-4">Biweekly Leaderboard</h2>
              <p className="text-xs text-[#828D7C] mb-4">Top contributors offset metric points</p>
              
              <div className="space-y-3.5">
                {INITIAL_LEADERBOARD.map((user) => {
                  const isUserSelf = user.isSelf;
                  // Sync interactive points if this card represents self
                  const scorePoints = isUserSelf ? points : user.points;
                  const carbonSaved = isUserSelf 
                    ? Number((commuteSavings + logs.reduce((sum, l) => sum + (l.saved || 0), 0)).toFixed(1)) 
                    : user.offsetTotalKg;

                  return (
                    <div 
                      key={user.name} 
                      className={`flex items-center gap-3 transition-all ${
                        isUserSelf 
                          ? 'bg-[#F5F7F2] p-2.5 -mx-2.5 rounded-xl border border-[#DDE3D9] scale-[1.01]' 
                          : 'py-1'
                      }`}
                    >
                      <span className="w-5 text-xs font-bold text-[#828D7C] text-center">{user.rank}</span>
                      
                      <div className="w-8 h-8 rounded-full bg-[#E1E8DC] border border-stone-300 flex items-center justify-center shrink-0">
                        <img 
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatarSeed}`} 
                          alt="avatar" 
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className={`text-xs block truncate ${isUserSelf ? 'font-bold text-[#3A4D39]' : 'text-stone-800'}`}>
                          {user.name} {isUserSelf && <span className="text-[9px] bg-[#5B824B] text-white px-1 rounded">YOU</span>}
                        </span>
                        <span className="text-[10px] text-stone-500 font-mono">{carbonSaved}kg offset</span>
                      </div>

                      <span className="text-xs font-bold text-[#5B824B] font-mono whitespace-nowrap">
                        {scorePoints} Pts
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Unlocked Badges (Populate interactive quiz results here) */}
          <div className="bg-white rounded-3xl border border-[#DDE3D9] shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-serif text-lg text-[#3A4D39] italic">Milestone Badges</h2>
              <span className="text-[10px] text-[#5B824B] font-bold bg-[#E1E8DC] px-2 py-0.5 rounded">
                {unlockedBadges.length} / 3 Earned
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              
              {/* Badge 1: Transit Pro */}
              <div className={`p-2 bg-[#FDFCFB] border rounded-xl flex flex-col items-center gap-1 transition-all ${
                unlockedBadges.includes('transit-pro') 
                  ? 'border-amber-500 text-stone-900 opacity-100' 
                  : 'border-stone-200 text-stone-400 opacity-40'
              }`}>
                <div className="w-12 h-12 rounded-full bg-[#FFFBF0] flex items-center justify-center text-xl shadow-xs">
                  🚌
                </div>
                <span className="text-[9px] font-bold text-center block leading-tight">Transit Pro</span>
                <span className="text-[8px] font-mono text-stone-500">{unlockedBadges.includes('transit-pro') ? 'Unlocked' : 'Locked'}</span>
              </div>

              {/* Badge 2: Leaf Eater */}
              <div className={`p-2 bg-[#FDFCFB] border rounded-xl flex flex-col items-center gap-1 transition-all ${
                unlockedBadges.includes('leaf-eater') 
                  ? 'border-emerald-600 text-stone-900 opacity-100' 
                  : 'border-stone-200 text-stone-400 opacity-40'
              }`}>
                <div className="w-12 h-12 rounded-full bg-[#F5F7F2] flex items-center justify-center text-xl shadow-xs">
                  🥗
                </div>
                <span className="text-[9px] font-bold text-center block leading-tight">Leaf Eater</span>
                <span className="text-[8px] font-mono text-stone-500">{unlockedBadges.includes('leaf-eater') ? 'Unlocked' : 'Locked'}</span>
              </div>

              {/* Badge 3: Volt Saver */}
              <div className={`p-2 bg-[#FDFCFB] border rounded-xl flex flex-col items-center gap-1 transition-all ${
                unlockedBadges.includes('volt-saver') 
                  ? 'border-blue-500 text-stone-900 opacity-100' 
                  : 'border-stone-200 text-stone-400 opacity-40 animate-pulse-slow'
              }`}>
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-xl shadow-xs">
                  ⚡
                </div>
                <span className="text-[9px] font-bold text-center block leading-tight">Volt Saver</span>
                <span className="text-[8px] font-mono text-stone-500">{unlockedBadges.includes('volt-saver') ? 'Unlocked' : 'Locked'}</span>
              </div>

            </div>

            <p className="text-[10px] text-stone-500 mt-4 leading-relaxed text-center italic">
              *Complete educational quizzes on the 'Education' tab to earn points and claim locked badges!
            </p>
          </div>

          {/* Daily Learning Digest Card - Exact Matching Design HTML styling */}
          <div className="bg-[#3A4D39] rounded-3xl p-6 text-white relative overflow-hidden flex-1 flex flex-col justify-between">
            <div className="relative z-10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#8DA674] mb-2">Daily Learning</p>
              <h3 className="text-xl font-serif italic mb-3 leading-tight">Why locally sourced food matters.</h3>
              <p className="text-xs text-[#DDE3D9] leading-relaxed mb-4">
                Shipping food accounts for roughly 19% of total global food logistics emissions. Enjoying seasonal, local produce avoids complex logistics links.
              </p>
            </div>
            
            <div className="relative z-10 pt-2">
              <button
                onClick={() => {
                  setActiveTab('education');
                  setActiveEduModuleId('eco-diet');
                  triggerAudioTick(587.33, 'sine', 0.15); // D5 chime
                }}
                className="bg-[#8DA674] hover:bg-white hover:text-[#3A4D39] text-white text-xs font-bold py-2 px-4 rounded-full transition-all inline-block shadow-sm"
              >
                Go Read Article ➔
              </button>
            </div>

            {/* Decorative Organic circles representing natural tone theme */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#5B824B] rounded-full opacity-30 pointer-events-none"></div>
            <div className="absolute top-20 -right-5 w-20 h-20 bg-[#F2F4EF] rounded-full opacity-5 pointer-events-none"></div>
          </div>

        </div>

      </main>

      {/* FOOTER SYSTEM INDICATORS - Tailored to match technical specs instructions precisely */}
      <footer className="mt-8 h-auto py-3 md:py-0 md:h-12 bg-white border-t border-[#DDE3D9] px-6 flex flex-col md:flex-row items-center justify-between shrink-0 gap-2 md:gap-0 z-25 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-[10px] font-bold text-[#828D7C] uppercase tracking-wider">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5B824B] inline-block"></span>
            API Connected: London TfL Transit Index
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5B824B] inline-block"></span>
            Smart Meter Synced State: Active (Vampire Draw Tracked)
          </div>
        </div>
        <div className="text-[10px] text-[#828D7C] font-semibold">
          Data validated against Greenhouse Gas Protocol & IPCC 2024 Guidelines.
        </div>
      </footer>

      {/* FOOTPRINT LOG INPUT DIALOG DRAWER (Overlay Modal) */}
      {isLogDrawerOpen && (
        <div id="log-modal-overlay" className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full border border-[#DDE3D9] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className="bg-[#3A4D39] p-5 text-white flex justify-between items-center">
              <div>
                <h3 className="font-serif text-lg italic text-[#F5F7F2]">New Footprint Audit Entry</h3>
                <p className="text-[10px] text-[#8DA674] uppercase tracking-wide">Enter activity logs for calculation</p>
              </div>
              <button
                type="button"
                onClick={() => { setIsLogDrawerOpen(false); triggerAudioTick(350, 'triangle', 0.1); }}
                className="text-white hover:text-[#8DA674] transition-colors p-1"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Form */}
            <form onSubmit={handleAddLog} className="p-6 space-y-4">
              
              {/* Category selector */}
              <div>
                <label className="block text-xs font-bold text-[#828D7C] uppercase mb-1.5">Activity Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['consumption', 'transport', 'energy'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => { setLogCategory(cat); triggerAudioTick(330, 'sine', 0.1); }}
                      className={`py-2 text-xs font-bold rounded-lg border transition-all text-center capitalize ${
                        logCategory === cat
                          ? 'bg-[#E1E8DC] border-[#5B824B] text-[#3A4D39] font-extrabold'
                          : 'bg-white border-stone-200 text-[#5C6B58] hover:bg-stone-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specific Source item */}
              <div>
                <label htmlFor="log-source" className="block text-xs font-bold text-[#828D7C] uppercase mb-1">
                  Specific Emission Source
                </label>
                <select
                  id="log-source"
                  className="w-full bg-white border border-[#DDE3D9] rounded-xl px-3 py-2 text-xs font-bold text-[#3A4D39] focus:outline-none focus:ring-1 focus:ring-[#5B824B]"
                  value={logSourceId}
                  onChange={(e) => {
                    setLogSourceId(e.target.value);
                    triggerAudioTick(380, 'sine', 0.05);
                  }}
                >
                  {CARBON_MULTIPLIERS.filter(m => m.category === logCategory).map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.value} kg/unit)
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="log-quantity" className="block text-xs font-bold text-[#828D7C] uppercase mb-1">
                    Quantity ({CARBON_MULTIPLIERS.find(m => m.id === logSourceId)?.unit || 'units'})
                  </label>
                  <input
                    id="log-quantity"
                    type="number"
                    min="1"
                    max="100000"
                    required
                    value={logQuantity}
                    onChange={(e) => setLogQuantity(parseInt(e.target.value, 10) || 1)}
                    className="w-full bg-white border border-[#DDE3D9] rounded-xl px-3 py-2 text-xs font-bold text-center text-[#3A4D39]"
                  />
                </div>

                <div>
                  <label htmlFor="log-date" className="block text-xs font-bold text-[#828D7C] uppercase mb-1">
                    Date of Action
                  </label>
                  <input
                    id="log-date"
                    type="date"
                    required
                    value={logDate}
                    onChange={(e) => setLogDate(e.target.value)}
                    className="w-full bg-white border border-[#DDE3D9] rounded-xl px-3 py-1.5 text-xs text-center text-[#3A4D39]"
                  />
                </div>
              </div>

              {/* Real-time Emissions math preview window */}
              {(() => {
                const src = CARBON_MULTIPLIERS.find(m => m.id === logSourceId);
                if (!src) return null;
                const coeff = src.value;
                const totalCalculated = Number((coeff * logQuantity).toFixed(2));
                return (
                  <div className="p-3.5 bg-[#F5F7F2] rounded-xl border border-[#DDE3D9] space-y-1">
                    <p className="text-[10px] uppercase font-bold text-[#828D7C] tracking-wide">
                      Real-time Emissions Estimation
                    </p>
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs text-stone-600 font-serif italic">Formula: {logQuantity} {src.unit} × {coeff} kg CO₂</span>
                      <span className="text-sm font-bold text-[#3A4D39]">{totalCalculated} kg CO₂e</span>
                    </div>
                  </div>
                );
              })()}

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => { setIsLogDrawerOpen(false); triggerAudioTick(300, 'triangle', 0.1); }}
                  className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs py-2.5 rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#5B824B] hover:bg-[#3A4D39] text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow-xs"
                >
                  Add Active Log
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
