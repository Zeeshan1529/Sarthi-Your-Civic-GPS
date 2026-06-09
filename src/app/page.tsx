'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { tasksData, Task } from '@/data/tasks';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Search,
  ArrowRight,
  Clock,
  CreditCard,
  Trash2,
  ExternalLink,
  Shield,
  FileCheck,
  Plane,
  Coins,
  BookmarkCheck,
  Compass
} from 'lucide-react';

export default function Home() {
  const { language, trackedTasks, untrackTask } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Categories helper
  const categories = [
    { id: 'All', labelEn: 'All Services', labelHi: 'सभी सेवाएं', icon: Compass },
    { id: 'Identity & Residence', labelEn: 'Identity & Residence', labelHi: 'पहचान और निवास', icon: Shield },
    { id: 'Taxes & Finance', labelEn: 'Taxes & Finance', labelHi: 'कर और वित्त', icon: Coins },
    { id: 'Travel & Identity', labelEn: 'Travel & Identity', labelHi: 'यात्रा और पहचान', icon: Plane },
    { id: 'Digital Services', labelEn: 'Digital Services', labelHi: 'डिजिटल सेवाएं', icon: FileCheck }
  ];

  // Search and filter logic
  const filteredTasks = tasksData.filter((task) => {
    // 1. Category Filter
    if (selectedCategory !== 'All' && task.category !== selectedCategory) {
      return false;
    }

    // 2. Text Search
    if (!searchQuery.trim()) return true;
    
    const query = searchQuery.toLowerCase();
    const matchesEn = 
      task.title.toLowerCase().includes(query) || 
      task.description.toLowerCase().includes(query) ||
      task.category.toLowerCase().includes(query) ||
      task.authority.toLowerCase().includes(query);

    const hiData = task.vernacular?.hi;
    const matchesHi = hiData 
      ? hiData.title.toLowerCase().includes(query) || 
        hiData.description.toLowerCase().includes(query) ||
        hiData.category.toLowerCase().includes(query) ||
        hiData.authority.toLowerCase().includes(query)
      : false;

    return matchesEn || matchesHi;
  });

  // Tracked tasks data mapping
  const activeTracks = Object.values(trackedTasks).map((track) => {
    const task = tasksData.find((t) => t.id === track.taskId);
    return {
      ...track,
      task
    };
  }).filter(t => t.task !== undefined) as Array<typeof trackedTasks[string] & { task: Task }>;

  return (
    <>
      <Header />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-10 md:gap-12">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-4 md:space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-xs text-brand-secondary font-semibold">
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>
              {language === 'hi' ? '100% सुरक्षित और स्थानीय-प्रथम' : '100% Secure & Local-First'}
            </span>
          </div>

          <h1 className="font-outfit font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight">
            {language === 'hi' ? (
              <>
                नागरिक प्रक्रियाओं को{' '}
                <span className="bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-accent bg-clip-text text-transparent text-glow-primary">
                  सरलता से समझें
                </span>
              </>
            ) : (
              <>
                Navigate Civic Admin Like a{' '}
                <span className="bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-accent bg-clip-text text-transparent text-glow-primary">
                  Pro GPS
                </span>
              </>
            )}
          </h1>

          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {language === 'hi'
              ? 'आधार, पैन, पासपोर्ट और अन्य सरकारी प्रक्रियाओं के लिए आसान और सटीक चरण-दर-चरण मार्गदर्शिका। कोई विज्ञापन नहीं, कोई डेटा शेयरिंग नहीं।'
              : 'Turn-by-turn directions for Aadhaar updates, PAN applications, passport registrations, and more. No bureaucratic confusion. No data leaves your browser.'}
          </p>

          {/* Search Box */}
          <div className="relative max-w-xl mx-auto mt-6">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-gray-500" />
            </div>
            <input
              type="text"
              placeholder={
                language === 'hi' 
                  ? 'खोजें: "पैन कार्ड", "आधार पता", "पासपोर्ट"...' 
                  : 'Search e.g. "PAN Card", "Aadhaar", "Passport"...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl glass-input font-medium text-sm sm:text-base placeholder-gray-500 focus:placeholder-gray-600 transition-all duration-200"
            />
          </div>
        </section>

        {/* Active Application Tracker Drawer */}
        {activeTracks.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-outfit font-extrabold text-xl sm:text-2xl text-white flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-secondary animate-pulse" />
              <span>{language === 'hi' ? 'सक्रिय ट्रैकिंग' : 'Active Status Tracks'}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeTracks.map(({ taskId, trackingNumber, dateAdded, task }) => {
                const title = language === 'hi' ? task.vernacular.hi.title : task.title;
                const authority = language === 'hi' ? task.vernacular.hi.authority : task.authority;
                return (
                  <div
                    key={taskId}
                    className="p-5 rounded-2xl glass-panel border border-brand-secondary/20 relative group overflow-hidden"
                  >
                    {/* Glowing highlight */}
                    <div className="absolute -inset-px bg-gradient-to-r from-brand-secondary/10 to-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-outfit font-bold text-base text-white line-clamp-1">
                          {title}
                        </h3>
                        <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                          {authority}
                        </p>
                      </div>
                      <button
                        onClick={() => untrackTask(taskId)}
                        className="p-1.5 rounded-lg border border-red-500/10 hover:border-red-500/30 hover:bg-red-500/10 text-red-400 transition-all duration-200 cursor-pointer"
                        title={language === 'hi' ? 'ट्रैकिंग हटाएं' : 'Remove Tracking'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-500">{language === 'hi' ? 'ट्रैकिंग नंबर' : 'Tracking ID'}:</span>
                        <span className="font-mono font-bold text-brand-secondary bg-white/5 px-2 py-0.5 rounded border border-white/5">
                          {trackingNumber}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-500">{language === 'hi' ? 'जोड़ा गया' : 'Added On'}:</span>
                        <span className="text-gray-300 font-medium">{dateAdded}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/task/${taskId}`}
                        className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg border border-white/5 hover:border-white/20 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition-all duration-200"
                      >
                        <span>{language === 'hi' ? 'मार्गदर्शिका' : 'View Guide'}</span>
                      </Link>
                      <a
                        href={task.followUp.trackingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-gradient-to-r from-brand-secondary to-brand-primary hover:from-brand-secondary hover:to-brand-accent text-xs font-bold text-white shadow-sm hover:shadow-neon-primary transition-all duration-200"
                      >
                        <span>{language === 'hi' ? 'ट्रैक स्थिति' : 'Track Status'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Categories Filtering */}
        <section className="space-y-4">
          <div className="flex flex-wrap gap-2 pb-2 overflow-x-auto">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              const label = language === 'hi' ? cat.labelHi : cat.labelEn;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 border cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-brand-secondary to-brand-primary text-white border-transparent shadow-neon-secondary'
                      : 'border-white/5 bg-white/5 text-gray-400 hover:text-white hover:border-white/10 hover:bg-white/10'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Guides Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task) => {
              const title = language === 'hi' ? task.vernacular.hi.title : task.title;
              const description = language === 'hi' ? task.vernacular.hi.description : task.description;
              const category = language === 'hi' ? task.vernacular.hi.category : task.category;
              const authority = language === 'hi' ? task.vernacular.hi.authority : task.authority;
              const estTime = language === 'hi' ? task.vernacular.hi.estTime : task.estTime;
              const estCost = language === 'hi' ? task.vernacular.hi.estCost : task.estCost;

              const difficultyColor = {
                Easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                Medium: 'bg-brand-gold/10 text-brand-gold border-brand-gold/20',
                Hard: 'bg-red-500/10 text-red-400 border-red-500/20'
              }[task.difficulty];

              return (
                <Link
                  key={task.id}
                  href={`/task/${task.id}`}
                  className="group flex flex-col justify-between p-6 rounded-2xl glass-panel glass-card-hover border border-white/5 relative"
                >
                  {/* Neon Glow on hover */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="space-y-4">
                    {/* Tags */}
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary bg-brand-secondary/5 border border-brand-secondary/15 px-2.5 py-1 rounded-lg">
                        {category}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider border px-2.5 py-1 rounded-lg ${difficultyColor}`}>
                        {task.difficulty}
                      </span>
                    </div>

                    {/* Title & Authority */}
                    <div>
                      <h3 className="font-outfit font-bold text-lg sm:text-xl text-white group-hover:text-brand-secondary transition-colors duration-200">
                        {title}
                      </h3>
                      <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mt-1">
                        {authority}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                      {description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 space-y-4">
                    {/* Time & Cost metadata */}
                    <div className="grid grid-cols-2 gap-4 text-[11px]">
                      <div className="flex items-center space-x-1.5 text-gray-400">
                        <Clock className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                        <span className="line-clamp-1">{estTime}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-gray-400">
                        <CreditCard className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                        <span className="line-clamp-1">{estCost}</span>
                      </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="flex items-center justify-between text-xs font-bold text-white group-hover:text-brand-secondary transition-colors duration-200">
                      <span>{language === 'hi' ? 'मार्गदर्शिका शुरू करें' : 'Start Guide'}</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {filteredTasks.length === 0 && (
            <div className="text-center py-12 p-6 rounded-2xl glass-panel">
              <p className="text-gray-400 font-medium">
                {language === 'hi'
                  ? 'कोई सेवा नहीं मिली। कृपया भिन्न खोज शब्द आज़माएँ।'
                  : 'No services found matching your query. Try searching for something else!'}
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
