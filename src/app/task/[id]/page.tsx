'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { tasksData } from '@/data/tasks';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckSquare,
  Square,
  ExternalLink,
  Info,
  Clock,
  CreditCard,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  Sparkles,
  Download,
  AlertCircle
} from 'lucide-react';

export default function TaskPage() {
  const params = useParams();
  const taskId = params.id as string;
  
  const {
    language,
    trackedTasks,
    trackTask,
    untrackTask,
    completedSteps,
    toggleStep,
    completedDocs,
    toggleDoc,
    resetTaskProgress
  } = useApp();

  const [activeTab, setActiveTab] = useState<'prep' | 'steps' | 'followup'>('prep');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [trackingInput, setTrackingInput] = useState('');

  // Find task
  const task = tasksData.find((t) => t.id === taskId);

  if (!task) {
    return (
      <>
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center text-center p-8 max-w-md mx-auto">
          <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
          <h2 className="font-outfit font-extrabold text-2xl text-white mb-2">
            {language === 'hi' ? 'सेवा नहीं मिली' : 'Service Not Found'}
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            {language === 'hi' 
              ? 'आप जिस सेवा की तलाश कर रहे हैं वह अस्तित्व में नहीं है।' 
              : 'The civic guide service you are looking for could not be found.'}
          </p>
          <Link
            href="/"
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-secondary to-brand-primary text-sm font-bold text-white shadow-neon-secondary"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'hi' ? 'डैशबोर्ड पर लौटें' : 'Back to Dashboard'}</span>
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  // Language specific copies
  const title = language === 'hi' ? task.vernacular.hi.title : task.title;
  const category = language === 'hi' ? task.vernacular.hi.category : task.category;
  const authority = language === 'hi' ? task.vernacular.hi.authority : task.authority;
  const description = language === 'hi' ? task.vernacular.hi.description : task.description;
  const estTime = language === 'hi' ? task.vernacular.hi.estTime : task.estTime;
  const estCost = language === 'hi' ? task.vernacular.hi.estCost : task.estCost;

  // Track state
  const isTracked = !!trackedTasks[taskId];
  const savedTrackingNumber = trackedTasks[taskId]?.trackingNumber || '';

  // Steps details
  const steps = task.steps;
  const totalSteps = steps.length;
  const taskCompletedSteps = completedSteps[taskId] || [];
  
  // Document checklists details
  const docs = task.prerequisites.documents;
  const taskCompletedDocs = completedDocs[taskId] || [];

  // Handle tracking submission
  const handleSaveTracking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingInput.trim()) return;
    trackTask(taskId, trackingInput.trim());
    setTrackingInput('');
  };

  // Generate Calendar Invite (.ics file)
  const handleDownloadCalendar = () => {
    const trackingNumber = savedTrackingNumber || trackingInput || 'PENDING';
    const summary = language === 'hi' 
      ? `समीक्षा करें: ${title}`
      : `Check Status: ${task.title}`;
    
    const descriptionText = language === 'hi'
      ? `${task.vernacular.hi.title} की स्थिति की जांच करें।\nट्रैकिंग नंबर: ${trackingNumber}\nट्रैकिंग लिंक: ${task.followUp.trackingUrl}\n\nसारथी ऐप द्वारा निर्मित`
      : `Check status for ${task.title}.\nTracking/Acknowledgment Number: ${trackingNumber}\nTracking portal: ${task.followUp.trackingUrl}\n\nCreated by Sarthi App`;

    const reminderDays = task.followUp.daysToRemind;
    const eventDate = new Date();
    eventDate.setDate(eventDate.getDate() + reminderDays);
    
    // Format dates to YYYYMMDD
    const dateStr = eventDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const stampStr = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sarthi//Civic GPS//EN',
      'BEGIN:VEVENT',
      `UID:${taskId}-${Date.now()}@sarthi.local`,
      `DTSTAMP:${stampStr}`,
      `DTSTART:${dateStr.substring(0, 8)}T053000Z`, // 11:00 AM IST
      `DTEND:${dateStr.substring(0, 8)}T060000Z`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${descriptionText}`,
      `URL:${task.followUp.trackingUrl}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Reminder',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${taskId}_status_reminder.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Header />

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 flex flex-col gap-6 md:gap-8">
        
        {/* Navigation Breadcrumb */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-gray-400 hover:text-brand-secondary transition-colors duration-200 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'hi' ? 'डैशबोर्ड पर वापस' : 'Back to Dashboard'}</span>
          </Link>
        </div>

        {/* Task Title Header Card */}
        <section className="p-6 md:p-8 rounded-2xl glass-panel relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-brand-primary/10 to-transparent rounded-bl-full pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary bg-brand-secondary/5 border border-brand-secondary/15 px-2.5 py-1 rounded-lg">
                  {category}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-primary bg-brand-primary/5 border border-brand-primary/15 px-2.5 py-1 rounded-lg">
                  {authority}
                </span>
              </div>
              <h1 className="font-outfit font-black text-2xl sm:text-3xl text-white">
                {title}
              </h1>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 md:flex md:flex-col gap-4 shrink-0 p-4 rounded-xl border border-white/5 bg-white/5 glass-panel-light text-xs">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-brand-secondary" />
                <div>
                  <p className="text-gray-500 font-semibold uppercase text-[9px] tracking-wider">
                    {language === 'hi' ? 'अनुमानित समय' : 'Est. Duration'}
                  </p>
                  <p className="font-bold text-white">{estTime}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-brand-accent" />
                <div>
                  <p className="text-gray-500 font-semibold uppercase text-[9px] tracking-wider">
                    {language === 'hi' ? 'अनुमानित शुल्क' : 'Est. Fee'}
                  </p>
                  <p className="font-bold text-white">{estCost}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tab Controls */}
        <section className="border-b border-white/5">
          <div className="flex space-x-6 text-sm">
            <button
              onClick={() => setActiveTab('prep')}
              className={`pb-3 font-bold border-b-2 transition-all duration-200 cursor-pointer ${
                activeTab === 'prep'
                  ? 'border-brand-secondary text-brand-secondary'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {language === 'hi' ? '1. तैयारी (दस्तावेज़)' : '1. Preparation (Documents)'}
            </button>
            <button
              onClick={() => setActiveTab('steps')}
              className={`pb-3 font-bold border-b-2 transition-all duration-200 cursor-pointer ${
                activeTab === 'steps'
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {language === 'hi' ? '2. जीपीएस मार्गदर्शिका' : '2. Turn-by-Turn GPS'}
            </button>
            <button
              onClick={() => setActiveTab('followup')}
              className={`pb-3 font-bold border-b-2 transition-all duration-200 cursor-pointer ${
                activeTab === 'followup'
                  ? 'border-brand-accent text-brand-accent'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {language === 'hi' ? '3. स्थिति और अनुस्मारक' : '3. Follow-Up & Reminders'}
            </button>
          </div>
        </section>

        {/* Tab Contents */}
        <section className="min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {/* Prep Tab */}
            {activeTab === 'prep' && (
              <motion.div
                key="prep"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                {/* Documents Checklist (Left 2 cols) */}
                <div className="lg:col-span-2 space-y-4">
                  <h3 className="font-outfit font-extrabold text-lg text-white">
                    {language === 'hi' ? 'दस्तावेज़ चेकलिस्ट' : 'Required Documents Checklist'}
                  </h3>
                  <div className="space-y-3">
                    {docs.map((doc) => {
                      const docName = language === 'hi' && doc.vernacular ? doc.vernacular.hi.name : doc.name;
                      const docPurpose = language === 'hi' && doc.vernacular ? doc.vernacular.hi.purpose : doc.purpose;
                      const docNotes = language === 'hi' && doc.vernacular ? doc.vernacular.hi.notes : doc.notes;
                      
                      const isCompleted = taskCompletedDocs.includes(doc.name);

                      return (
                        <div
                          key={doc.name}
                          onClick={() => toggleDoc(taskId, doc.name)}
                          className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-start space-x-3.5 ${
                            isCompleted
                              ? 'bg-brand-secondary/5 border-brand-secondary/35'
                              : 'bg-white/5 border-white/5 hover:border-white/10'
                          }`}
                        >
                          <button className="shrink-0 mt-0.5 text-brand-secondary cursor-pointer">
                            {isCompleted ? (
                              <CheckSquare className="w-5 h-5 text-brand-secondary fill-brand-secondary/10" />
                            ) : (
                              <Square className="w-5 h-5 text-gray-500" />
                            )}
                          </button>
                          <div className="space-y-1">
                            <h4 className="font-bold text-sm text-white flex items-center gap-2">
                              <span>{docName}</span>
                              {doc.isRequired ? (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                                  {language === 'hi' ? 'आवश्यक' : 'Required'}
                                </span>
                              ) : (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gray-500/10 text-gray-400 border border-gray-500/20">
                                  {language === 'hi' ? 'वैकल्पिक' : 'Optional'}
                                </span>
                              )}
                            </h4>
                            <p className="text-xs text-gray-400">
                              <strong className="text-gray-300">{language === 'hi' ? 'उद्देश्य' : 'Purpose'}:</strong> {docPurpose}
                            </p>
                            {docNotes && (
                              <p className="text-[11px] text-brand-gold italic bg-brand-gold/5 px-2 py-1 rounded border border-brand-gold/10 inline-block">
                                {docNotes}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Eligibility Criteria (Right 1 col) */}
                <div className="space-y-4">
                  <h3 className="font-outfit font-extrabold text-lg text-white">
                    {language === 'hi' ? 'पात्रता मानदंड' : 'Eligibility Criteria'}
                  </h3>
                  <div className="p-5 rounded-2xl glass-panel space-y-4">
                    <ul className="space-y-3">
                      {(language === 'hi' && task.prerequisites.eligibilityVernacular
                        ? task.prerequisites.eligibilityVernacular.hi
                        : task.prerequisites.eligibility
                      ).map((rule, idx) => (
                        <li key={idx} className="flex items-start space-x-2.5 text-xs leading-relaxed text-gray-300">
                          <Check className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Progress Indicator */}
                    <div className="pt-4 border-t border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between font-bold">
                        <span>{language === 'hi' ? 'तैयारी प्रगति' : 'Doc Preparation'}</span>
                        <span className="text-brand-secondary">
                          {Math.round((taskCompletedDocs.length / docs.length) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-1.5 border border-white/5 overflow-hidden">
                        <div
                          className="bg-brand-secondary h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${(taskCompletedDocs.length / docs.length) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Continue Button */}
                    <button
                      onClick={() => setActiveTab('steps')}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-secondary to-brand-primary hover:from-brand-secondary hover:to-brand-accent text-xs font-bold text-white shadow-sm flex items-center justify-center space-x-1.5 transition-all duration-200 cursor-pointer"
                    >
                      <span>{language === 'hi' ? 'जीपीएस गाइड शुरू करें' : 'Continue to Guide'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* GPS Stepper Tab */}
            {activeTab === 'steps' && (
              <motion.div
                key="steps"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                {/* Steps Navigator (Left 1 col) */}
                <div className="space-y-4">
                  <h3 className="font-outfit font-extrabold text-lg text-white">
                    {language === 'hi' ? 'चरण सूची' : 'Step Roadmap'}
                  </h3>
                  <div className="p-3 rounded-2xl glass-panel space-y-1">
                    {steps.map((step, idx) => {
                      const stepTitle = language === 'hi' && step.vernacular ? step.vernacular.hi.title : step.title;
                      const isCurrent = idx === currentStepIndex;
                      const isDone = taskCompletedSteps.includes(step.stepNumber);

                      return (
                        <button
                          key={step.stepNumber}
                          onClick={() => setCurrentStepIndex(idx)}
                          className={`w-full p-2.5 rounded-xl flex items-center space-x-3 text-left transition-all duration-200 cursor-pointer ${
                            isCurrent
                              ? 'bg-brand-primary/10 border border-brand-primary/20 text-brand-primary'
                              : 'border border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-lg font-mono font-bold text-[10px] flex items-center justify-center border shrink-0 ${
                            isDone
                              ? 'bg-brand-primary border-transparent text-white'
                              : isCurrent
                              ? 'border-brand-primary text-brand-primary bg-brand-primary/10'
                              : 'border-white/10 text-gray-500 bg-white/5'
                          }`}>
                            {isDone ? <Check className="w-3.5 h-3.5" /> : step.stepNumber}
                          </div>
                          <span className="text-xs font-bold truncate">{stepTitle}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step Content Card (Right 2 cols) */}
                <div className="lg:col-span-2 space-y-4">
                  {(() => {
                    const step = steps[currentStepIndex];
                    const stepTitle = language === 'hi' && step.vernacular ? step.vernacular.hi.title : step.title;
                    const stepDesc = language === 'hi' && step.vernacular ? step.vernacular.hi.description : step.description;
                    const stepTips = language === 'hi' && step.vernacular ? step.vernacular.hi.tips : step.tips;
                    const stepPlaceholder = language === 'hi' && step.vernacular ? step.vernacular.hi.placeholder : step.placeholder;

                    const isDone = taskCompletedSteps.includes(step.stepNumber);

                    return (
                      <div className="p-6 md:p-8 rounded-2xl glass-panel border border-brand-primary/15 relative space-y-6">
                        
                        {/* Heading & Toggle */}
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">
                              {language === 'hi' ? `चरण ${step.stepNumber} / ${totalSteps}` : `Step ${step.stepNumber} of ${totalSteps}`}
                            </span>
                            <h3 className="font-outfit font-black text-xl text-white mt-1">
                              {stepTitle}
                            </h3>
                          </div>

                          <button
                            onClick={() => toggleStep(taskId, step.stepNumber)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center space-x-1.5 transition-all duration-200 cursor-pointer ${
                              isDone
                                ? 'bg-brand-primary/10 border-brand-primary/30 text-brand-primary shadow-sm shadow-brand-primary/10'
                                : 'border-white/10 hover:border-brand-primary/30 hover:bg-brand-primary/5 text-gray-400 hover:text-white'
                            }`}
                          >
                            <Check className={`w-4 h-4 ${isDone ? 'opacity-100' : 'opacity-40'}`} />
                            <span>{isDone ? (language === 'hi' ? 'पूर्ण' : 'Completed') : (language === 'hi' ? 'पूर्ण मार्क करें' : 'Mark Complete')}</span>
                          </button>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-300 leading-relaxed">
                          {stepDesc}
                        </p>

                        {/* Action Handoffs */}
                        {step.actionType === 'external_link' && step.linkUrl && (
                          <div className="p-4 rounded-xl border border-brand-secondary/10 bg-brand-secondary/5 space-y-3">
                            <div className="flex items-center space-x-2">
                              <Sparkles className="w-4 h-4 text-brand-secondary" />
                              <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider">
                                {language === 'hi' ? 'एक्शन हैंडऑफ़ (आधिकारिक लिंक)' : 'Action Handoff (Official Web Portal)'}
                              </span>
                            </div>
                            <p className="text-xs text-gray-400">
                              {language === 'hi'
                                ? 'इस कदम को पूरा करने के लिए नीचे दिए गए बटन पर क्लिक करें जो सीधे सही विभाग की वेबसाइट पर निर्देशित करेगा।'
                                : 'Click the button below to open the official, secure service portal directly at the application form screen.'}
                            </p>
                            <div className="flex flex-wrap gap-3">
                              <a
                                href={step.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-brand-secondary to-brand-primary hover:from-brand-secondary hover:to-brand-accent text-xs font-bold text-white shadow-sm transition-all duration-200"
                              >
                                <span>{language === 'hi' ? 'आधिकारिक वेबसाइट खोलें' : 'Open Official Portal'}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>

                              {step.appDeeplink && (
                                <a
                                  href={step.appDeeplink}
                                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-xs font-bold text-white transition-all duration-200"
                                >
                                  <span>{language === 'hi' ? 'मोबाइल ऐप पर खोलें' : 'Open Mobile App'}</span>
                                </a>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Data input fallback (Save ID / ack number) */}
                        {step.actionType === 'save_data' && step.saveKey && (
                          <div className="p-4 rounded-xl border border-brand-accent/10 bg-brand-accent/5 space-y-3">
                            <div className="flex items-center space-x-2">
                              <Bookmark className="w-4 h-4 text-brand-accent" />
                              <span className="text-xs font-bold text-brand-accent uppercase tracking-wider">
                                {language === 'hi' ? 'स्थानीय संग्रहण (प्राइवेसी-फ़र्स्ट)' : 'Secure Browser Storage'}
                              </span>
                            </div>
                            <p className="text-xs text-gray-400">
                              {language === 'hi'
                                ? 'अपना पावती संख्या (Acknowledgment/Reference ID) सहेजें ताकि आप बिना किसी परेशानी के सीधे होमपेज से इसकी स्थिति देख सकें।'
                                : 'Save your acknowledgment ID locally to enable one-click status tracking from your dashboard.'}
                            </p>
                            {isTracked ? (
                              <div className="flex items-center justify-between p-3 rounded-lg border border-brand-accent/20 bg-brand-accent/10">
                                <div className="text-xs">
                                  <span className="text-gray-400 block">{language === 'hi' ? 'सहेजा गया नंबर' : 'Saved Number'}</span>
                                  <span className="font-mono font-bold text-white text-sm">{savedTrackingNumber}</span>
                                </div>
                                <button
                                  onClick={() => untrackTask(taskId)}
                                  className="text-xs font-bold text-red-400 hover:text-red-300 border border-red-500/10 hover:border-red-500/30 bg-red-500/5 px-2.5 py-1 rounded cursor-pointer"
                                >
                                  {language === 'hi' ? 'मिटाएं' : 'Delete'}
                                </button>
                              </div>
                            ) : (
                              <form onSubmit={(e) => {
                                e.preventDefault();
                                trackTask(taskId, trackingInput);
                                setTrackingInput('');
                              }} className="flex items-center gap-2">
                                <input
                                  type="text"
                                  placeholder={stepPlaceholder || 'Enter ID'}
                                  value={trackingInput}
                                  onChange={(e) => setTrackingInput(e.target.value)}
                                  className="flex-grow max-w-sm px-3 py-2 rounded-lg glass-input text-xs font-mono"
                                />
                                <button
                                  type="submit"
                                  className="px-4 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent/80 text-xs font-bold text-white transition-all duration-200 cursor-pointer"
                                >
                                  {language === 'hi' ? 'सहेजें' : 'Save ID'}
                                </button>
                              </form>
                            )}
                          </div>
                        )}

                        {/* Pro Tips */}
                        {stepTips && (
                          <div className="p-4 rounded-xl border border-brand-gold/10 bg-brand-gold/5 flex items-start space-x-2.5 text-xs leading-relaxed text-gray-300">
                            <Info className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-brand-gold font-bold">{language === 'hi' ? 'सारथी प्रो टिप' : 'Pro Tip'}: </strong>
                              <span>{stepTips}</span>
                            </div>
                          </div>
                        )}

                        {/* Navigation Arrows */}
                        <div className="flex justify-between items-center pt-4 border-t border-white/5">
                          <button
                            disabled={currentStepIndex === 0}
                            onClick={() => setCurrentStepIndex(currentStepIndex - 1)}
                            className="flex items-center space-x-1 px-3 py-2 rounded-lg border border-white/5 hover:border-white/10 bg-white/5 text-xs font-semibold text-white disabled:opacity-40 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span>{language === 'hi' ? 'पिछला चरण' : 'Prev Step'}</span>
                          </button>

                          {currentStepIndex === totalSteps - 1 ? (
                            <button
                              onClick={() => {
                                // Double check: complete final step
                                if (!isDone) toggleStep(taskId, step.stepNumber);
                                setActiveTab('followup');
                              }}
                              className="flex items-center space-x-1 px-4 py-2 rounded-lg bg-gradient-to-r from-brand-primary to-brand-accent text-xs font-bold text-white shadow-neon-primary transition-all duration-200 cursor-pointer"
                            >
                              <span>{language === 'hi' ? 'समाप्त करें (अनुवर्ती कार्रवाई)' : 'Finish & Track'}</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                // Mark current as done automatically when clicking Next (convenience)
                                if (!isDone) toggleStep(taskId, step.stepNumber);
                                setCurrentStepIndex(currentStepIndex + 1);
                              }}
                              className="flex items-center space-x-1 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition-all duration-200 cursor-pointer"
                            >
                              <span>{language === 'hi' ? 'अगला चरण' : 'Next Step'}</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                      </div>
                    );
                  })()}
                </div>
              </motion.div>
            )}

            {/* Follow Up Tab */}
            {activeTab === 'followup' && (
              <motion.div
                key="followup"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="max-w-2xl mx-auto space-y-6"
              >
                {/* Status Dashboard card */}
                <div className="p-6 md:p-8 rounded-2xl glass-panel border border-brand-accent/20 space-y-6">
                  <h3 className="font-outfit font-extrabold text-lg sm:text-xl text-white flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-brand-accent" />
                    <span>{language === 'hi' ? 'ट्रैकिंग और अनुवर्ती कार्रवाई' : 'Track Your Progress'}</span>
                  </h3>

                  <div className="space-y-4">
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {language === 'hi' && task.followUp.reminderMessageVernacular
                        ? task.followUp.reminderMessageVernacular.hi
                        : task.followUp.reminderMessage}
                    </p>

                    {/* Quick Tracking Field */}
                    <div className="p-4 rounded-xl border border-white/5 bg-white/5 space-y-4">
                      {isTracked ? (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <span className="text-[10px] text-gray-500 block uppercase font-semibold tracking-wider">
                                {language === 'hi' ? 'सक्रिय ट्रैकिंग आईडी' : 'Active Tracking ID'}
                              </span>
                              <span className="font-mono font-bold text-brand-accent text-base">
                                {savedTrackingNumber}
                              </span>
                            </div>
                            <a
                              href={task.followUp.trackingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-brand-accent text-xs font-bold text-white shadow-sm hover:shadow-neon-secondary transition-all duration-200"
                            >
                              <span>{language === 'hi' ? 'स्थिति जांचें' : 'Check Status'}</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>

                          <div className="flex justify-between items-center text-xs text-gray-400">
                            <span>{language === 'hi' ? 'होमपेज पर प्रदर्शित' : 'Displayed on home dashboard'}</span>
                            <button
                              onClick={() => untrackTask(taskId)}
                              className="text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                            >
                              {language === 'hi' ? 'ट्रैकर निष्क्रिय करें' : 'Disable Tracker'}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <form onSubmit={handleSaveTracking} className="space-y-3">
                          <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                            {language === 'hi' ? 'आवेदन नंबर / आईडी दर्ज करें' : 'Enter Application File / Ack ID'}
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              required
                              placeholder={
                                language === 'hi' 
                                  ? 'उदा. 15-अंकीय नंबर' 
                                  : 'e.g. DL01C1029381'
                              }
                              value={trackingInput}
                              onChange={(e) => setTrackingInput(e.target.value)}
                              className="flex-grow px-3 py-2 rounded-lg glass-input text-xs font-mono"
                            />
                            <button
                              type="submit"
                              className="px-4 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent/80 text-xs font-bold text-white transition-all duration-200 cursor-pointer"
                            >
                              {language === 'hi' ? 'ट्रैकिंग चालू करें' : 'Enable Tracker'}
                            </button>
                          </div>
                        </form>
                      )}
                    </div>

                    {/* Local Reminders Calendar */}
                    <div className="p-4 rounded-xl border border-brand-gold/10 bg-brand-gold/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-brand-gold uppercase tracking-wider flex items-center space-x-1.5">
                          <Calendar className="w-4 h-4" />
                          <span>{language === 'hi' ? 'कैलेंडर रिमाइंडर सेट करें' : 'Add Calendar Reminder'}</span>
                        </h4>
                        <p className="text-[11px] text-gray-400 leading-relaxed max-w-md">
                          {language === 'hi'
                            ? `इस प्रक्रिया को ट्रैक करने के लिए ${task.followUp.daysToRemind} दिनों में एक रिमाइंडर ईमेल/कैलेंडर सूचना जोड़ें।`
                            : `Download a .ics reminder file to check status in ${task.followUp.daysToRemind} days. Double click to add to Google, Apple, or Outlook Calendar.`}
                        </p>
                      </div>

                      <button
                        onClick={handleDownloadCalendar}
                        className="flex items-center justify-center space-x-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/5 hover:border-white/10 text-xs font-bold text-white whitespace-nowrap transition-all duration-200 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{language === 'hi' ? 'रिमाइंडर डाउनलोड करें' : 'Download Invite'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Progress summary / Reset */}
                <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-center justify-between text-xs text-gray-400">
                  <div>
                    <span>{language === 'hi' ? 'मार्गदर्शिका पूर्णता' : 'Guide progress'}: </span>
                    <strong className="text-white">
                      {taskCompletedSteps.length} {language === 'hi' ? 'में से' : 'of'} {totalSteps} {language === 'hi' ? 'चरण' : 'steps'}
                    </strong>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm(language === 'hi' ? 'क्या आप इस प्रक्रिया की सभी स्थानीय प्रगति को रीसेट करना चाहते हैं?' : 'Are you sure you want to reset all local progress for this task?')) {
                        resetTaskProgress(taskId);
                        setCurrentStepIndex(0);
                        setActiveTab('prep');
                      }
                    }}
                    className="text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                  >
                    {language === 'hi' ? 'प्रगति रीसेट करें' : 'Reset All Progress'}
                  </button>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </section>

      </main>

      <Footer />
    </>
  );
}
