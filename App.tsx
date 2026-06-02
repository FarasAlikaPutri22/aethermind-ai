import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Bell,
  Settings,
  Layers,
  Calendar,
  Plus,
  ArrowRight,
  Sparkles,
  Clock,
  Bolt,
  Check,
  X,
  FileText,
  BookOpen,
  Award,
  Send,
  User,
  Users,
  BarChart2,
  Play,
  Pause,
  Coffee,
  Timer,
  RotateCcw,
  Edit2,
  Mail,
  Zap,
  CheckCircle,
  HelpCircle,
  Flame,
  Crown,
  Sun,
  Moon,
  TrendingUp,
  PlusCircle,
  Lock
} from 'lucide-react';
import {
  ChatMessage,
  StudyPlan,
  QuizQuestion
} from './types';
// @ts-ignore
import studyIllustration from './assets/images/lets_learn_robot_logo_1780300046337.png';

// Curated default Quantum Mechanics study roadmap for immediate fallback rendering
const defaultStudyPlan: StudyPlan = {
  title: "Quantum Physics & Wave Mechanics Foundations",
  subtitle: "Intellectually Engineered Learning Milestones",
  stats: "4-Week Guided Syllabus • 8 Smart Modules • AI Mentor Active",
  weeks: [
    {
      weekNumber: 1,
      weekTitle: "Week 01: Wave Mechanics & Superpositions",
      weekDescription: "Building mathematical foundations, partial integrals, and state functions.",
      days: [
        {
          dayLabel: "DAY 1 • WAVE MECHANICS",
          title: "Wave-Particle Duality Principles",
          date: "Monday, June 1, 2026",
          icon: "flare",
          activities: [
            { name: "Concept Deep-Dive (Textbook Analysis & Video Lectures)", time: "09:00 AM - 10:30 AM", focus: "Focus Level: 95%" },
            { name: "Mathematical Foundations (Wave equation derivations)", time: "11:00 AM - 12:30 PM", focus: "High Cognitive Load" }
          ],
          suggestion: "AI Suggestion: Master basic calculus and vector fields before starting."
        },
        {
          dayLabel: "DAY 3 • EXPONENTIALS",
          title: "Derivatives of Schrödinger States",
          date: "Wednesday, June 3, 2026",
          icon: "psychology",
          activities: [
            { name: "Time-Independent Formulations (Collaborative exercises)", time: "10:00 AM - 11:30 AM", focus: "Analytical Phase" }
          ],
          suggestion: "AI Suggestion: Great progress! Revise density probability matrices next."
        }
      ]
    },
    {
      weekNumber: 2,
      weekTitle: "Week 02: Complex Hilbert Vector Spaces",
      weekDescription: "State spaces, vector projection calculations, and operators.",
      days: [
        {
          dayLabel: "DAY 1 • STATE SPACES",
          title: "Operator Eigenvalues & Orthogonality",
          date: "Monday, June 8, 2026",
          icon: "api",
          activities: [
            { name: "Dirac Bra-Ket Notation (Sample equations & homework proof)", time: "09:30 AM - 11:00 AM", focus: "Matrix Operations" }
          ],
          suggestion: "AI Suggestion: Ensure orthonormality constraints are standardized."
        }
      ]
    }
  ]
};

// Preset high-fidelity English quizzes available for instant launch
const defaultQuizzes = [
  {
    title: "Physics: Quantum Mechanics",
    questions: [
      {
        question: "What is represented by the square of the absolute value of the wave function |Ψ|²?",
        options: [
          "The total kinetic energy of the system as predicted by de Broglie",
          "The probability density of finding a particle at a specific coordinate",
          "The exact linear momentum matrix vectors of the observer",
          "The state of quantum superposition before the observation collapses"
        ],
        correctOption: "B" as const,
        explanation: "According to the Born Rule, |Ψ|² denotes the probability density. It represents the probability that the observer will find the particle at a given coordinate x upon physical inspection."
      },
      {
        question: "Which interpretation asserts that wave functions are complete representations of physical systems without hidden parameters?",
        options: [
          "The De Broglie–Bohm mechanics",
          "The Many-Worlds Interpretation",
          "The Copenhagen Interpretation",
          "The Consistent Histories hypothesis"
        ],
        correctOption: "C" as const,
        explanation: "The Copenhagen Interpretation is the classic formulation where physical systems do not possess objective properties prior to measurement, and probability collapse is fundamental."
      }
    ]
  },
  {
    title: "Biology: Cell & Genetics",
    questions: [
      {
        question: "Which organelle is primarily responsible for generating adenosine triphosphate (ATP) via aerobic respiration?",
        options: [
          "The Golgi Apparatus",
          "The Lysosome",
          "The Mitochondrion",
          "The Rough Endoplasmic Reticulum"
        ],
        correctOption: "C" as const,
        explanation: "The mitochondrion is known as the powerhouse of the cell because it generates the majority of ATP through cellular respiration, oxidizing nutrients to power metabolic activities."
      },
      {
        question: "What is the primary function of DNA polymerase during DNA replication?",
        options: [
          "To unwind the double helix ahead of the replication fork",
          "To synthesize new DNA strands by matching complementary nucleotides",
          "To weld Okazaki fragments together in the lagging strand",
          "To synthesize RNA primers to initiate strand polymerization"
        ],
        correctOption: "B" as const,
        explanation: "DNA polymerase is the main enzyme that synthesizes new DNA strands by reading the template strand and appending complementary deoxyribonucleotides."
      }
    ]
  },
  {
    title: "Mathematics: Linear Algebra",
    questions: [
      {
        question: "Under what condition does a set of vectors in R^n span the entire space?",
        options: [
          "If and only if the absolute vector sum equals the origin zero",
          "If they are linearly independent and their count equals n",
          "If the vectors are strictly orthogonal to the horizontal axes planes",
          "If the diagonal coordinates contain only real positive eigenvalues"
        ],
        correctOption: "B" as const,
        explanation: "In any vector space of dimension n, any set of n linearly independent vectors forms a basis, and therefore spans the entire space."
      }
    ]
  }
];

