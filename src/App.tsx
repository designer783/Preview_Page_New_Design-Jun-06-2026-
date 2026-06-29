import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  ShieldCheck,
  Check,
  Car,
  Clock,
  Download,
  AlertCircle,
  Eye,
  BadgeCheck,
  FileText,
  Lock,
  Compass,
  Sparkles,
  Info,
  Gauge,
  Tag,
  DollarSign,
  Wrench,
  MapPin,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

import { PLANS, WE_CHECK_FOR, CAR_SPECS } from './data';
import ReviewSlider from './components/ReviewSlider';
import SpecsGrid from './components/SpecsGrid';
import RecordsCheckList from './components/RecordsCheckList';
import WindowStickerModal from './components/WindowStickerModal';
import SampleReportModal from './components/SampleReportModal';
import CheckoutModal from './components/CheckoutModal';

// Import our beautifully generated Subaru Forester image
// @ts-ignore
import subaruImg from './assets/images/subaru_forester_2012_1782477749190.jpg';

export default function App() {
  // State management
  const [selectedRole, setSelectedRole] = useState<'Buyer' | 'Seller' | 'Owner' | 'Just Checking'>('Buyer');
  const [isEditingRole, setIsEditingRole] = useState(false);
  const [savedToGarage, setSavedToGarage] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<'single' | 'four' | 'five'>('five');
  const [includeSticker, setIncludeSticker] = useState(false);
  const [isSpecsExpanded, setIsSpecsExpanded] = useState(false);
  const [isSalesRecordExpanded, setIsSalesRecordExpanded] = useState(false);
  const [showFloatingNav, setShowFloatingNav] = useState(true);

  // Monitor scroll to hide bottom floating nav bar when plans/pricing section is in view or past
  useEffect(() => {
    const handleScroll = () => {
      const pricingSection = document.getElementById('plans-selection-section');
      if (!pricingSection) return;

      const rect = pricingSection.getBoundingClientRect();
      // If the top of the pricing section is within or above the viewport fold, hide the floating nav
      if (rect.top < window.innerHeight - 80) {
        setShowFloatingNav(false);
      } else {
        setShowFloatingNav(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once initially to check state
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Modals & loaders
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [stickerModalOpen, setStickerModalOpen] = useState(false);
  const [sampleReportModalOpen, setSampleReportModalOpen] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-hide toast messages
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleRoleChange = (role: 'Buyer' | 'Seller' | 'Owner' | 'Just Checking') => {
    setSelectedRole(role);
    setIsEditingRole(false);
  };

  const handleSaveToGarage = () => {
    setSavedToGarage(!savedToGarage);
    setToastMessage(!savedToGarage ? '❤️ Added to Garage! Check status anytime.' : 'Removed from Garage.');
  };

  const handlePurchaseSuccess = () => {
    setIsUnlocked(true);
    setToastMessage('🎉 Payment Authorized! 38 vehicle logs have been unlocked.');
    // Smooth scroll up or direct attention to sample report
    setTimeout(() => {
      setSampleReportModalOpen(true);
    }, 500);
  };

  const handleRevealRecordsClick = () => {
    // Smooth scroll to the plan selection section
    const element = document.getElementById('plans-selection-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const selectedPlan = PLANS.find((p) => p.id === selectedPlanId) || PLANS[2];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900 pb-12 antialiased">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-5 left-1/2 transform -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold border border-slate-700 font-sans"
          >
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-6 sm:space-y-8">
        
        {/* 2-Column Responsive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          
          {/* LEFT/MAIN COLUMN (Takes up 2 units of grid) */}
          <main className="lg:col-span-2 space-y-6 sm:space-y-8">
            
            {/* Top Header Block */}
            <header id="main-header" className="space-y-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold tracking-tight text-slate-900 leading-tight">
                  Your Car Records Have Been Found
                </h1>
              </div>

              {/* I AM A Row selector - Inline and clean, no enclosing box container */}
              <div id="role-selection-section" className="flex flex-col sm:flex-row sm:items-center gap-3">
                <span className="text-[10px] sm:text-xs font-sans font-bold text-slate-500 uppercase tracking-wider">
                  I am a
                </span>
                {!isEditingRole ? (
                  <div className="flex items-center gap-3">
                    <span className="py-1.5 px-3.5 text-xs font-sans font-semibold rounded-lg bg-slate-900 border border-slate-900 text-white shadow-xs">
                      {selectedRole}
                    </span>
                    <button
                      type="button"
                      id="role-change-btn"
                      onClick={() => setIsEditingRole(true)}
                      className="py-1.5 px-2 text-xs font-sans font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5 animate-fadeIn">
                    {(['Buyer', 'Seller', 'Owner', 'Just Checking'] as const).map((role) => (
                      <button
                        key={role}
                        id={`role-btn-${role.toLowerCase().replace(' ', '-')}`}
                        onClick={() => handleRoleChange(role)}
                        className={`py-1.5 px-3.5 text-xs font-sans font-semibold rounded-lg transition-all duration-200 cursor-pointer border ${
                          selectedRole === role
                            ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </header>

            {/* Green Notification banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-50/75 border border-emerald-150 rounded-2xl p-4 sm:p-5 flex items-start gap-3 sm:gap-4 shadow-3xs"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-500/10 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">
                  We have found 38 historical records for this vehicle
                </h3>
                <p className="text-[11px] sm:text-sm text-slate-600 leading-relaxed">
                  These include ownership history, Salvage records, Accident History, and other <strong className="text-emerald-700 font-bold">60+ problem checks</strong>.
                </p>
              </div>
            </motion.div>
     
            {/* Mobile-only Concise Vehicle Brand & Specs Block */}
            <div className="lg:hidden space-y-3 mt-1">
              {/* Concise Brand and Save to Garage with very soft, elegant pastel colors */}
              <div className="bg-gradient-to-r from-blue-50/50 to-indigo-50/40 border border-blue-100/60 rounded-xl p-3 flex items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex-shrink-0 bg-white border border-blue-100/80 p-1.5 rounded-lg flex flex-col items-center justify-center w-9 h-9">
                    <span className="text-[6px] text-blue-800 leading-none">★★★</span>
                    <span className="text-[8px] font-black tracking-wider text-blue-950 leading-none mt-0.5">SUBARU</span>
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display font-semibold text-slate-955 text-xs sm:text-sm leading-tight truncate">
                      2012 Subaru Forester
                    </h2>
                    <p className="text-[10px] text-slate-500 font-mono tracking-wide truncate">
                      JF2SHABC6CH402568
                    </p>
                  </div>
                </div>
                
                <button
                  id="mobile-save-to-garage-btn"
                  onClick={handleSaveToGarage}
                  className={`py-1.5 px-3 rounded-lg font-sans font-bold text-xs transition-all duration-200 cursor-pointer flex items-center gap-1.5 border flex-shrink-0 ${
                    savedToGarage
                      ? 'bg-rose-50 text-rose-600 border-rose-100'
                      : 'bg-white hover:bg-slate-50 text-blue-600 border-blue-100 hover:text-blue-700'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${savedToGarage ? 'fill-current text-rose-600' : 'text-blue-500'}`} />
                  <span>{savedToGarage ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              {/* Collapsible Mobile Specs Container */}
              <div className="space-y-2">
                <button
                  type="button"
                  id="mobile-specs-toggle-btn"
                  onClick={() => setIsSpecsExpanded(!isSpecsExpanded)}
                  className="w-full flex items-center justify-between p-3 bg-slate-50 border border-slate-150 rounded-xl hover:bg-slate-100/70 transition-all duration-200 cursor-pointer shadow-3xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-sans font-bold text-slate-700">Vehicle Specifications</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    {isSpecsExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isSpecsExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1">
                        <div id="mobile-car-specs" className="bg-slate-50/50 border border-slate-150 rounded-2xl p-5 shadow-3xs">
                          <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                            {CAR_SPECS.map((spec) => (
                              <div key={spec.label} className="flex flex-col border-b border-slate-100 pb-1.5">
                                <span className="text-[10px] sm:text-xs text-slate-400 font-sans tracking-wide uppercase">
                                  {spec.label}
                                </span>
                                <span className="text-sm sm:text-base text-slate-800 font-mono font-semibold mt-0.5">
                                  {spec.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            
            {/* Mobile-only Collapsible Sale Records block */}
            <div className="block md:hidden space-y-2">
              <button
                type="button"
                id="mobile-sales-record-toggle-btn"
                onClick={() => setIsSalesRecordExpanded(!isSalesRecordExpanded)}
                className="w-full flex items-center justify-between p-3.5 bg-red-50/90 border border-red-200/80 rounded-xl hover:bg-red-100/60 transition-all duration-200 cursor-pointer shadow-3xs"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-sans font-bold text-red-950">Sale Records Found</span>
                </div>
                <div className="text-red-600">
                  {isSalesRecordExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isSalesRecordExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div id="vehicle-details-card-mobile" className="bg-white border border-slate-150 rounded-xl overflow-hidden shadow-xs">
                      {/* Automobile image */}
                      <div className="relative min-h-[180px] bg-slate-100 overflow-hidden group">
                        <img
                          src={subaruImg}
                          alt="2012 Subaru Forester crossover SUV parked in a lot"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] sm:text-[10px] font-bold font-mono py-1 px-2 rounded-full uppercase tracking-widest flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Verified Photo
                        </div>
                      </div>

                      {/* Summary Details and Specs */}
                      <div className="p-4 space-y-3">
                        <div className="space-y-1">
                          <p className="text-xs text-slate-600 leading-relaxed font-sans">
                            Previously listed for sale online. Get the full vehicle report to unlock historical milestones and structural scans.
                          </p>
                        </div>

                        {/* Specification List Grid */}
                        <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-slate-100 pt-3 text-[11px] sm:text-xs">
                          <div className="flex items-start gap-2">
                            <Gauge className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="text-gray-400 block font-sans text-[10px] leading-none">Odometer</span>
                              <strong className="text-slate-800 font-mono text-xs block mt-1">
                                6,991 mi | 11,251 km
                              </strong>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-2">
                            <Tag className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="text-gray-400 block font-sans text-[10px] leading-none">Sales type</span>
                              <strong className="text-slate-800 font-sans block mt-1 text-[11px] leading-tight font-semibold">
                                Dealer - Joe & J Assoc
                              </strong>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <DollarSign className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="text-gray-400 block font-sans text-[10px] leading-none">Buy Now Price</span>
                              <strong className="text-slate-800 font-mono text-xs block mt-1">
                                $15,000
                              </strong>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <Wrench className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="text-gray-400 block font-sans text-[10px] leading-none">Primary Damage</span>
                              <strong className="text-slate-800 font-sans block mt-1 font-semibold">
                                Mechanical
                              </strong>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <FileText className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="text-gray-400 block font-sans text-[10px] leading-none">Sale Document</span>
                              <strong className="text-slate-800 font-sans block mt-1 font-semibold">
                                Pennsylvania
                              </strong>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="text-gray-400 block font-sans text-[10px] leading-none">City</span>
                              <strong className="text-slate-800 font-sans block mt-1 font-semibold">
                                Somerville (NJ)
                              </strong>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Vehicle Details Card (Desktop) */}
            <div id="vehicle-details-card" className="hidden md:block bg-white border border-slate-150 rounded-xl sm:rounded-2xl overflow-hidden shadow-xs">
              <div className="grid grid-cols-1 md:grid-cols-5 items-stretch">
                
                {/* 2/5 Column: Automobile image */}
                <div className="md:col-span-2 relative min-h-[180px] sm:min-h-[220px] bg-slate-100 overflow-hidden group">
                  <img
                    src={subaruImg}
                    alt="2012 Subaru Forester crossover SUV parked in a lot"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle live tag */}
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] sm:text-[10px] font-bold font-mono py-1 px-2 rounded-full uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Verified Photo
                  </div>
                </div>

                {/* 3/5 Column: Summary Details and Specs */}
                <div className="md:col-span-3 p-4 sm:p-5 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-600 leading-relaxed font-sans">
                      Previously listed for sale online. Get the full vehicle report to unlock historical milestones and structural scans.
                    </p>
                  </div>

                  {/* Specification List Grid - Re-styled for dense readability with beautiful Lucide icons */}
                  <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-slate-100 pt-3 text-[11px] sm:text-xs">
                    <div className="flex items-start gap-2">
                      <Gauge className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-gray-400 block font-sans text-[10px] leading-none">Odometer</span>
                        <strong className="text-slate-800 font-mono text-xs block mt-1">
                          6,991 mi | 11,251 km
                        </strong>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <Tag className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-gray-400 block font-sans text-[10px] leading-none">Sales type</span>
                        <strong className="text-slate-800 font-sans block mt-1 text-[11px] leading-tight font-semibold">
                          Dealer - Joe & J Assoc
                        </strong>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <DollarSign className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-gray-400 block font-sans text-[10px] leading-none">Buy Now Price</span>
                        <strong className="text-slate-800 font-mono text-xs block mt-1">
                          $15,000
                        </strong>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Wrench className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-gray-400 block font-sans text-[10px] leading-none">Primary Damage</span>
                        <strong className="text-slate-800 font-sans block mt-1 font-semibold">
                          Mechanical
                        </strong>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <FileText className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-gray-400 block font-sans text-[10px] leading-none">Sale Document</span>
                        <strong className="text-slate-800 font-sans block mt-1 font-semibold">
                          Pennsylvania
                        </strong>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-gray-400 block font-sans text-[10px] leading-none">City</span>
                        <strong className="text-slate-800 font-sans block mt-1 font-semibold">
                          Somerville (NJ)
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Section: Reveal the Past. Pick Your Plan. (NOW PLACED IN THE FIRST AND SECOND SCROLL) */}
            <section id="plans-selection-section" className="space-y-3.5">
              <div className="space-y-0.5">
                <h3 className="text-lg sm:text-xl font-display font-bold tracking-tight text-slate-900">
                  Reveal the Past. Pick Your Plan.
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500">
                  Select a report package tailored to your exact verification requirements. Cancel anytime.
                </p>
              </div>

              {/* Plans Grid (3 packages) - Compact, high-density layout */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {PLANS.map((plan) => {
                  const isSelected = selectedPlanId === plan.id;
                  
                  return (
                    <div
                      key={plan.id}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`border rounded-xl p-3 sm:p-3.5 relative flex flex-col justify-between cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/15 ring-2 ring-blue-500/10 shadow-xs'
                          : 'border-slate-200 bg-white hover:border-slate-350 hover:bg-slate-50/50'
                      }`}
                    >
                      {/* Badge if available */}
                      {plan.badge && (
                        <span className="absolute -top-2 left-3 bg-red-500 text-white text-[8px] font-sans font-bold py-0.5 px-1.5 rounded-md uppercase tracking-wider shadow-xs">
                          {plan.badge}
                        </span>
                      )}

                      {plan.savings && (
                        <span className="absolute -top-2 left-3 bg-emerald-600 text-white text-[8px] font-sans font-bold py-0.5 px-1.5 rounded-md uppercase tracking-wider shadow-xs">
                          {plan.savings}
                        </span>
                      )}

                      <div className="space-y-1.5">
                        {/* Selector indicator */}
                        <div className="flex justify-between items-center">
                          <span className="font-sans font-bold text-slate-800 text-xs sm:text-sm">
                            {plan.name}
                          </span>
                          <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-colors ${
                            isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <Check className="w-2.5 h-2.5 text-white stroke-[3px]" />}
                          </div>
                        </div>

                        {/* Price tag */}
                        <div className="flex items-baseline gap-0.5">
                          <span className="text-lg sm:text-xl font-mono font-bold text-slate-900">
                            ${plan.price}
                          </span>
                        </div>
                      </div>

                      {/* Info lines */}
                      <p className="text-[11px] sm:text-xs text-gray-500 font-sans mt-2 leading-snug">
                        Includes official accident history, title check & spec data sheets.
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Window Sticker Add-on block - Tightened and integrated */}
              <div
                onClick={() => setIncludeSticker(!includeSticker)}
                className={`border rounded-xl p-3 sm:p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-3xs cursor-pointer select-none transition-all duration-200 ${
                  includeSticker
                    ? 'border-blue-600 bg-blue-50/10 ring-2 ring-blue-500/5'
                    : 'border-slate-150 bg-white hover:border-slate-350 hover:bg-slate-50/50'
                }`}
              >
                <div className="space-y-0.5 max-w-md">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="bg-red-500 text-white text-[8px] font-sans font-extrabold py-0.5 px-1 rounded-md uppercase tracking-wider">
                      Save 50%
                    </span>
                    <h4 className="font-display font-bold text-slate-800 text-xs">
                      Add a window sticker to your purchase
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs">
                    <strong className="text-blue-600 font-mono font-bold">$9.99</strong>
                    <span className="text-slate-400 line-through font-mono text-[10px] sm:text-xs">$19.99</span>
                    <span className="text-slate-300">•</span>
                    <button
                      id="view-sticker-sample-link"
                      onClick={(e) => {
                        e.stopPropagation();
                        setStickerModalOpen(true);
                      }}
                      className="text-blue-600 hover:text-blue-800 underline font-semibold cursor-pointer text-[11px] sm:text-xs relative z-10"
                    >
                      View Sample Window Sticker
                    </button>
                  </div>
                </div>

                {/* Animated toggle switch */}
                <div
                  id="window-sticker-toggle"
                  className={`w-10 h-6 sm:w-11 sm:h-6.5 rounded-full p-0.5 transition-colors duration-200 self-start sm:self-center flex-shrink-0 ${
                    includeSticker ? 'bg-blue-600' : 'bg-slate-200'
                  }`}
                  role="switch"
                  aria-checked={includeSticker}
                >
                  <div className={`w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full bg-white shadow-xs transform transition-transform duration-200 ${
                    includeSticker ? 'translate-x-4 sm:translate-x-4.5' : 'translate-x-0'
                  }`} />
                </div>
              </div>

              {/* Huge Access Records CTA Button - High Conversion Placement */}
              <button
                id="main-access-records-btn"
                onClick={() => setCheckoutOpen(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold py-3 px-5 rounded-xl text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <Lock className="w-4 h-4 text-blue-100" />
                <span>Access Records</span>
              </button>
            </section>

            {/* Unlimited VIN Check box - Concise Secondary Upsell block */}
            <section id="unlimited-vin-section" className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 sm:p-4.5 relative overflow-hidden shadow-3xs">
              <div className="absolute -right-12 -top-12 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl" />
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 sm:gap-4 mb-3 border-b border-slate-100 pb-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="bg-blue-100 text-blue-800 text-[8px] sm:text-[9px] font-sans font-bold py-0.5 px-1.5 rounded-md border border-blue-200">
                      Best Value
                    </span>
                    <span className="bg-red-500 text-white text-[8px] font-sans font-bold py-0.5 px-1 rounded-md uppercase tracking-wider">
                      +2 Sticker Credits Free
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-display font-bold text-slate-900">
                    Unlimited VIN Check
                  </h4>
                </div>

                <div className="flex items-baseline gap-1 self-start sm:self-center">
                  <span className="text-lg sm:text-xl font-mono font-extrabold text-slate-900">
                    $19.99
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">/ month</span>
                </div>
              </div>

              {/* Features List - Highly concise inline row list */}
              <div className="space-y-2 mb-4">
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                    <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5px] flex-shrink-0" />
                    <span>Unlimited basic reports</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                    <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5px] flex-shrink-0" />
                    <span>50% off premium reports</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                    <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5px] flex-shrink-0" />
                    <span>Free VIN decoding & recalls</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                    <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5px] flex-shrink-0" />
                    <span>Dashboard garage manager</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <button
                  id="get-unlimited-btn"
                  onClick={() => {
                    setSelectedPlanId('single');
                    setCheckoutOpen(true);
                  }}
                  className="bg-slate-900 hover:bg-slate-850 text-white font-sans font-bold py-2 px-4 rounded-lg text-xs transition-all cursor-pointer shadow-3xs"
                >
                  Get Unlimited VIN Check
                </button>
                <button
                  id="checkout-sample-link"
                  onClick={() => setSampleReportModalOpen(true)}
                  className="text-blue-600 hover:text-blue-800 underline font-semibold text-xs cursor-pointer"
                >
                  Checkout the Sample
                </button>
              </div>
            </section>

            {/* Window Sticker MSRP Details Section */}
            <section id="window-sticker-msrp-section" className="space-y-4">
              <div className="space-y-1 text-left">
                <h3 className="text-xl sm:text-2xl font-display font-semibold tracking-tight text-slate-900 leading-snug">
                  MSRP along with the price of packages and options that makes up a window sticker and gets us real price of the car
                </h3>
                <p className="text-xs text-slate-500 font-sans">
                  We provide detailed OEM window stickers for all manufacturers worldwide.
                </p>
              </div>

              <div className="bg-gradient-to-b from-slate-50/60 to-white border border-slate-150 rounded-2xl p-5 sm:p-6 md:p-8 space-y-6 shadow-xs">
                {/* Concentric grid visual representation with subtle pastel backdrop */}
                <div className="relative overflow-hidden bg-gradient-to-tr from-sky-50/40 via-teal-50/20 to-purple-50/30 border border-slate-100 rounded-2xl h-52 sm:h-60 flex items-center justify-center p-4">
                  {/* Crosshairs & Concentric Rings Background - extra subtle */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-15">
                    <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-300" />
                    <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-300" />
                    <div className="w-[480px] h-[480px] rounded-full border border-slate-200 flex items-center justify-center flex-shrink-0">
                      <div className="w-[380px] h-[380px] rounded-full border border-slate-200 flex items-center justify-center flex-shrink-0">
                        <div className="w-[280px] h-[280px] rounded-full border border-slate-200 flex items-center justify-center flex-shrink-0">
                          <div className="w-[180px] h-[180px] rounded-full border border-slate-200 flex items-center justify-center flex-shrink-0">
                            <div className="w-[80px] h-[80px] rounded-full border border-slate-200 flex-shrink-0" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Monroney Label Badge card */}
                  <div className="relative bg-white/95 backdrop-blur-xs border border-slate-150/80 rounded-xl p-4 w-full max-w-sm sm:max-w-md shadow-xs flex flex-col justify-between space-y-3 z-10 transition-transform hover:scale-[1.01] duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-blue-500" />
                        <span className="text-[10px] sm:text-xs font-sans font-bold tracking-wider text-slate-700 uppercase">
                          Monroney Label
                        </span>
                      </div>
                      <span className="bg-amber-50 text-amber-700 font-bold font-sans text-[9px] sm:text-[10px] py-0.5 px-2 rounded-md tracking-wider uppercase border border-amber-100/50">
                        Chevrolet
                      </span>
                    </div>

                    <div className="border-t border-dashed border-slate-150" />

                    <div className="flex items-end justify-between gap-4">
                      <div className="space-y-0.5 min-w-0">
                        <h4 className="font-display font-semibold text-slate-900 text-xs sm:text-sm leading-tight truncate">
                          2020 Silverado 2500HD Custom
                        </h4>
                        <p className="text-[9px] sm:text-[10px] text-slate-400 font-mono tracking-wide truncate">
                          VIN: 1GC4YME71LF142009
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-[9px] sm:text-[10px] text-slate-400 font-sans font-semibold uppercase tracking-wider block leading-none mb-0.5">
                          Est Total MSRP
                        </span>
                        <span className="text-sm sm:text-base font-mono font-bold text-emerald-600">
                          $35,278
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Sample Copy Badge - refined with pastel green tint */}
                  <div className="absolute bottom-3 right-3 bg-emerald-50/90 backdrop-blur-xs border border-emerald-100 text-emerald-700 text-[9px] sm:text-[10px] font-sans font-bold py-1 px-2.5 rounded-md uppercase tracking-wider shadow-2xs">
                    Sample Copy
                  </div>
                </div>

                {/* 4 checklist features below the box - styled with soft, clean pastel icons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 pt-1 text-xs sm:text-sm text-slate-600 font-sans">
                  <div className="flex items-center gap-2.5">
                    <div className="w-4.5 h-4.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3px]" />
                    </div>
                    <span>Instantly conveys vehicle information to buyers</span>
                  </div>
                  
                  <div className="flex items-center gap-2.5">
                    <div className="w-4.5 h-4.5 rounded-full bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3px]" />
                    </div>
                    <span>Builds trust and transparency for dealers and sellers</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-4.5 h-4.5 rounded-full bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3px]" />
                    </div>
                    <span>Highlights features and specifications</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-4.5 h-4.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3px]" />
                    </div>
                    <span>Provides options, packages and safety ratings and more.</span>
                  </div>
                </div>

                {/* 2 Buttons Side-by-Side - subtle secondary/primary balance */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    id="window-sticker-btn"
                    onClick={() => setCheckoutOpen(true)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold py-3 px-5 rounded-xl text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                  >
                    Get Window Sticker
                  </button>
                  <button
                    id="window-sticker-sample-btn"
                    onClick={() => setStickerModalOpen(true)}
                    className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/80 font-sans font-bold py-3 px-5 rounded-xl text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-2xs transition-all cursor-pointer"
                  >
                    View Sample Sticker
                  </button>
                </div>
              </div>
            </section>

            {/* Terms and conditions disclosure */}
            <p className="text-gray-400 text-[10px] sm:text-xs text-center leading-relaxed max-w-xl mx-auto">
              By selecting "Access Records" you are confirming that you have read and agree to Detailed Vehicle History <span className="text-blue-600 underline font-semibold hover:text-blue-800 transition-colors cursor-pointer">Terms of Use</span> and <span className="text-blue-600 underline font-semibold hover:text-blue-800 transition-colors cursor-pointer">Privacy Policy</span>.
            </p>

            {/* Trust highlights horizontal block */}
            <div className="bg-slate-50 rounded-xl sm:rounded-2xl p-4 sm:p-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center items-center md:divide-x divide-[#99a1af]/30">
                <div className="flex flex-col items-center justify-center p-1">
                  <SmileIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#99a1af] mb-1" />
                  <span className="text-xs font-bold text-slate-800">Happy Customers</span>
                  <span className="text-[9px] sm:text-[10px] text-gray-400">Across the Globe</span>
                </div>
                <div className="flex flex-col items-center justify-center p-1 pt-3 md:pt-1">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#99a1af] mb-1" />
                  <span className="text-xs font-bold text-slate-800">Instant Access</span>
                  <span className="text-[9px] sm:text-[10px] text-gray-400">10-Second Compilation</span>
                </div>
                <div className="flex flex-col items-center justify-center p-1 pt-3 md:pt-1">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#99a1af] mb-1" />
                  <span className="text-xs font-bold text-slate-800">Secure Checkout</span>
                  <span className="text-[9px] sm:text-[10px] text-gray-400">256-Bit SSL Server</span>
                </div>
                <div className="flex flex-col items-center justify-center p-1 pt-3 md:pt-1">
                  <Download className="w-4 h-4 sm:w-5 sm:h-5 text-[#99a1af] mb-1" />
                  <span className="text-xs font-bold text-slate-800">Downloadable PDF</span>
                  <span className="text-[9px] sm:text-[10px] text-gray-400">Print or Email Copy</span>
                </div>
              </div>
            </div>

          </main>

          {/* RIGHT SIDEBAR (Takes up 1 unit of grid) */}
          <aside className="space-y-8">
            
            {/* Subaru Brand & Save to Garage block */}
            <div className="hidden lg:block bg-white border border-slate-150 rounded-xl sm:rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 bg-slate-50 border border-slate-150 p-2.5 rounded-lg flex flex-col items-center justify-center">
                  {/* Subaru logo representation */}
                  <div className="w-10 h-10 flex flex-col items-center justify-center font-bold font-sans text-blue-950 leading-none">
                    <span className="text-[10px] tracking-widest font-extrabold text-blue-800">★★★</span>
                    <span className="text-[11px] font-sans font-black tracking-wide">SUBARU</span>
                  </div>
                </div>
                
                <div className="flex-grow min-w-0">
                  <h2 className="font-display font-semibold text-slate-900 text-lg sm:text-xl leading-tight truncate">
                    2012 Subaru Forester
                  </h2>
                  <p className="text-xs text-gray-500 font-mono tracking-wide truncate">
                    VIN# JF2SHABC6CH402568
                  </p>
                </div>
              </div>

              <button
                id="save-to-garage-btn"
                onClick={handleSaveToGarage}
                className={`w-full py-3 px-4 rounded-xl font-sans font-bold text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 border ${
                  savedToGarage
                    ? 'bg-red-50 text-red-600 border-red-100 shadow-xs'
                    : 'bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow-xs'
                }`}
              >
                <Heart className={`w-4.5 h-4.5 ${savedToGarage ? 'fill-current text-red-600' : 'text-blue-100'}`} />
                <span>{savedToGarage ? 'Saved in Garage' : 'Save to Garage'}</span>
              </button>
            </div>

            {/* Specs Grid */}
            <div className="hidden lg:block">
              <SpecsGrid />
            </div>

            {/* Records Found Checklist */}
            <RecordsCheckList
              isUnlocked={isUnlocked}
              onRevealClick={handleRevealRecordsClick}
              onCategoryClick={(catId) => {
                setSampleReportModalOpen(true);
              }}
            />

            {/* We Check For checklist */}
            <div id="we-check-for-checklist-block" className="border border-gray-150 rounded-2xl p-6 bg-white shadow-xs">
              <h3 className="text-lg font-display font-semibold text-gray-900 mb-4">
                We Check for
              </h3>
              
              <ul className="grid grid-cols-2 gap-3.5 text-xs text-slate-600">
                {WE_CHECK_FOR.map((item) => (
                  <li key={item} className="flex items-start gap-1.5 hover:text-slate-900 transition-colors">
                    <Check className="w-4 h-4 text-blue-600 flex-shrink-0 stroke-[2.5px] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* View Sample History Report button */}
              <button
                id="view-sample-report-btn"
                onClick={() => setSampleReportModalOpen(true)}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold py-3 px-4 rounded-xl text-sm transition-all transform active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>View Sample History Report</span>
              </button>
            </div>

            {/* Testimonials Review Slider */}
            <ReviewSlider />

          </aside>
        </div>

        {/* Bottom trust seals block */}
        <section id="trust-seals-section" className="border-t border-slate-200 pt-8 mt-12 space-y-6 text-center">
          
          {/* Trust badges */}
          <div className="flex flex-row items-center justify-center gap-3 sm:gap-8 max-w-lg sm:max-w-none mx-auto">
            {/* 100% Secure badge */}
            <div className="flex-1 sm:flex-initial min-w-0 flex items-center gap-2 border border-slate-250 p-2.5 sm:p-3 bg-white rounded-xl shadow-xs">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 flex-shrink-0">
                <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
              </div>
              <div className="text-left leading-tight min-w-0">
                <span className="block text-[10px] sm:text-xs font-bold text-slate-800 uppercase tracking-wider truncate">100% Secure</span>
                <span className="block text-[8px] sm:text-[10px] text-gray-400 truncate">Guaranteed Protection</span>
              </div>
            </div>

            {/* 100% Secure SSL Transaction badge */}
            <div className="flex-1 sm:flex-initial min-w-0 flex items-center gap-2 border border-slate-250 p-2.5 sm:p-3 bg-white rounded-xl shadow-xs">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 flex-shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
              </div>
              <div className="text-left leading-tight min-w-0">
                <span className="block text-[10px] sm:text-xs font-bold text-slate-800 uppercase tracking-wider truncate">SSL Transaction</span>
                <span className="block text-[8px] sm:text-[10px] text-gray-400 truncate">256-Bit Encrypted Link</span>
              </div>
            </div>
          </div>

          {/* Detailed Security description */}
          <p className="text-gray-400 text-xs leading-relaxed max-w-4xl mx-auto">
            This website utilizes some of the most advanced techniques to protect your information and personal data including technical, administrative and even physical safeguards against unauthorized access misuse improper disclosure. All of your information is encrypted and transmitted using a Secure Sockets (SSL) protocol.
          </p>
        </section>

      </div>

      {/* WINDOW STICKER MODAL */}
      <AnimatePresence>
        {showFloatingNav && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/85 shadow-[0_-8px_30px_rgb(0,0,0,0.06)] px-4 py-3 sm:py-3.5"
          >
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100/80 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-semibold text-slate-900 text-xs sm:text-sm truncate">
                    2012 Subaru Forester
                  </h4>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-sans truncate">
                    38 historical records found • <span className="font-mono text-[9px] sm:text-[10px] bg-slate-100 px-1 rounded text-slate-600">JF2SH...</span>
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  id="floating-access-records-btn"
                  onClick={handleRevealRecordsClick}
                  className="bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-sans font-bold py-2 px-3 sm:px-4 rounded-xl text-xs tracking-wide flex items-center gap-1.5 shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-blue-100" />
                  <span>Access Records</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <WindowStickerModal
        isOpen={stickerModalOpen}
        onClose={() => setStickerModalOpen(false)}
      />

      {/* CHECKOUT MODAL */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        selectedPlan={selectedPlan}
        includeSticker={includeSticker}
        onSuccess={handlePurchaseSuccess}
      />

      {/* SAMPLE REPORT MODAL */}
      <SampleReportModal
        isOpen={sampleReportModalOpen}
        onClose={() => setSampleReportModalOpen(false)}
        isUnlockedMessage={isUnlocked}
      />
    </div>
  );
}

// Smile outline component
function SmileIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" x2="9.01" y1="9" y2="9" />
      <line x1="15" x2="15.01" y1="9" y2="9" />
    </svg>
  );
}
