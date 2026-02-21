
import React, { useState, useEffect, useRef } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { 
  Layers, Clock, ShieldCheck, Mail, Lock, Eye, Headphones, 
  LayoutDashboard, FileText, Search, ChevronDown, Plus, 
  ArrowRight, Download, SlidersHorizontal, Trash2, 
  Filter, User, LogOut, ChevronRight, Upload, HelpCircle,
  Star, ChevronUp, MoreVertical, Settings, Users,
  CheckCircle2, AlertCircle, Info, Menu, X, Bell, EyeOff, MoreHorizontal,
  Target, Zap, Activity
} from 'lucide-react';

import Logo from './components/Logo';
import Button from './components/Button';
import Input from './components/Input';
import { ViewState, AuthMode, Evaluation, UseCaseDiscoveryMode } from './types';
import { MOCK_EVALUATIONS, MOCK_USE_CASES, TREND_DATA, TECH_DISTRIBUTION, COLORS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('AUTH');
  const [authMode, setAuthMode] = useState<AuthMode>('SIGN_IN');
  const [discoveryMode, setDiscoveryMode] = useState<UseCaseDiscoveryMode>('DOMAIN');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [discoveryDropdownOpen, setDiscoveryDropdownOpen] = useState(false);
  const [activityDropdownOpen, setActivityDropdownOpen] = useState(false);
  const [activityRange, setActivityRange] = useState('30 days');
  const [rowsPerPageOpen, setRowsPerPageOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  
  // User Identity State
  const [userName, setUserName] = useState('Karthik R');
  const [userEmail, setUserEmail] = useState('karthik.r@avaali.com');
  
  // Form temp states
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');

  // Evaluation State
  const [evaluations, setEvaluations] = useState<Evaluation[]>(MOCK_EVALUATIONS);
  const [activeActionMenuId, setActiveActionMenuId] = useState<string | null>(null);
  const [selectedEval, setSelectedEval] = useState<Evaluation | null>(null);

  const discoveryDropdownRef = useRef<HTMLDivElement>(null);
  const userContainerRef = useRef<HTMLDivElement>(null);
  const activityDropdownRef = useRef<HTMLDivElement>(null);
  const rowsDropdownRef = useRef<HTMLDivElement>(null);
  const actionMenuRef = useRef<HTMLDivElement>(null);

  // Navigate helper
  const navigate = (v: ViewState) => {
    setView(v);
    
    if (v === 'DASHBOARD') setActiveTab('Dashboard');
    else if (v === 'EVALUATIONS' || v === 'VIEW_EVALUATION') setActiveTab('My evaluations');
    else if (v === 'USE_CASE_DISCOVERY') setActiveTab('AI use-case discovery');
    else setActiveTab('');

    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setDiscoveryDropdownOpen(false);
    setActivityDropdownOpen(false);
    setRowsPerPageOpen(false);
    setActiveActionMenuId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthAction = () => {
    if (formName) setUserName(formName);
    if (formEmail) setUserEmail(formEmail);
    navigate('DASHBOARD');
  };

  const handleLogout = () => {
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    setView('AUTH');
    setAuthMode('SIGN_IN');
    setActiveTab('');
    setFormName('');
    setFormEmail('');
  };

  const handleDeleteEvaluation = (id: string) => {
    setEvaluations(evaluations.filter(ev => ev.id !== id));
    setActiveActionMenuId(null);
  };

  const handleViewDetails = (evalItem: Evaluation) => {
    setSelectedEval(evalItem);
    navigate('VIEW_EVALUATION');
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (discoveryDropdownRef.current && !discoveryDropdownRef.current.contains(target)) {
        setDiscoveryDropdownOpen(false);
      }
      if (userContainerRef.current && !userContainerRef.current.contains(target)) {
        setUserDropdownOpen(false);
      }
      if (activityDropdownRef.current && !activityDropdownRef.current.contains(target)) {
        setActivityDropdownOpen(false);
      }
      if (rowsDropdownRef.current && !rowsDropdownRef.current.contains(target)) {
        setRowsPerPageOpen(false);
      }
      if (actionMenuRef.current && !actionMenuRef.current.contains(target)) {
        setActiveActionMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Redirection logic for detail view
  useEffect(() => {
    if (view === 'VIEW_EVALUATION' && !selectedEval) {
      navigate('EVALUATIONS');
    }
  }, [view, selectedEval]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-md border border-slate-100 p-2.5 rounded-xl shadow-xl animate-scale-in ring-1 ring-slate-100/50">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
          <div className="space-y-0.5">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color || entry.fill }}></div>
                <span className="text-[11px] font-bold text-slate-600">{entry.name}:</span>
                <span className="text-[11px] font-black text-[#9d69a3] ml-auto">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  const ScoreBar = ({ score }: { score: number }) => (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex items-center justify-between text-[11px] font-bold">
        <span className="text-slate-400">{score}%</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-50">
        <div className={`h-full rounded-full transition-all duration-1000 ease-out ${score > 85 ? 'bg-gradient-to-r from-[#69d3c2] to-[#9d69a3]' : score > 70 ? 'bg-gradient-to-r from-teal-300 to-teal-500' : 'bg-gradient-to-r from-orange-300 to-orange-500'}`} style={{ width: `${score}%` }} />
      </div>
    </div>
  );

  const Header = () => (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 h-16 flex items-center px-4 sm:px-8 justify-between shadow-sm">
        <div className="flex items-center gap-4 lg:gap-14">
          <button className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Logo onClick={() => navigate('DASHBOARD')} className="cursor-pointer" />
          <nav className="hidden md:flex items-center gap-4 lg:gap-10">
            {[
              { name: 'Dashboard', view: 'DASHBOARD' },
              { name: 'My evaluations', view: 'EVALUATIONS' },
              { name: 'AI use-case discovery', view: 'USE_CASE_DISCOVERY', dropdown: true }
            ].map((item) => (
              <div key={item.name} className="relative group h-16 flex items-center">
                <button onClick={() => navigate(item.view as ViewState)} className={`flex items-center gap-1.5 text-sm font-bold transition-all duration-300 py-2 px-3 rounded-xl ${activeTab === item.name ? 'text-[#9d69a3] bg-purple-50/50' : 'text-slate-500 hover:text-[#9d69a3] hover:bg-slate-50'}`}>
                  {item.name}
                  {item.dropdown && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />}
                </button>
                {item.dropdown && (
                  <div className="absolute top-[85%] left-0 w-64 bg-white shadow-2xl rounded-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-3 z-[60] origin-top-left transform scale-95 group-hover:scale-100">
                    <button onClick={() => { setDiscoveryMode('DOMAIN'); navigate('USE_CASE_DISCOVERY') }} className="w-full text-left px-5 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-[#9d69a3] transition-colors flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 shadow-sm"><Layers size={18} /></div>
                      Domain Focus
                    </button>
                    <button onClick={() => { setDiscoveryMode('COMPANY'); navigate('USE_CASE_DISCOVERY') }} className="w-full text-left px-5 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-[#9d69a3] transition-colors flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-500 shadow-sm"><Settings size={18} /></div>
                      Company Focus
                    </button>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 relative">
          <button className="hidden sm:flex p-2.5 text-slate-400 hover:text-[#9d69a3] hover:bg-slate-50 rounded-full transition-all"><Bell size={20} /></button>
          <button className="hidden sm:flex p-2.5 text-slate-400 hover:text-[#9d69a3] hover:bg-slate-50 rounded-full transition-all"><Headphones size={20} /></button>
          
          <div className="relative" ref={userContainerRef}>
            <div className="flex items-center gap-2 group cursor-pointer p-1.5 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-gray-100" onClick={() => setUserDropdownOpen(!userDropdownOpen)}>
              <div className="h-9 w-9 rounded-xl bg-gradient-to-r from-[#9d69a3] to-[#69d3c2] text-white flex items-center justify-center font-bold text-sm shadow-lg group-hover:scale-110 transition-transform">
                {userName.charAt(0)}
              </div>
              <ChevronDown size={14} className={`text-slate-400 transition-transform duration-300 ${userDropdownOpen ? 'rotate-180' : ''}`} />
            </div>
            {userDropdownOpen && (
              <div 
                className="absolute top-[110%] right-0 w-64 bg-white shadow-2xl rounded-[1.5rem] border border-gray-100 py-3 z-[70] animate-scale-in origin-top-right overflow-hidden"
              >
                <div className="px-5 py-4 bg-slate-50/50 border-b border-gray-100 mb-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Signed in as</p>
                  <p className="text-sm font-bold text-slate-800 truncate">{userName}</p>
                  <p className="text-xs text-slate-500 font-medium truncate">{userEmail}</p>
                </div>
                <button className="w-full flex items-center gap-3 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-[#9d69a3] transition-colors"><User size={18} />My Profile</button>
                <button className="w-full flex items-center gap-3 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-[#9d69a3] transition-colors"><Settings size={18} />Account Settings</button>
                <div className="border-t border-gray-100 my-2"></div>
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-5 py-3 text-sm font-bold text-red-500 hover:bg-red-50 transition-colors"><LogOut size={18} />Sign Out</button>
              </div>
            )}
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden animate-fade-in">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="absolute top-0 left-0 w-[280px] h-full bg-white shadow-2xl animate-fade-right overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <Logo />
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-400 hover:text-slate-600"><X size={20}/></button>
            </div>
            <div className="p-4 space-y-2">
              {[
                { name: 'Dashboard', view: 'DASHBOARD', icon: <LayoutDashboard size={20}/> },
                { name: 'My evaluations', view: 'EVALUATIONS', icon: <FileText size={20}/> },
                { name: 'AI use-case discovery', view: 'USE_CASE_DISCOVERY', icon: <Search size={20}/> }
              ].map((item) => (
                <button 
                  key={item.name}
                  onClick={() => navigate(item.view as ViewState)}
                  className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === item.name ? 'text-[#9d69a3] bg-purple-50' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  {item.icon}
                  {item.name}
                </button>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 w-full p-6 border-t border-gray-100 bg-slate-50/50">
               <div className="flex items-center gap-4 mb-6">
                 <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-[#9d69a3] to-[#69d3c2] text-white flex items-center justify-center font-bold">
                   {userName.charAt(0)}
                 </div>
                 <div className="truncate">
                   <p className="text-sm font-bold text-slate-800">{userName}</p>
                   <p className="text-xs text-slate-500 truncate">{userEmail}</p>
                 </div>
               </div>
               <button onClick={handleLogout} className="w-full flex items-center gap-3 px-5 py-4 rounded-xl text-sm font-bold text-red-500 hover:bg-red-100/50 transition-colors">
                 <LogOut size={18}/>
                 Sign Out
               </button>
            </div>
          </div>
        </div>
      )}
    </>
  );

  const renderAuth = () => (
    <div className="min-h-screen flex bg-white animate-fade-in relative overflow-hidden">
      <div className="fixed bottom-6 right-6 sm:bottom-auto sm:top-8 sm:right-8 z-50">
        <button className="flex items-center gap-2 text-[#9d69a3] hover:text-[#8a5b8f] text-sm font-bold transition-all hover:scale-105 active:scale-95 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full shadow-lg border border-purple-50">
          <Headphones size={18} />
          <span>Help & Support</span>
        </button>
      </div>

      <div className="hidden lg:flex flex-1 flex-col p-16 bg-white border-r border-gray-50 overflow-y-auto">
        <Logo className="mb-20" />
        <div className="max-w-md animate-fade-up">
          <h1 className="text-6xl font-extrabold font-outfit text-slate-900 mb-6 leading-tight">Avagama.ai</h1>
          <h2 className="text-3xl font-semibold mb-8">
            <span className="text-[#9d69a3]">AI-powered process evaluation</span><br />
            <span className="text-[#69d3c2]">for your enterprise</span>
          </h2>
          <p className="text-slate-500 mb-12 text-lg leading-relaxed">
            Helps enterprises evaluate and prioritize business processes using
            AI-driven insights, risk analysis and intelligent decision making.
          </p>
          <div className="space-y-8">
            {[
              { icon: <Layers size={22} />, label: "AI-Powered process evaluation" },
              { icon: <Clock size={22} />, label: "Automation & readiness scoring" },
              { icon: <ShieldCheck size={22} />, label: "Enterprise-grade security" }
            ].map((item, i) => (
              <div key={i} className={`flex items-center gap-5 animate-fade-up group`} style={{ animationDelay: `${(i + 2) * 100}ms` }}>
                <div className="w-12 h-12 flex items-center justify-center bg-[#9d69a3] rounded-xl text-white shadow-xl shadow-[#9d69a3]/20 transition-all group-hover:scale-110 group-hover:rotate-3">
                  {item.icon}
                </div>
                <span className="font-semibold text-slate-700 text-lg">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 bg-slate-50/40 relative">
        <div className="w-full max-w-md bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-2xl shadow-slate-200/60 animate-scale-in border border-white/50 relative z-10">
          <Logo className="lg:hidden mb-12 justify-center" />
          <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-12">
            <button onClick={() => setAuthMode('SIGN_IN')} className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${authMode === 'SIGN_IN' ? 'bg-white text-[#9d69a3] shadow-md transform scale-100' : 'text-slate-500 hover:text-slate-700'}`}>Sign in</button>
            <button onClick={() => setAuthMode('SIGN_UP')} className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${authMode === 'SIGN_UP' ? 'bg-white text-[#9d69a3] shadow-md transform scale-100' : 'text-slate-500 hover:text-slate-700'}`}>Sign up</button>
          </div>
          <div className="min-h-[420px] flex flex-col">
            {authMode === 'SIGN_IN' ? (
              <div className="animate-fade-up">
                <h3 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight">Welcome back!</h3>
                <p className="text-slate-500 mb-10 text-base">Sign in with your Avagama.ai account</p>
                <div className="space-y-6">
                  <Input label="Email address" placeholder="you@company.com" defaultValue="karthik.r@avaali.com" onChange={(e) => setFormEmail(e.target.value)} />
                  <div>
                    <Input 
                      label="Password" 
                      type={showPassword ? "text" : "password"} 
                      placeholder="********" 
                      defaultValue="password123"
                      icon={showPassword ? <EyeOff size={20} className="cursor-pointer" onClick={() => setShowPassword(false)} /> : <Eye size={20} className="cursor-pointer" onClick={() => setShowPassword(true)} />}
                    />
                    <div className="mt-2 flex justify-end">
                      <button className="text-[#9d69a3] text-sm font-bold hover:underline transition-all">Forget Password?</button>
                    </div>
                  </div>
                  <Button fullWidth size="lg" className="mt-6 py-4 rounded-xl text-lg font-black shadow-lg shadow-[#9d69a3]/30" onClick={handleAuthAction}>Access Workspace</Button>
                </div>
              </div>
            ) : (
              <div className="animate-fade-up">
                <h3 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight">Get started!</h3>
                <p className="text-slate-500 mb-10 text-base">Create your enterprise account</p>
                <div className="space-y-5">
                  <Input label="Full Name" placeholder="e.g. Karthik R" value={formName} onChange={(e) => setFormName(e.target.value)} />
                  <Input label="Company Name" placeholder="e.g. Avaali Solutions" />
                  <Input label="Work Email" placeholder="you@company.com" value={formEmail} onChange={(e) => setFormEmail(e.target.value)} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Password" type="password" placeholder="********" />
                    <Input label="Confirm" type="password" placeholder="********" />
                  </div>
                  <Button fullWidth size="lg" className="mt-8 py-4 rounded-xl text-lg font-black shadow-lg shadow-[#9d69a3]/30" onClick={handleAuthAction}>Create Account</Button>
                </div>
              </div>
            )}
          </div>
        </div>
        <p className="mt-12 text-slate-400 text-[10px] font-black tracking-[0.2em] uppercase">Powered by <span className="text-[#9d69a3]">Avaali</span> | © 2026</p>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Header />
      <main className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto w-full flex-1 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Enterprise Overview</h2>
          <div className="relative" ref={activityDropdownRef}>
            <div className="flex bg-white border border-gray-100 rounded-xl p-1 shadow-sm w-full sm:w-auto overflow-visible">
              <button 
                onClick={() => setActivityDropdownOpen(!activityDropdownOpen)}
                className="whitespace-nowrap flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
              >
                <Clock size={16} />Activity: Last {activityRange}<ChevronDown size={14} className={`transition-transform duration-300 ${activityDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {activityDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-2xl py-2 z-[120] animate-scale-in origin-top-right">
                {['30 days', '60 days', '90 days'].map((range) => (
                  <button 
                    key={range}
                    onClick={() => { setActivityRange(range); setActivityDropdownOpen(false); }}
                    className={`w-full text-left px-5 py-2.5 text-xs font-bold hover:bg-purple-50 transition-colors ${activityRange === range ? 'text-[#9d69a3]' : 'text-slate-600'}`}
                  >
                    Last {range}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={`bg-white border border-[#9d69a3]/10 rounded-3xl p-8 sm:p-12 mb-12 relative shadow-2xl shadow-[#9d69a3]/5 animate-fade-up transition-all ${discoveryDropdownOpen ? 'z-[60]' : 'z-10'}`}>
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
             <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#9d69a3]/20 to-transparent rounded-full blur-[100px] -mr-48 -mt-48"></div>
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl sm:text-4xl font-black text-slate-800 mb-4 font-outfit">
              Hello <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9d69a3] to-[#69d3c2]">{userName.split(' ')[0]}</span>, ready to automate?
            </h3>
            <p className="text-slate-500 mb-10 max-w-2xl text-lg sm:text-xl font-medium leading-relaxed">
              Explore your process landscape and uncover high-impact AI automation opportunities with predictive scoring.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Button onClick={() => navigate('NEW_EVALUATION')} className="flex items-center gap-2 px-10 py-4 text-lg font-black hover:scale-105 transition-transform shadow-xl shadow-[#9d69a3]/20 rounded-2xl">
                <Plus size={20} />Evaluate Process
              </Button>
              <div className="relative" ref={discoveryDropdownRef}>
                <Button 
                  variant="outline" 
                  className={`flex items-center justify-center gap-2 pr-3 py-4 px-8 text-lg font-black w-full sm:w-auto hover:bg-purple-50 hover:border-[#9d69a3]/30 transition-all rounded-2xl ${discoveryDropdownOpen ? 'border-[#9d69a3] bg-purple-50' : ''}`}
                  onClick={() => setDiscoveryDropdownOpen(!discoveryDropdownOpen)}
                >
                  Discover Use Cases<ChevronDown size={22} className={`transition-transform duration-300 ${discoveryDropdownOpen ? 'rotate-180' : ''}`} />
                </Button>
                {discoveryDropdownOpen && (
                  <div className="absolute top-full left-0 mt-4 w-64 bg-white border border-slate-100 rounded-2xl shadow-2xl py-3 z-[150] animate-scale-in origin-top">
                    <button onClick={() => { setDiscoveryMode('DOMAIN'); navigate('USE_CASE_DISCOVERY') }} className="w-full text-left px-5 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-[#9d69a3] flex items-center gap-3">
                       <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-500 shadow-sm"><Layers size={16} /></div>Domain Focus
                    </button>
                    <button onClick={() => { setDiscoveryMode('COMPANY'); navigate('USE_CASE_DISCOVERY') }} className="w-full text-left px-5 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-[#9d69a3] flex items-center gap-3">
                       <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-500 shadow-sm"><Settings size={16} /></div>Company Focus
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {[
            { label: 'Completed Evaluations', value: '102', trend: '+12.5%', icon: <FileText size={22} />, iconBg: 'bg-[#9d69a3]/10', color: 'text-[#9d69a3]' },
            { label: 'Avg. Automation Score', value: '82%', trend: '+1.5%', icon: <Settings size={22} />, iconBg: 'bg-[#9d69a3]/10', color: 'text-[#9d69a3]' },
            { label: 'Domain Use Cases', value: '128', trend: '-2.0%', icon: <Search size={22} />, iconBg: 'bg-[#69d3c2]/10', color: 'text-[#69d3c2]', negative: true },
            { label: 'Company Use Cases', value: '256', trend: '+16.2%', icon: <Layers size={22} />, iconBg: 'bg-[#69d3c2]/10', color: 'text-[#69d3c2]' },
          ].map((kpi, idx) => (
            <div key={idx} className={`bg-white p-8 rounded-[2rem] border border-gray-50 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-up stagger-${idx+1}`}>
              <div className="flex justify-between items-start mb-6">
                <span className="text-slate-400 text-xs font-black uppercase tracking-widest">{kpi.label}</span>
                <div className={`w-12 h-12 rounded-2xl ${kpi.iconBg} ${kpi.color} flex items-center justify-center transition-transform hover:rotate-12 shadow-sm`}>{kpi.icon}</div>
              </div>
              <div className="flex items-baseline gap-1 mb-3"><span className="text-4xl font-black text-slate-800 tracking-tight">{kpi.value}</span></div>
              <div className={`text-sm font-black flex items-center gap-1 ${kpi.negative ? 'text-orange-500' : 'text-green-500'}`}>
                {kpi.negative ? <ChevronDown size={16} /> : <ChevronUp size={16} />}{kpi.trend} <span className="text-slate-400 font-bold ml-1 text-[10px] uppercase">/mo</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm animate-fade-up stagger-3">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
              <h4 className="font-black text-slate-800 text-lg">Predictive Trends</h4>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest"><div className="w-3 h-3 rounded-full bg-[#69d3c2]"></div>Completed</div>
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest"><div className="w-3 h-3 rounded-full bg-[#9d69a3]"></div>Readiness</div>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={TREND_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                  <XAxis dataKey="name" stroke="#cbd5e1" fontSize={10} fontWeight="900" tickLine={false} axisLine={false} dy={15} />
                  <YAxis stroke="#cbd5e1" fontSize={10} fontWeight="900" tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#f1f5f9', strokeWidth: 2 }} />
                  <Line type="monotone" name="Completed" dataKey="completed" stroke="#69d3c2" strokeWidth={4} dot={{ r: 5, fill: '#69d3c2', strokeWidth: 3 }} activeDot={{ r: 8 }} animationDuration={1500} />
                  <Line type="monotone" name="Score" dataKey="score" stroke="#9d69a3" strokeWidth={4} dot={{ r: 5, fill: '#9d69a3', strokeWidth: 3 }} activeDot={{ r: 8 }} animationDuration={2000} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm animate-fade-up stagger-4">
            <h4 className="font-black text-slate-800 text-lg mb-10">Technology Mix</h4>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={TECH_DISTRIBUTION} layout="vertical" margin={{ left: 10, right: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f8fafc" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={11} fontWeight="800" tickLine={false} axisLine={false} width={140} />
                  <Tooltip cursor={{fill: '#f8fafc', radius: 10}} content={<CustomTooltip />} />
                  <Bar dataKey="useCases" radius={[0, 10, 10, 0]} barSize={28} animationDuration={1500} name="Use cases">
                    {TECH_DISTRIBUTION.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} className="transition-all hover:opacity-80" />))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  const renderEvaluations = () => (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Header />
      <main className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto w-full flex-1 animate-fade-in">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div><h2 className="text-3xl font-black text-slate-800 tracking-tight">Evaluations Repository</h2><p className="text-slate-400 font-semibold text-sm mt-1">Manage and compare your business process assessments</p></div>
          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <Button variant="outline" size="sm" className="flex items-center gap-2 flex-1 sm:flex-initial justify-center rounded-2xl font-bold py-3 hover:bg-white shadow-sm border-gray-100"><SlidersHorizontal size={18} />Compare <span className="bg-[#9d69a3] text-white px-2 py-0.5 rounded-lg text-[10px] ml-1 shadow-sm">0</span></Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2 flex-1 sm:flex-initial justify-center rounded-2xl font-bold py-3 hover:bg-white shadow-sm border-gray-100"><Download size={18} />Export</Button>
            <Button onClick={() => navigate('NEW_EVALUATION')} size="sm" className="flex items-center gap-2 flex-1 sm:flex-initial justify-center rounded-2xl font-black py-3 shadow-xl shadow-[#9d69a3]/25 px-8"><Plus size={18} />Evaluate Process</Button>
          </div>
        </div>
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-slate-200/30 animate-fade-up overflow-visible">
          <div className="table-container overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1200px]">
              <thead>
                <tr className="border-b border-gray-50 bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  <th className="px-8 py-6 w-12"><input type="checkbox" className="rounded-md border-gray-300 text-[#9d69a3] focus:ring-[#9d69a3]" /></th>
                  <th className="px-4 py-6">Process name & Timeline</th>
                  <th className="px-4 py-6 w-36">Automation Readiness</th>
                  <th className="px-4 py-6 w-36">Feasibility Score</th>
                  <th className="px-4 py-6 w-44">Fitment / Model</th>
                  <th className="px-4 py-6 text-left w-44">Outcome</th>
                  <th className="px-8 py-6 text-right w-24">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {evaluations.map((evalItem, idx) => (
                  <tr key={evalItem.id} className="hover:bg-slate-50/70 transition-all duration-300 group animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                    <td className="px-8 py-8"><input type="checkbox" className="rounded-md border-gray-300 text-[#9d69a3] focus:ring-[#9d69a3]" /></td>
                    <td className="px-4 py-8">
                      <div className="flex flex-col gap-1.5">
                        <span className="font-bold text-slate-800 group-hover:text-[#9d69a3] transition-colors cursor-pointer text-base tracking-tight" onClick={() => handleViewDetails(evalItem)}>{evalItem.name}</span>
                        <div className="text-slate-400 font-bold text-[10px] flex items-center gap-2 uppercase tracking-wider bg-white/50 px-2 py-1 rounded-lg w-fit border border-slate-50 shadow-sm"><Clock size={12} className="text-[#9d69a3]" /> {evalItem.createdOn}</div>
                      </div>
                    </td>
                    <td className="px-4 py-8 w-36">{evalItem.automationScore ? <ScoreBar score={evalItem.automationScore} /> : <div className="text-slate-300 font-black text-[10px] tracking-widest uppercase text-left w-full">Drafting...</div>}</td>
                    <td className="px-4 py-8 w-36">{evalItem.feasibilityScore ? <ScoreBar score={evalItem.feasibilityScore} /> : <div className="text-slate-300 font-black text-[10px] tracking-widest uppercase text-left w-full">Drafting...</div>}</td>
                    <td className="px-4 py-8 w-44">
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[9px] font-black text-[#9d69a3] bg-purple-50 px-2.5 py-1 rounded-xl border border-purple-100 uppercase tracking-tight shadow-sm">{evalItem.fitmentType}</span>
                        {evalItem.llmType !== '-' && evalItem.llmType !== 'Not Applicable' && (<span className="text-[9px] font-black text-[#69d3c2] bg-teal-50 px-2.5 py-1 rounded-xl border border-teal-100 uppercase tracking-tight shadow-sm">{evalItem.llmType}</span>)}
                      </div>
                    </td>
                    <td className="px-4 py-8 text-left w-44">
                      <div className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm inline-flex items-center justify-center min-w-[120px] border whitespace-nowrap ${evalItem.status === 'Completed' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>{evalItem.status}</div>
                    </td>
                    <td className="px-8 py-8 text-right w-24 relative">
                      <button 
                        onClick={() => setActiveActionMenuId(activeActionMenuId === evalItem.id ? null : evalItem.id)}
                        className={`p-3 hover:bg-white hover:text-[#9d69a3] hover:shadow-md rounded-2xl text-slate-300 transition-all active:scale-90 border border-transparent hover:border-gray-50 group/btn ${activeActionMenuId === evalItem.id ? 'text-[#9d69a3] bg-white shadow-md' : ''}`}
                      >
                        <MoreHorizontal size={20} className="group-hover/btn:scale-110 transition-transform" />
                      </button>
                      {activeActionMenuId === evalItem.id && (
                        <div 
                          ref={actionMenuRef}
                          className="absolute right-full top-1/2 -translate-y-1/2 mr-3 w-40 bg-white shadow-2xl rounded-2xl border border-gray-100 py-2 z-[60] animate-scale-in origin-right overflow-hidden"
                        >
                          <button 
                            onClick={() => handleViewDetails(evalItem)}
                            className="w-full flex items-center gap-3 px-5 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-[#9d69a3] transition-colors"
                          >
                            <Eye size={16} /> View Details
                          </button>
                          <div className="border-t border-gray-50 my-1"></div>
                          <button 
                            onClick={() => handleDeleteEvaluation(evalItem.id)}
                            className="w-full flex items-center gap-3 px-5 py-3 text-xs font-bold text-red-500 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={16} /> Delete Row
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="px-10 py-10 border-t border-gray-50 flex flex-col sm:flex-row items-center justify-between gap-8 bg-slate-50/30 overflow-visible relative">
            <div className="flex items-center gap-8">
              <div className="relative" ref={rowsDropdownRef}>
                <div 
                  onClick={() => setRowsPerPageOpen(!rowsPerPageOpen)}
                  className="flex items-center gap-4 bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-gray-100 hover:ring-2 hover:ring-purple-50 transition-all cursor-pointer"
                >
                  <span className="text-slate-400 font-bold text-xs whitespace-nowrap">Rows per sheet:</span>
                  <div className="flex items-center gap-2 font-black text-sm text-[#9d69a3]">
                    {rowsPerPage}
                    <ChevronDown size={14} className={`text-slate-300 transition-transform duration-300 ${rowsPerPageOpen ? 'rotate-180' : ''}`} />
                  </div>
                </div>
                {rowsPerPageOpen && (
                  <div className="absolute bottom-full left-0 mb-3 w-40 bg-white border border-slate-100 rounded-xl shadow-2xl py-2 z-[130] animate-scale-in origin-bottom">
                    {[10, 20, 50, 100].map((num) => (
                      <button 
                        key={num}
                        onClick={() => { setRowsPerPage(num); setRowsPerPageOpen(false); }}
                        className={`w-full text-left px-5 py-2.5 text-xs font-bold hover:bg-purple-50 transition-colors ${rowsPerPage === num ? 'text-[#9d69a3]' : 'text-slate-600'}`}
                      >
                        {num} rows
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] bg-white/50 px-5 py-2.5 rounded-2xl border border-white shadow-sm">Displaying 1-{Math.min(rowsPerPage, evaluations.length)} <span className="text-slate-300 mx-1">/</span> {evaluations.length} Results</div>
            </div>
            <div className="flex items-center gap-2">
              {[{ icon: <ChevronRight className="rotate-180 scale-x-125" />, label: 'First' }, { icon: <ChevronRight className="rotate-180" />, label: 'Prev' }, { icon: <ChevronRight />, label: 'Next' }, { icon: <ChevronRight className="scale-x-125" />, label: 'Last' }].map((btn, i) => (
                <button key={i} className="w-11 h-11 flex items-center justify-center bg-white border border-gray-100 hover:border-[#9d69a3] hover:text-[#9d69a3] rounded-2xl text-slate-400 transition-all shadow-sm active:scale-90" aria-label={btn.label}>{React.cloneElement(btn.icon as React.ReactElement<any>, { size: 20 })}</button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  const renderViewEvaluation = () => {
    if (!selectedEval) return null;

    return (
      <div className="flex flex-col min-h-screen bg-slate-50/50">
        <Header />
        <main className="p-4 sm:p-6 lg:p-10 max-w-6xl mx-auto w-full flex-1 animate-fade-in">
          <div className="flex items-center gap-4 mb-10">
            <button onClick={() => navigate('EVALUATIONS')} className="p-3 bg-white border border-gray-100 shadow-sm hover:shadow-md rounded-2xl text-slate-600 transition-all active:scale-90"><ChevronRight className="rotate-180" size={20} /></button>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Process Insight: <span className="text-[#9d69a3]">{selectedEval.name}</span></h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm animate-fade-up">
                <h3 className="text-lg font-black text-slate-800 mb-8 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-[#9d69a3]"><Activity size={18} /></div>
                  Decision Summary
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div className="flex flex-col gap-6">
                    <div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Automation Readiness</span>
                      <div className="flex items-center gap-4">
                        <div className="text-4xl font-black text-slate-800">{selectedEval.automationScore || '??'}%</div>
                        <div className="flex-1"><ScoreBar score={selectedEval.automationScore || 0} /></div>
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Feasibility Score</span>
                      <div className="flex items-center gap-4">
                        <div className="text-4xl font-black text-slate-800">{selectedEval.feasibilityScore || '??'}%</div>
                        <div className="flex-1"><ScoreBar score={selectedEval.feasibilityScore || 0} /></div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Strategic recommendation</span>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      Based on our AI analysis, this process shows high potential for <span className="text-[#9d69a3] font-bold">{selectedEval.fitmentType}</span> integration. We recommend immediate implementation of pilot models to validate efficiency gains.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm animate-fade-up stagger-1">
                <h3 className="text-lg font-black text-slate-800 mb-8 flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-[#69d3c2]"><Target size={18} /></div>
                   Technology Breakdown
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div className="p-5 rounded-3xl bg-slate-50/50 border border-slate-100 text-center">
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Architecture</div>
                    <div className="text-sm font-black text-slate-800">{selectedEval.fitmentType}</div>
                  </div>
                  <div className="p-5 rounded-3xl bg-slate-50/50 border border-slate-100 text-center">
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Model Layer</div>
                    <div className="text-sm font-black text-slate-800">{selectedEval.llmType}</div>
                  </div>
                  <div className="p-5 rounded-3xl bg-slate-50/50 border border-slate-100 text-center">
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Confidence</div>
                    <div className="text-sm font-black text-green-500">High (94%)</div>
                  </div>
                  <div className="p-5 rounded-3xl bg-slate-50/50 border border-slate-100 text-center">
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Impact</div>
                    <div className="text-sm font-black text-[#9d69a3]">Significant</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-gradient-to-br from-[#9d69a3] to-[#8a5b8f] p-10 rounded-[2.5rem] text-white shadow-xl shadow-[#9d69a3]/20 animate-fade-up stagger-2">
                <h3 className="text-lg font-black mb-6">Process Audit</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-black">1</div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-60">Created</p>
                      <p className="text-sm font-bold">{selectedEval.createdOn}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-black">2</div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-60">Status</p>
                      <p className="text-sm font-bold">{selectedEval.status}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-black">3</div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-60">Assigned To</p>
                      <p className="text-sm font-bold">Center of Excellence</p>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-10 bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-2xl font-black py-4">Download PDF Report</Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  const renderNewEvaluation = () => (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Header />
      <main className="p-4 sm:p-6 lg:p-10 max-w-5xl mx-auto w-full flex-1 animate-fade-in">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('EVALUATIONS')} className="p-4 bg-white border border-gray-100 shadow-sm hover:shadow-md rounded-2xl text-slate-600 transition-all active:scale-90"><ChevronRight className="rotate-180" size={24} /></button>
            <div><h2 className="text-2xl font-black text-slate-800 tracking-tight">Evaluate Process</h2><div className="flex items-center gap-2 bg-[#69d3c2]/10 px-3 py-1 rounded-full text-[10px] font-black text-[#69d3c2] border border-[#69d3c2]/20 uppercase mt-1 animate-pulse"><Star size={12} fill="currentColor" /> 16 / 100 System Confidence</div></div>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <Button variant="outline" className="flex-1 sm:flex-initial py-3 px-6 rounded-2xl font-bold shadow-sm">Save Draft</Button>
            <Button className="flex-1 sm:flex-initial py-3 px-10 rounded-2xl font-black shadow-xl shadow-[#9d69a3]/20">Analyze Process</Button>
          </div>
        </div>
        <div className="bg-white rounded-[2.5rem] border border-gray-50 shadow-2xl shadow-slate-200/40 p-8 sm:p-12 animate-fade-up">
          <div className="space-y-12">
            <Input label="Process Designation" placeholder="e.g. Q3 Financial Audit Automation" className="text-lg font-bold" />
            <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Executive Summary</label><textarea rows={6} className="w-full px-6 py-5 bg-slate-50/50 border border-gray-100 rounded-3xl focus:ring-4 focus:ring-[#9d69a3]/5 focus:border-[#9d69a3] outline-none transition-all placeholder:text-gray-400 text-slate-700 font-medium text-base resize-none" placeholder="Provide a high-level overview of the workflow and current challenges..." /></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="border-2 border-dashed border-gray-100 rounded-[2rem] p-12 flex flex-col items-center justify-center bg-slate-50/30 group hover:border-[#9d69a3]/30 transition-all cursor-pointer relative overflow-hidden"><div className="w-20 h-20 bg-white shadow-xl shadow-[#9d69a3]/5 text-[#9d69a3] rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Upload size={36} /></div><span className="font-black text-slate-800 text-center text-lg">Upload SOP Data</span><span className="text-slate-400 text-xs font-bold mt-2 uppercase tracking-widest">PDF, DOCX, XLSX (MAX 25MB)</span><input type="file" className="absolute inset-0 opacity-0 cursor-pointer" /></div>
              <div className="space-y-8">
                <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Throughput (Transitions/Mo)</label><Input placeholder="5,000" type="number" /></div>
                <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Complexity Level</label><div className="px-2"><input type="range" className="w-full accent-[#9d69a3] h-2 bg-slate-100 rounded-full appearance-none cursor-pointer" /><div className="flex justify-between text-[10px] font-black text-slate-400 mt-4 uppercase tracking-[0.1em]"><span className="bg-white px-2 py-1 rounded shadow-sm border border-gray-50">Standard / RPA</span><span className="bg-white px-2 py-1 rounded shadow-sm border border-gray-50">Cognitive / AI</span></div></div></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  const renderUseCaseDiscovery = () => (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Header />
      <main className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto w-full flex-1 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          <div><h2 className="text-3xl font-black text-slate-800 tracking-tight">AI Opportunity Discovery</h2><p className="text-slate-400 font-semibold text-sm mt-1">Harness domain insights to reveal potential automation paths</p></div>
          <Button variant="outline" className="rounded-2xl font-bold px-8 py-3.5 shadow-sm border-gray-100 hover:bg-white"><Download size={20} className="mr-2"/> Export AI Insights</Button>
        </div>
        
        <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-slate-200/40 mb-10 animate-fade-up">
          <div className="flex flex-col lg:flex-row gap-8 items-end">
            {discoveryMode === 'DOMAIN' ? (
              <>
                <div className="flex-1 w-full"><Input label="Business Domain" placeholder="e.g. Finance, Supply Chain" /></div>
                <div className="flex-1 w-full"><Input label="Target Persona" placeholder="e.g. Logistics Manager" /></div>
                <div className="lg:flex-[1.5] w-full"><Input label="Desired Outcome" placeholder="e.g. Reduce operational overhead" /></div>
              </>
            ) : (
              <>
                <div className="flex-1 w-full"><Input label="Enterprise Name" placeholder="e.g. Avaali Solutions" defaultValue="Avaali Solutions" /></div>
                <div className="flex-1 w-full"><Input label="Industry Vertical" placeholder="e.g. IT Services, Retail" /></div>
                <div className="lg:flex-[1.5] w-full"><Input label="Strategic Goal" placeholder="e.g. Digital Transformation, Cost Saving" /></div>
              </>
            )}
            <Button size="lg" className="px-12 py-4 h-[56px] rounded-2xl font-black shadow-xl shadow-[#9d69a3]/25 w-full lg:w-auto">Search AI Use Cases</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MOCK_USE_CASES.map((uc, i) => (
            <div key={uc.id} className="bg-white p-8 sm:p-10 rounded-[2rem] border border-gray-50 shadow-sm hover:shadow-2xl transition-all group animate-fade-up" style={{ animationDelay: `${i*100}ms` }}>
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-2 text-[10px] font-black text-[#9d69a3] bg-purple-50 px-4 py-2 rounded-xl uppercase tracking-widest border border-purple-100 shadow-sm">{uc.domain}</div>
                <div className="flex items-center gap-2 text-orange-400 font-black text-base bg-orange-50 px-3 py-1.5 rounded-xl shadow-sm border border-orange-100"><Star size={18} fill="currentColor" /> {uc.rating}.0</div>
              </div>
              <h4 className="text-2xl font-black text-slate-800 mb-5 group-hover:text-[#9d69a3] transition-colors leading-tight">{uc.title}</h4>
              <p className="text-slate-500 text-base font-medium leading-relaxed line-clamp-4 mb-10">{uc.details}</p>
              <Button variant="outline" className="rounded-2xl font-black w-full py-4 hover:bg-slate-50 border-gray-100 shadow-sm transition-all group-hover:border-[#9d69a3]/20">Explore Architecture</Button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );

  switch (view) {
    case 'AUTH': return renderAuth();
    case 'DASHBOARD': return renderDashboard();
    case 'EVALUATIONS': return renderEvaluations();
    case 'NEW_EVALUATION': return renderNewEvaluation();
    case 'USE_CASE_DISCOVERY': return renderUseCaseDiscovery();
    case 'VIEW_EVALUATION': return renderViewEvaluation();
    default: return renderAuth();
  }
};

export default App;