export default function App() {
  // Account Information State
  const [accountName, setAccountName] = useState('Faras Alika Putri');
  const [accountEmail, setAccountEmail] = useState('alikafaras22@gmail.com');
  const [isEditingAccount, setIsEditingAccount] = useState(false);
  const [tempName, setTempName] = useState('Faras Alika Putri');
  const [tempEmail, setTempEmail] = useState('alikafaras22@gmail.com');

  // AI Chat States
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: "Hello! I am your AI Learning Guide. I can help explain concepts, derive mathematical formulas, or break down your study schedule. Ask me anything to begin!",
      timestamp: "09:41 AM"
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Study & Rest Timer States
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(1800); // Default to 30 mins (1800s)
  const [timerPresetDuration, setTimerPresetDuration] = useState<number>(1800);
  const [timerIsActive, setTimerIsActive] = useState<boolean>(false);
  const [timerMode, setTimerMode] = useState<'study' | 'rest' | 'idle'>('idle');
  const [timerSubmode, setTimerSubmode] = useState<string>('30m'); // '30m' | '45m' | '1h' | '5m_rest' | '10m_rest'
  const [timerHasCompleted, setTimerHasCompleted] = useState<boolean>(false);

  useEffect(() => {
    let interval: any = null;
    if (timerIsActive) {
      interval = setInterval(() => {
        setTimerSecondsLeft((prev) => {
          if (prev <= 1) {
            setTimerIsActive(false);
            setTimerHasCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerIsActive]);

  const handleSetTimer = (minutes: number, isRest: boolean, tag: string) => {
    setTimerIsActive(false);
    setTimerHasCompleted(false);
    const seconds = minutes * 60;
    setTimerSecondsLeft(seconds);
    setTimerPresetDuration(seconds);
    setTimerMode(isRest ? 'rest' : 'study');
    setTimerSubmode(tag);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Learning Schedule / Study Plan States
  const [currentPlan, setCurrentPlan] = useState<StudyPlan>(defaultStudyPlan);
  const [planObjective, setPlanObjective] = useState('');
  const [planIntensity, setPlanIntensity] = useState('High Intensity');
  const [planPeak, setPlanPeak] = useState('Morning Peak');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisText, setAnalysisText] = useState('Booting Engines...');

  // Quiz Play States
  const [activeQuizCategoryIdx, setActiveQuizCategoryIdx] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>(defaultQuizzes[0].questions);
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [customQuizTopic, setCustomQuizTopic] = useState('');
  const [quizGenerating, setQuizGenerating] = useState(false);
  const [totalQuizScore, setTotalQuizScore] = useState(0);

  // Search State for global filtering
  const [globalSearch, setGlobalSearch] = useState('');

  // Weekly Study Hours & Achievements State
  const [weeklyStudyHours, setWeeklyStudyHours] = useState([
    { day: 'Mon', hours: 2.5, subject: 'Wave Mechanics', color: '#0ea5e9' },
    { day: 'Tue', hours: 3.8, subject: 'Quantum Tunneling', color: '#14b8a6' },
    { day: 'Wed', hours: 1.5, subject: 'Dirac Bra-Ket Space', color: '#0ea5e9' },
    { day: 'Thu', hours: 4.2, subject: 'Time-Independent Schrödinger', color: '#14b8a6' },
    { day: 'Fri', hours: 2.0, subject: 'Matrix Calculus', color: '#0ea5e9' },
    { day: 'Sat', hours: 0.8, subject: 'Laser Spectroscopy', color: '#14b8a6' },
    { day: 'Sun', hours: 1.2, subject: 'Thermodynamics Foundations', color: '#0ea5e9' }
  ]);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(3); // Default Thu selected
  const [weeklyTargetHours, setWeeklyTargetHours] = useState(16);
  const [logHoursToday, setLogHoursToday] = useState('1.5');
  const [logSubject, setLogSubject] = useState('');
  
  // Achievements Badges
  const [badges, setBadges] = useState([
    { id: 'early_bird', name: 'Early Bird', desc: 'Focus started before 8:00 AM', icon: 'Sun', unlocked: true, unlockDate: 'May 28, 2026' },
    { id: 'midnight_oil', name: 'Midnight Oil', desc: 'Focus logged after 11:00 PM', icon: 'Moon', unlocked: true, unlockDate: 'May 29, 2026' },
    { id: 'quiz_master', name: 'Quiz Scholar', desc: 'Perfect score on any high-fidelity study quiz', icon: 'Award', unlocked: true, unlockDate: 'May 30, 2026' },
    { id: 'streak_sentry', name: 'Streak Sentinel', desc: 'Maintain a study streak of 10+ consecutive days', icon: 'Flame', unlocked: true, unlockDate: 'May 31, 2026' },
    { id: 'ai_tutor', name: 'AI Explorer', desc: 'Sought answers to 5+ academic prompts', icon: 'Sparkles', unlocked: false, condition: 'Ask AI 5 questions (Active: 4/5)' },
    { id: 'grandmaster', name: 'Elite Polymath', desc: 'Unlock all prior milestones & exceed weekly hours target', icon: 'Crown', unlocked: false, condition: 'Reach 16+ focus hours this week' }
  ]);
  const [activeBadgeDetail, setActiveBadgeDetail] = useState<any>(null);

  const handleLogStudyHours = () => {
    const hoursNum = parseFloat(logHoursToday);
    if (isNaN(hoursNum) || hoursNum <= 0) return;

    setWeeklyStudyHours(prev => {
      return prev.map((item, idx) => {
        if (idx === selectedDayIdx) {
          const updatedHours = Number((item.hours + hoursNum).toFixed(1));
          return {
            ...item,
            hours: updatedHours,
            subject: logSubject.trim() ? logSubject : item.subject
          };
        }
        return item;
      });
    });

    // Check unlocks
    const totalCurrentHours = weeklyStudyHours.reduce((acc, curr) => acc + curr.hours, 0) + hoursNum;
    if (totalCurrentHours >= weeklyTargetHours) {
      setBadges(prev => prev.map(b => b.id === 'grandmaster' ? { ...b, unlocked: true, unlockDate: 'Today' } : b));
    }

    setLogHoursToday('1.5');
    setLogSubject('');
  };

  // Scroll to bottom on updates
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, chatLoading]);

  // Handle Account update
  const handleSaveAccount = () => {
    if (tempName.trim()) setAccountName(tempName);
    if (tempEmail.trim()) setAccountEmail(tempEmail);
    setIsEditingAccount(false);
  };

  // Select predefined quiz bank
  const handleSelectPredefinedQuiz = (idx: number) => {
    setActiveQuizCategoryIdx(idx);
    setQuizQuestions(defaultQuizzes[idx].questions);
    setCurrentQuizIdx(0);
    setSelectedOpt(null);
    setQuizAnswered(false);
    setTotalQuizScore(0);
  };

  // AI Chat Communication Handle using back-end server proxy
  const handleSendMessage = async (predefinedText?: string) => {
    const textToSend = predefinedText || chatInput;
    if (!textToSend.trim() || chatLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!predefinedText) setChatInput('');
    setChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend })
      });
      const data = await response.json();

      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: data.text || "I was unable to secure a neural response relative to that academic topic. Please retry.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        diagramUrl: textToSend.toLowerCase().includes('visual') ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuDo0DLjfS4vIl0FJ8qvveoHqPanLgNTPT97X2KbY-I3ueFdx0tUgJiEq64erZxybbzjwkorUZ07Oqa4fk6G57r_xk6bqN5jgOSrni48xubMymkbzaG94pNU_CWd_l4A7fI64MP42Ut4aRSHJuxrc7lDILA97WOoNg2avf97vQ-JiqcOCfkaVgDcSITGh9y7cxfHlwp_bkS78ibe-O3o9pA8qFzhmfRMpbFz7YE8X4Sb6ozM34Zp5y_AFVCMIjeOQNnVvRS4vQ_5od8' : undefined
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Error connecting to AI. Please ensure your GEMINI_API_KEY is properly initialized in the credentials panel.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setChatLoading(false);
    }
  };

  // AI Quiz Generator using API
  const handleGenerateCustomQuiz = async () => {
    if (!customQuizTopic.trim() || quizGenerating) return;
    setQuizGenerating(true);

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: customQuizTopic })
      });
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setQuizQuestions(data);
        setCurrentQuizIdx(0);
        setSelectedOpt(null);
        setQuizAnswered(false);
        setTotalQuizScore(0);
        
        // Add supportive notification message in chat
        setMessages(prev => [
          ...prev, 
          {
            id: Date.now().toString(),
            role: 'model',
            text: `Generated custom quiz on topic: "${customQuizTopic}". Look at the interactive quiz panel to solve the generated test questions!`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setQuizGenerating(false);
      setCustomQuizTopic('');
    }
  };

  // AI Learning Schedule Planner using API
  const handleGenerateStudyPlan = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(10);
    setAnalysisText('Engaging Cognitive Analyzers...');

    const steps = [
      { t: 600, p: 35, text: "Formatting learning syllabus benchmarks..." },
      { t: 1200, p: 65, text: "Synthesizing chronological week blocks..." },
      { t: 1800, p: 90, text: "Optimizing peak cognitive slots..." },
      { t: 2400, p: 100, text: "Synchronizing Study Schedule!" }
    ];

    steps.forEach(step => {
      setTimeout(() => {
        setAnalysisProgress(step.p);
        setAnalysisText(step.text);
      }, step.t);
    });

    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          objective: planObjective || "Master Complex Wave Physics",
          intensity: planIntensity,
          peakTime: planPeak
        })
      });
      const data = await response.json();
      setTimeout(() => {
        if (data && data.weeks) {
          setCurrentPlan(data);
        }
        setIsAnalyzing(false);
      }, 2600);
    } catch (err) {
      console.error(err);
      setTimeout(() => {
        setIsAnalyzing(false);
      }, 2600);
    }
  };

  // Handle answers logic on quiz player
  const handleOptionSelect = (optionLetter: string) => {
    if (quizAnswered) return;
    setSelectedOpt(optionLetter);
    setQuizAnswered(true);
    const activeQ = quizQuestions[currentQuizIdx];
    if (optionLetter === activeQ.correctOption) {
      setTotalQuizScore(prev => prev + 1);
    }
  };

  // Go to next question
  const handleNextQuestion = () => {
    setSelectedOpt(null);
    setQuizAnswered(false);
    if (currentQuizIdx < quizQuestions.length - 1) {
      setCurrentQuizIdx(prev => prev + 1);
    } else {
      // Finished quiz, loop back or keep score
    }
  };

  // Helper to render lucide icons dynamically for the achievements badges
  const renderBadgeIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Sun': return <Sun className={className} />;
      case 'Moon': return <Moon className={className} />;
      case 'Award': return <Award className={className} />;
      case 'Flame': return <Flame className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Crown': return <Crown className={className} />;
      default: return <Award className={className} />;
    }
  };

  return (
    <div className="bg-[#f0f4f8] text-[#1e293b] font-sans min-h-screen selection:bg-teal-500/20 relative overflow-x-hidden md:pb-12 text-left">
      
      {/* Decorative background gradients for beautiful light theme */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Top Application Header Logo */}
      <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="flex justify-between items-center px-6 md:px-16 py-4 w-full">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex items-center justify-center border border-slate-200/60 shadow-sm">
              <img src={studyIllustration} alt="Let's learn icon" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <span className="font-sans text-base md:text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-teal-600 to-sky-550 tracking-tight block">
                Let's learn
              </span>
              <span className="text-[10px] font-mono tracking-widest text-slate-500 leading-none block">
                COGNITIVE LEARNING SYSTEM
              </span>
            </div>
          </div>

          {/* Quick Informative Tag */}
          <div className="hidden lg:flex items-center gap-3 bg-slate-100 border border-slate-200/60 rounded-full px-4 py-1.5 text-xs text-slate-600">
            <Clock className="w-3.5 h-3.5 text-teal-600" />
            <span>Target focus: <strong className="text-slate-800 font-semibold">Physics, Mathematics &amp; Biology</strong></span>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search resources..."
                className="bg-slate-50 border border-slate-200 rounded-full px-5 py-2 w-48 text-xs text-slate-700 placeholder:text-slate-400 focus:ring-1 focus:ring-sky-450 outline-none"
              />
              <Search className="w-3.5 h-3.5 absolute right-4 top-2.5 text-slate-400" />
            </div>

            <button className="text-slate-600 hover:text-sky-600 transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
            </button>
            
            <button className="text-slate-600 hover:text-slate-900 transition-all">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="pt-24 px-4 md:px-12 max-w-7xl mx-auto space-y-8 relative z-10">
        
        {/* Decorative Quick Welcome Bar */}
        <div className="bg-white p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden mt-2 shadow-sm border border-slate-100">
          <div className="absolute top-0 left-0 w-1.5 rounded-tr-xl rounded-br-xl h-full bg-teal-500" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">Welcome back, {accountName}!</h1>
            <p className="text-xs text-slate-500 mt-0.5">Your integrated multi-module learning dashboard is synchronized and active.</p>
          </div>
          <div className="flex gap-2">
            <span className="px-3.5 py-1.5 bg-sky-50 text-sky-600 border border-sky-100 rounded-full font-mono text-[10px] font-bold">
              ACTIVE STUDY MODE
            </span>
            <span className="px-3.5 py-1.5 bg-teal-50 text-teal-600 border border-teal-100 rounded-full font-mono text-[10px] font-bold">
              ACCURACY: 88%
            </span>
          </div>
        </div>

        {/* Binary Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* PANEL 1: ACCOUNT DETAILS (USER PROFILE CARD) - Full Width */}
          <div className="lg:col-span-12">
            <div className="rounded-3xl p-6 bg-white border border-slate-100 relative overflow-hidden shadow-sm">
              
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-sky-400/10 to-transparent rounded-bl-full pointer-events-none" />
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-teal-600" />
                  <h3 className="font-mono text-[11px] uppercase tracking-widest font-bold text-slate-500">My Learning Profile</h3>
                </div>
                
                <button
                  onClick={() => {
                    if (isEditingAccount) {
                      handleSaveAccount();
                    } else {
                      setTempName(accountName);
                      setTempEmail(accountEmail);
                      setIsEditingAccount(true);
                    }
                  }}
                  className="bg-sky-50 hover:bg-sky-100 text-xs text-sky-600 px-3 py-1.5 rounded-full border border-sky-100 transition-all flex items-center gap-1 font-semibold"
                >
                  {isEditingAccount ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-650" />
                      <span>SAVE CHANGES</span>
                    </>
                  ) : (
                    <>
                      <Edit2 className="w-3 h-3 text-sky-500" />
                      <span>EDIT PROFILE</span>
                    </>
                  )}
                </button>
              </div>

              {/* Account Body layout */}
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                
                {/* Visual cartoon avatar customized exactly in alignment with our SVG standards */}
                <div className="relative shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-sky-400 to-teal-500 p-0.5 shadow-md relative z-10">
                    <svg className="w-full h-full rounded-full bg-[#f8fafc] border border-slate-100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="50" cy="50" r="48" fill="#f8fafc" />
                      <path d="M20 78C20 70 28 65 38 65H62C72 65 80 70 80 78V88H20V78Z" fill="#94a3b8" />
                      <circle cx="50" cy="42" r="18" fill="#ffd1b3" />
                      <circle cx="44" cy="40" r="2" fill="#2c2824" />
                      <circle cx="56" cy="40" r="2" fill="#2c2824" />
                      <path d="M46 50C48 52 52 52 54 50" stroke="#e0726d" strokeWidth="2" strokeLinecap="round" />
                      <path d="M32 38C35 28 50 22 50 22C50 22 65 28 68 38C70 42 69 46 69 46C63 39 55 39 50 41C45 39 35 39 31 46C31 46 30 42 32 38Z" fill="#ff7043" />
                    </svg>
                  </div>
                  <span className="absolute bottom-0 right-0 w-4 h-4 bg-teal-505 bg-teal-500 rounded-full border-2 border-white z-20 flex items-center justify-center">
                    <Zap className="w-2.5 h-2.5 text-white" />
                  </span>
                </div>

                <div className="flex-1 space-y-3 w-full text-center sm:text-left">
                  
                  {isEditingAccount ? (
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] text-slate-500 uppercase font-mono block mb-1">Full Name</label>
                        <input
                          type="text"
                          value={tempName}
                          onChange={(e) => setTempName(e.target.value)}
                          className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-850 w-full focus:ring-1 focus:ring-sky-400 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-500 uppercase font-mono block mb-1">Email Address</label>
                        <input
                          type="email"
                          value={tempEmail}
                          onChange={(e) => setTempEmail(e.target.value)}
                          className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-850 w-full focus:ring-1 focus:ring-sky-400 outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h4 className="text-lg font-bold text-slate-850 tracking-tight leading-snug">{accountName}</h4>
                      <p className="text-xs text-slate-500 mt-1 flex items-center justify-center sm:justify-start gap-1">
                        <Mail className="w-3.5 h-3.5 text-sky-500" />
                        <span>{accountEmail}</span>
                      </p>

                    </div>
                  )}

                  {/* Micro dashboard statistics embedded directly in account */}
                  <div className="grid grid-cols-3 gap-3 text-left pt-3 border-t border-slate-100">
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="block text-xs font-mono text-teal-600 font-bold">12 Days</span>
                      <span className="block text-[9px] text-slate-400 uppercase font-mono">Streak 🔥</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="block text-xs font-mono text-sky-600 font-bold">14 Saves</span>
                      <span className="block text-[9px] text-slate-400 uppercase font-mono">Passed 🏆</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="block text-xs font-mono text-teal-600 font-bold">88.2%</span>
                      <span className="block text-[9px] text-slate-400 uppercase font-mono">Accuracy 📈</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* ==========================================================
              LEFT COLUMN (6 cols on large): Quiz, Study Plan
              ========================================================== */}
          <section className="lg:col-span-6 space-y-8 flex flex-col">
            
            {/* PANEL 2: INTERACTIVE QUIZ WORKSPACE */}
            <div className="rounded-3xl p-6 bg-white border border-slate-100 relative overflow-hidden shadow-sm space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-600" />
                  <h3 className="font-mono text-[11px] uppercase tracking-widest font-bold text-slate-500">Integrated Quiz Center</h3>
                </div>
                <span className="bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-[9px] font-mono text-slate-650">
                  {quizQuestions.length} QUESTIONS RESERVED
                </span>
              </div>

              {/* Selector for preloaded High Fidelity Quizzes */}
              <div className="space-y-3">
                <label className="text-[10px] text-slate-500 uppercase font-mono tracking-wider block">1. Select Standard Quiz Bank</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {defaultQuizzes.map((qz, qIdx) => (
                    <button
                      key={qIdx}
                      onClick={() => handleSelectPredefinedQuiz(qIdx)}
                      className={`px-3 py-2.5 text-left rounded-xl text-xs font-medium border transition-all truncate ${
                        activeQuizCategoryIdx === qIdx
                          ? 'bg-sky-50 border-sky-300 text-sky-700 font-semibold'
                          : 'bg-slate-50/50 border-slate-100 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <BookOpen className="w-3.5 h-3.5 shrink-0 text-sky-500" />
                        <span className="truncate">{qz.title}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic generator from prompt input */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <label className="text-[10px] text-slate-500 uppercase font-mono tracking-wider block">2. Or Generate a New Quiz with AI</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customQuizTopic}
                    onChange={(e) => setCustomQuizTopic(e.target.value)}
                    placeholder="Enter academic topic, e.g. Quantum Dot, Matrix Calculus"
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 w-full focus:ring-1 focus:ring-sky-450 outline-none"
                  />
                  <button
                    onClick={handleGenerateCustomQuiz}
                    disabled={quizGenerating || !customQuizTopic.trim()}
                    className="bg-teal-500 text-white hover:bg-teal-600 font-mono text-[10px] font-bold px-4 py-2.5 rounded-xl hover:scale-105 active:scale-95 transition-all text-center uppercase whitespace-nowrap"
                  >
                    {quizGenerating ? "Generating..." : "Generate"}
                  </button>
                </div>
              </div>

              {/* Current Question Player inside the card */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                
                {/* Score and progression indicators */}
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pb-3 border-b border-slate-100 mb-4">
                  <span>QUESTION {currentQuizIdx + 1} OF {quizQuestions.length}</span>
                  <span className="text-teal-600 font-bold">SCORE: {totalQuizScore} / {quizQuestions.length}</span>
                </div>

                <div className="space-y-4 text-left">
                  <h4 className="text-sm font-bold text-slate-800 leading-relaxed">
                    {quizQuestions[currentQuizIdx]?.question || "No questions loaded. Enter a topic above to generate a customized quiz."}
                  </h4>

                  {/* Multiple choice options */}
                  <div className="grid grid-cols-1 gap-2.5">
                    {quizQuestions[currentQuizIdx]?.options.map((opt, optIdx) => {
                      const letters = ['A', 'B', 'C', 'D'];
                      const isSelected = selectedOpt === letters[optIdx];
                      const isCorrect = letters[optIdx] === quizQuestions[currentQuizIdx].correctOption;

                      let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';
                      if (quizAnswered) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold';
                        } else if (isSelected) {
                          btnStyle = 'bg-rose-50 border-rose-500 text-rose-700 font-semibold';
                        } else {
                          btnStyle = 'bg-white/40 border-slate-100 text-slate-400';
                        }
                      } else if (isSelected) {
                        btnStyle = 'bg-sky-50 border-sky-400 text-sky-850';
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={quizAnswered}
                          onClick={() => handleOptionSelect(letters[optIdx])}
                          className={`w-full p-3.5 rounded-xl border text-xs text-left transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded-lg uppercase shrink-0 font-mono font-bold flex items-center justify-center text-[10px] ${
                              isSelected ? 'bg-sky-450 text-white' : 'bg-slate-200 text-slate-600'
                            }`}>
                              {letters[optIdx]}
                            </span>
                            <span>{opt}</span>
                          </div>
                          
                          {/* Answer state icons */}
                          {quizAnswered && isCorrect && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                          {quizAnswered && isSelected && !isCorrect && <X className="w-4 h-4 text-rose-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Answer Explanations box */}
                  <AnimatePresence>
                    {quizAnswered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 mt-4 text-[11px] leading-relaxed overflow-hidden"
                      >
                        <div className="flex items-center gap-1.5 text-teal-600 font-mono uppercase font-bold text-[10px]">
                          <HelpCircle className="w-3.5 h-3.5 text-current" />
                          <span>Academic Explanations Reference</span>
                        </div>
                        <p className="text-slate-600">
                          {quizQuestions[currentQuizIdx]?.explanation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Controls */}
                  {quizAnswered && (
                    <div className="flex justify-end gap-3.5 pt-3">
                      <button
                        onClick={() => {
                          setSelectedOpt(null);
                          setQuizAnswered(false);
                          setTotalQuizScore(0);
                          setCurrentQuizIdx(0);
                        }}
                        className="p-2 px-4 rounded-xl border border-slate-200 text-[10px] font-mono font-bold text-slate-500 hover:text-sky-600 flex items-center gap-1"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>RESTART QUIZ</span>
                      </button>

                      {currentQuizIdx < quizQuestions.length - 1 ? (
                        <button
                          onClick={handleNextQuestion}
                          className="p-2 px-5 bg-sky-505 bg-sky-500 text-white rounded-xl text-[10px] font-mono font-bold tracking-wider hover:brightness-110 flex items-center gap-1"
                        >
                          <span>NEXT QUESTION</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <div className="bg-teal-50 text-teal-700 text-[10px] font-mono font-bold px-4 py-2 rounded-xl flex items-center gap-1 border border-teal-200 animate-pulse">
                          <Award className="w-3.5 h-3.5" />
                          <span>QUIZ PASSED! ({totalQuizScore}/{quizQuestions.length})</span>
                        </div>
                      )}
                    </div>
                  )}

                </div>

              </div>

            </div>

            {/* PANEL 3: LESSON SCHEDULE & STUDY SCHEDULER (JADWAL PEMBELAJARAN) */}
            <div className="rounded-3xl p-6 bg-white border border-slate-100 relative overflow-hidden shadow-sm space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-sky-500" />
                  <h3 className="font-mono text-[11px] uppercase tracking-widest font-bold text-slate-500">Lesson Schedule & study plan</h3>
                </div>
                <span className="bg-teal-50 text-teal-700 border border-teal-100 px-3 py-1 rounded-full font-mono text-[9px] font-bold">
                  {currentPlan?.weeks?.length || 0} WEEK MAP INSIDE
                </span>
              </div>

              {/* Planner settings selectors */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 uppercase font-mono tracking-wider">Learning Objective</label>
                    <input
                      type="text"
                      value={planObjective}
                      onChange={(e) => setPlanObjective(e.target.value)}
                      placeholder="e.g. Wave Physics exam preps"
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 w-full focus:ring-1 focus:ring-sky-450 outline-none"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-500 uppercase font-mono tracking-wider">Intensity</label>
                      <button
                        onClick={() => setPlanIntensity(prev => prev === 'High Intensity' ? 'Standard Load' : 'High Intensity')}
                        className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 p-2.5 rounded-xl text-[10px] text-slate-700 font-semibold flex items-center justify-center gap-1 transition-all"
                      >
                        <Bolt className="w-3.5 h-3.5 text-sky-500" />
                        <span>{planIntensity}</span>
                      </button>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-500 uppercase font-mono tracking-wider">Core Alert Slot</label>
                      <button
                        onClick={() => setPlanPeak(prev => prev === 'Morning Peak' ? 'Evening Focus' : 'Morning Peak')}
                        className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 p-2.5 rounded-xl text-[10px] text-slate-700 font-semibold flex items-center justify-center gap-1 transition-all"
                      >
                        <Clock className="w-3.5 h-3.5 text-teal-600" />
                        <span>{planPeak}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleGenerateStudyPlan}
                  className="w-full py-3.5 rounded-xl font-mono text-xs font-bold bg-teal-500 hover:bg-teal-600 border border-teal-600 text-white shadow-md flex items-center justify-center gap-2 transition-all outline-none"
                >
                  <Plus className="w-4 h-4 text-white" />
                  <span>REFRESH LEARNING SCHEDULE</span>
                </button>
              </div>

              {/* Simulated plan load bar */}
              {isAnalyzing && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                  <div className="flex justify-between text-[10px] font-mono text-slate-600">
                    <span>{analysisText}</span>
                    <span>{analysisProgress}%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-400 to-teal-500 transition-all duration-300"
                      style={{ width: `${analysisProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* List of active learning sessions or schedules (Jadwal) */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-bold block mb-1">Active Calendar Bookings</span>
                
                {currentPlan?.weeks?.map((wk, wkIdx) => (
                  <div key={wkIdx} className="space-y-3">
                    <div className="bg-slate-50 p-2 px-3 border border-slate-100 rounded-xl text-[10px] font-mono tracking-wider text-slate-755 uppercase font-bold flex items-center justify-between">
                      <span>{wk.weekTitle}</span>
                      <span className="text-slate-500 font-medium">Week {wk.weekNumber}</span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {wk.days.map((dy, dyIdx) => (
                        <div key={dyIdx} className="bg-slate-50/50 p-4 rounded-xl border border-slate-150 text-left space-y-3 relative overflow-hidden group hover:border-teal-500/20 transition-all">
                          <div className="absolute top-0 right-0 w-1.5 h-full bg-teal-500/10" />
                          
                          <div className="flex justify-between items-start gap-1">
                            <div>
                              <span className="text-[9px] uppercase tracking-widest font-mono text-teal-600 font-bold block mb-0.5">{dy.dayLabel}</span>
                              <h5 className="text-xs font-bold text-slate-800 transition-all group-hover:text-teal-600">{dy.title}</h5>
                              <p className="text-[10px] text-slate-500 font-mono">{dy.date || "Date Unspecified"}</p>
                            </div>
                            <span className="p-1 rounded bg-teal-50 text-teal-700 border border-teal-100 font-mono text-[8px] tracking-wide font-extrabold uppercase shrink-0">
                              BOOKED
                            </span>
                          </div>

                          <div className="space-y-1.5 pl-2.5 border-l border-slate-200">
                            {dy.activities.map((act, actIdx) => (
                              <div key={actIdx} className="flex justify-between items-center text-[11px] text-slate-650">
                                <span className="flex items-center gap-1 text-slate-700">
                                  <span className="w-1 h-1 bg-sky-400 rounded-full" />
                                  {act.name}
                                </span>
                                <span className="text-[9px] font-mono text-slate-400 shrink-0">{act.time}</span>
                              </div>
                            ))}
                          </div>

                          <div className="p-2 py-1.5 bg-sky-50 rounded text-[10px] leading-relaxed text-slate-600 mt-2 border border-sky-100 flex items-start gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5 animate-pulse" />
                            <p className="text-[10px] text-slate-600 italic">{dy.suggestion}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </section>

          {/* ==========================================================
              RIGHT COLUMN (6 cols on large): Ask AI to Learn (Chatbot)
              ========================================================== */}
          <section className="lg:col-span-6 space-y-8 flex flex-col">
            <div className="bg-white border border-slate-100 rounded-[2rem] p-6 min-h-[640px] flex flex-col justify-between shadow-sm relative overflow-hidden">
              
              {/* Glowing header line */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-400 via-sky-500 to-teal-500" />

              {/* Chat Interface Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center border border-slate-100">
                      <img src={studyIllustration} alt="Let's learn companion logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-teal-400 rounded-full border-2 border-white" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-800 tracking-tight leading-none text-left">Ask AI To Learn</h2>
                    <span className="text-[9px] uppercase tracking-widest text-sky-600 font-mono block mt-1">
                      INTELLIGENT TUTOR ONLINE
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-[9px] font-mono text-slate-650 text-slate-650 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-ping" />
                    COGNITIVE ENGINE READY
                  </span>
                </div>
              </div>

              {/* Study & Rest Session Timer */}
              <div className="bg-slate-55 bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-4 shrink-0 space-y-3 shadow-inner">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Timer className="w-4 h-4 text-sky-500 animate-pulse" />
                    <span className="text-[10px] font-mono tracking-widest font-extrabold uppercase text-slate-640">Study &amp; Rest Timer</span>
                  </div>
                  
                  {timerHasCompleted ? (
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold animate-bounce">
                      🎉 Session Completed!
                    </span>
                  ) : timerIsActive ? (
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold ${
                      timerMode === 'rest' 
                        ? 'bg-amber-50 text-amber-700 border border-amber-100 animate-pulse'
                        : 'bg-teal-50 text-teal-750 border border-teal-100'
                    }`}>
                      {timerMode === 'rest' ? '☕ REST ACTIVE' : '⚡ FOCUS SESSION'}
                    </span>
                  ) : (
                    <span className="bg-slate-100 text-slate-500 border border-slate-200 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold">
                      READY
                    </span>
                  )}
                </div>

                {/* Duration Presets Row */}
                <div className="space-y-1.5 bg-white/40 p-2 rounded-xl border border-slate-100/50">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] text-slate-450 text-slate-500 uppercase font-mono tracking-wide">Focus:</span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => handleSetTimer(30, false, '30m')}
                          className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg border transition-all ${
                            timerSubmode === '30m' && timerMode === 'study'
                              ? 'bg-teal-500 border-teal-600 text-white font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          30m
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSetTimer(45, false, '45m')}
                          className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg border transition-all ${
                            timerSubmode === '45m' && timerMode === 'study'
                              ? 'bg-teal-500 border-teal-600 text-white font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          45m
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSetTimer(60, false, '1h')}
                          className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg border transition-all ${
                            timerSubmode === '1h' && timerMode === 'study'
                              ? 'bg-teal-500 border-teal-600 text-white font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          1h
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] text-slate-450 text-slate-500 uppercase font-mono tracking-wide">Rest:</span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => handleSetTimer(5, true, '5m_rest')}
                          className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg border transition-all ${
                            timerSubmode === '5m_rest' && timerMode === 'rest'
                              ? 'bg-sky-500 border-sky-600 text-white font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          5m
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSetTimer(10, true, '10m_rest')}
                          className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg border transition-all ${
                            timerSubmode === '10m_rest' && timerMode === 'rest'
                              ? 'bg-sky-500 border-sky-600 text-white font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          10m
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clock Face & Action Controls Row */}
                <div className="bg-white rounded-xl p-3 border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="font-mono text-3xl font-extrabold text-slate-800 tracking-wider">
                      {formatTime(timerSecondsLeft)}
                    </div>
                    <div className="text-left">
                      <p className="text-[9px] text-slate-400 font-mono uppercase tracking-wider block leading-none">
                        {timerMode === 'rest' ? 'Taking Rest' : 'Deep Focus'}
                      </p>
                      <p className="text-xs font-bold text-slate-700 leading-tight">
                        {timerHasCompleted ? 'Achieved!' : timerIsActive ? 'Ticking down...' : 'Standing by'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setTimerIsActive(!timerIsActive);
                        setTimerHasCompleted(false);
                      }}
                      className={`px-3 py-1.5 rounded-xl transition-all font-semibold flex items-center justify-center gap-1 text-[10px] border shadow-sm shrink-0 ${
                        timerIsActive
                          ? 'bg-amber-500 border-amber-600 text-white hover:bg-amber-600'
                          : 'bg-teal-500 border-teal-600 text-white hover:bg-teal-600'
                      }`}
                    >
                      {timerIsActive ? (
                        <>
                          <Pause className="w-3.5 h-3.5 shrink-0" />
                          <span>PAUSE</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 shrink-0" />
                          <span>START</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setTimerIsActive(false);
                        setTimerHasCompleted(false);
                        setTimerSecondsLeft(timerPresetDuration);
                      }}
                      className="px-3 py-1.5 text-slate-500 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition-all font-semibold text-[10px] flex items-center justify-center gap-1 shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                      <span>RESET</span>
                    </button>
                  </div>
                </div>

                {/* Progress Bar Loader Container */}
                <div className="relative w-full h-1.5 bg-slate-200/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      timerMode === 'rest' ? 'bg-sky-500' : 'bg-teal-500'
                    }`}
                    style={{
                      width: `${((timerPresetDuration - timerSecondsLeft) / timerPresetDuration) * 100}%`
                    }}
                  />
                </div>
              </div>

              {/* Interactive Quick-Prompt suggestions tags */}
              <div className="py-2 mb-3 shrink-0">
                <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wide block mb-2 text-left">Quick Learning Prompts</span>
                <div className="flex flex-wrap gap-2 text-xs">
                  <button
                    onClick={() => handleSendMessage("Explain Quantum Duality simply with real life examples")}
                    className="bg-sky-50 text-sky-700 border border-sky-100 px-3 py-1.5 rounded-full hover:bg-sky-100 transition-all outline-none"
                  >
                    Quantum Duality 🌊
                  </button>
                  <button
                    onClick={() => handleSendMessage("Derive eigenvalues and eigenvectors of a 2x2 matrix step-by-step")}
                    className="bg-slate-50 text-slate-650 border border-slate-100 px-3 py-1.5 rounded-full hover:bg-slate-100 transition-all outline-none"
                  >
                    Matrix Eigenvalues 📐
                  </button>
                  <button
                    onClick={() => handleSendMessage("Explain the process of DNA Transcription and Translation simply")}
                    className="bg-slate-50 text-slate-650 border border-slate-100 px-3 py-1.5 rounded-full hover:bg-slate-100 transition-all outline-none"
                  >
                    DNA Transcription 🧬
                  </button>
                </div>
              </div>

              {/* Chat Message Scroll Log area */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 h-[440px] custom-scrollbar">
                {messages.map((msg, index) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 max-w-[88%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto text-left'}`}
                  >
                    {/* Visual avatar bubbles */}
                    <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                      {msg.role === 'user' ? (
                        <div className="w-full h-full bg-sky-50 flex items-center justify-center">
                          <User className="w-4 h-4 text-sky-500" />
                        </div>
                      ) : (
                        <img src={studyIllustration} alt="AI" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      )}
                    </div>

                    <div
                      className={`p-4 rounded-2xl border text-xs md:text-sm leading-relaxed whitespace-pre-line shadow-sm relative ${
                        msg.role === 'user'
                          ? 'bg-sky-502 bg-sky-500 text-white font-semibold rounded-tr-none border-transparent'
                          : 'bg-slate-50 text-slate-800 rounded-tl-none border-slate-100'
                      }`}
                    >
                      <p className="leading-relaxed">{msg.text}</p>
                      
                      {/* Diagram inline display if available */}
                      {msg.diagramUrl && (
                        <div className="mt-3.5 rounded-xl overflow-hidden border border-slate-105">
                          <img
                            src={msg.diagramUrl}
                            alt="Visual Scientific Formulation Chart placeholder"
                            className="w-full h-32 object-cover object-center"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}

                      <span className={`block text-[8px] font-mono mt-2 text-right ${
                        msg.role === 'user' ? 'text-white/80 font-bold' : 'text-slate-400'
                      }`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                ))}

                {chatLoading && (
                  <div className="flex gap-3 max-w-[85%] text-left mr-auto">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden bg-white border border-slate-200 flex items-center justify-center relative shadow-sm">
                      <img src={studyIllustration} alt="AI Loading" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-x-0 inset-y-0 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                    <div className="bg-slate-50 text-slate-500 p-4 rounded-2xl rounded-tl-none border border-slate-150 italic text-xs">
                      AI Quantum processing ongoing...
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Chat messaging Input form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="mt-2 relative shrink-0"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask anything you want to learn about Wave Functions, Linear Systems..."
                  disabled={chatLoading}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-5 pr-14 py-4 focus:ring-1 focus:ring-sky-400 text-xs md:text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all mr-2 text-left"
                />
                <button
                  type="submit"
                  disabled={chatLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-teal-500 text-white rounded-xl flex items-center justify-center shadow hover:scale-105 active:scale-95 transition-all outline-none"
                >
                  <Send className="w-4 h-4 shrink-0" />
                </button>
              </form>

            </div>

            {/* PANEL 4: WEEKLY PROGRESS, GOAL TARGET & ACHIEVEMENTS */}
            <div className="rounded-3xl p-6 bg-white border border-slate-100 relative overflow-hidden shadow-sm space-y-6">
              
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-teal-400/5 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-teal-600 animate-pulse" />
                  <h3 className="font-mono text-[11px] uppercase tracking-widest font-bold text-slate-500">Weekly Focus & Achievements</h3>
                </div>
                <span className="bg-sky-50 text-sky-700 border border-sky-100 px-3 py-1 rounded-full font-mono text-[9px] font-bold flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-sky-500" />
                  REAL-TIME INSIGHTS
                </span>
              </div>

              {/* 1. WEEKLY STUDY HOURS BAR CHART */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-bold block">1. Mini Weekly Study Progress (Tap a bar to explore)</span>
                  <span className="text-[10px] text-slate-400 font-mono">Max scale: 6.0 hrs</span>
                </div>
                
                {/* Visual Chart Container */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <div className="h-28 flex items-end justify-between gap-2 pt-4 px-1">
                    {weeklyStudyHours.map((item, idx) => {
                      const isSelected = selectedDayIdx === idx;
                      // Max hours scale is 6 hours for layout
                      const pct = Math.min(100, Math.round((item.hours / 6) * 100));
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer" onClick={() => setSelectedDayIdx(idx)}>
                          <div className="w-full relative group flex justify-center items-end h-full">
                            {/* Value tooltip */}
                            <div className="absolute -top-7 scale-0 group-hover:scale-100 transition-all bg-slate-800 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow whitespace-nowrap z-30">
                              {item.hours} hrs
                            </div>
                            
                            {/* Animated column bar */}
                            <div 
                              className={`w-full max-w-[20px] rounded-t-lg transition-all duration-300 ${
                                isSelected 
                                  ? 'bg-gradient-to-t from-teal-500 to-sky-400 shadow-md ring-2 ring-sky-300 ring-offset-1'
                                  : 'bg-slate-200 hover:bg-slate-300'
                              }`}
                              style={{ height: `${pct}%` }}
                            />
                          </div>
                          <span className={`text-[10px] font-mono mt-2 font-bold ${isSelected ? 'text-teal-600' : 'text-slate-400'}`}>
                            {item.day}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Day Detail Card */}
                  <div className="mt-4 bg-white rounded-xl p-3.5 border border-slate-100 flex items-center justify-between text-left shadow-sm">
                    <div>
                      <span className="text-[9px] font-mono text-teal-650 uppercase font-bold tracking-wider block">
                        {weeklyStudyHours[selectedDayIdx].day}day Focus Topic
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 leading-snug text-left">
                        {weeklyStudyHours[selectedDayIdx].subject || "Independent Self Reflection"}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5 leading-tight">
                        {weeklyStudyHours[selectedDayIdx].hours >= 3 ? "🔥 High-Intensity Cognitive Drive" : "⏳ Steady Knowledge Retention"}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-sm font-extrabold text-slate-850 font-mono">
                        {weeklyStudyHours[selectedDayIdx].hours}h
                      </span>
                      <span className="block text-[8px] font-mono text-slate-400">
                        STUDIED
                      </span>
                    </div>
                  </div>
                </div>

                {/* Log focus session tool inside chart */}
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3">
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-semibold block leading-none text-left">Add Study Record to {weeklyStudyHours[selectedDayIdx].day}day</span>
                  
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      max="12"
                      value={logHoursToday}
                      onChange={(e) => setLogHoursToday(e.target.value)}
                      placeholder="Hours"
                      className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 w-full sm:w-24 focus:ring-1 focus:ring-teal-400 outline-none"
                    />
                    
                    <input
                      type="text"
                      value={logSubject}
                      onChange={(e) => setLogSubject(e.target.value)}
                      placeholder="Add topic (e.g. Wave Function, Matrix Base)"
                      className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 flex-1 focus:ring-1 focus:ring-teal-400 outline-none text-left"
                    />

                    <button
                      type="button"
                      onClick={handleLogStudyHours}
                      className="bg-teal-500 hover:bg-teal-600 font-mono text-[10px] font-bold text-white px-4 py-2.5 rounded-xl flex items-center justify-center gap-1 hover:scale-102 transition-all shrink-0"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>LOG HOURS</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 2. TARGET PROGRESS GOAL INDICATOR */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest font-bold block text-left">2. Weekly Target Goal Indicator</span>
                
                {(() => {
                  const totalLogged = Number(weeklyStudyHours.reduce((acc, curr) => acc + curr.hours, 0).toFixed(1));
                  const progressPct = Math.min(100, Math.round((totalLogged / weeklyTargetHours) * 100));
                  return (
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <div className="text-left">
                          <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">TOTAL ACTIVE PROGRESS</span>
                          <span className="text-sm font-extrabold text-slate-850 font-mono">{totalLogged} hrs / {weeklyTargetHours} hrs Goal</span>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-extrabold font-mono text-teal-650">{progressPct}%</span>
                          <span className="block text-[8px] font-mono text-slate-400 uppercase">COMPLETED</span>
                        </div>
                      </div>

                      {/* Smooth Progress Bar */}
                      <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-teal-500 via-sky-400 to-sky-500 rounded-full transition-all duration-500"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>

                      <div className="flex items-center gap-1.5 p-3 bg-sky-50 text-sky-850 rounded-xl text-[10px] border border-sky-100 leading-relaxed text-left">
                        <Zap className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5 animate-pulse" />
                        <p className="text-[11px] text-sky-850 leading-relaxed">
                          {progressPct >= 100 
                            ? "🎉 Incredible performance! You've successfully surpassed your 16-hour weekly target goal!" 
                            : `You need ${Number((weeklyTargetHours - totalLogged).toFixed(1))} extra hours of focus to complete your weekly milestone & unlock the Elite Polymath badge.`}
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

          </section>

        </div>

      </main>

    </div>
  );
}
