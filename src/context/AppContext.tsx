'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'hi';

export interface TrackedTask {
  taskId: string;
  trackingNumber: string;
  dateAdded: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  trackedTasks: { [taskId: string]: TrackedTask };
  trackTask: (taskId: string, trackingNumber: string) => void;
  untrackTask: (taskId: string) => void;
  completedSteps: { [taskId: string]: number[] };
  toggleStep: (taskId: string, stepNumber: number) => void;
  completedDocs: { [taskId: string]: string[] };
  toggleDoc: (taskId: string, docName: string) => void;
  resetTaskProgress: (taskId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [trackedTasks, setTrackedTasks] = useState<{ [taskId: string]: TrackedTask }>({});
  const [completedSteps, setCompletedSteps] = useState<{ [taskId: string]: number[] }>({});
  const [completedDocs, setCompletedDocs] = useState<{ [taskId: string]: string[] }>({});

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('sarthi_lang') as Language;
      if (savedLang === 'en' || savedLang === 'hi') {
        setLanguageState(savedLang);
      }

      const savedTracks = localStorage.getItem('sarthi_tracked');
      if (savedTracks) {
        setTrackedTasks(JSON.parse(savedTracks));
      }

      const savedSteps = localStorage.getItem('sarthi_steps');
      if (savedSteps) {
        setCompletedSteps(JSON.parse(savedSteps));
      }

      const savedDocs = localStorage.getItem('sarthi_docs');
      if (savedDocs) {
        setCompletedDocs(JSON.parse(savedDocs));
      }
    } catch (e) {
      console.error('Failed to load localStorage data', e);
    }
  }, []);

  // Sync state to localStorage when changed
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('sarthi_lang', lang);
  };

  const trackTask = (taskId: string, trackingNumber: string) => {
    const newTracks = {
      ...trackedTasks,
      [taskId]: {
        taskId,
        trackingNumber,
        dateAdded: new Date().toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
      },
    };
    setTrackedTasks(newTracks);
    localStorage.setItem('sarthi_tracked', JSON.stringify(newTracks));
  };

  const untrackTask = (taskId: string) => {
    const newTracks = { ...trackedTasks };
    delete newTracks[taskId];
    setTrackedTasks(newTracks);
    localStorage.setItem('sarthi_tracked', JSON.stringify(newTracks));
  };

  const toggleStep = (taskId: string, stepNumber: number) => {
    const currentTaskSteps = completedSteps[taskId] || [];
    const newSteps = currentTaskSteps.includes(stepNumber)
      ? currentTaskSteps.filter((num) => num !== stepNumber)
      : [...currentTaskSteps, stepNumber];
    
    const newCompletedSteps = {
      ...completedSteps,
      [taskId]: newSteps.sort((a, b) => a - b),
    };
    
    setCompletedSteps(newCompletedSteps);
    localStorage.setItem('sarthi_steps', JSON.stringify(newCompletedSteps));
  };

  const toggleDoc = (taskId: string, docName: string) => {
    const currentTaskDocs = completedDocs[taskId] || [];
    const newDocs = currentTaskDocs.includes(docName)
      ? currentTaskDocs.filter((name) => name !== docName)
      : [...currentTaskDocs, docName];
    
    const newCompletedDocs = {
      ...completedDocs,
      [taskId]: newDocs,
    };
    
    setCompletedDocs(newCompletedDocs);
    localStorage.setItem('sarthi_docs', JSON.stringify(newCompletedDocs));
  };

  const resetTaskProgress = (taskId: string) => {
    const newSteps = { ...completedSteps };
    delete newSteps[taskId];
    setCompletedSteps(newSteps);
    localStorage.setItem('sarthi_steps', JSON.stringify(newSteps));

    const newDocs = { ...completedDocs };
    delete newDocs[taskId];
    setCompletedDocs(newDocs);
    localStorage.setItem('sarthi_docs', JSON.stringify(newDocs));

    const newTracks = { ...trackedTasks };
    delete newTracks[taskId];
    setTrackedTasks(newTracks);
    localStorage.setItem('sarthi_tracked', JSON.stringify(newTracks));
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        trackedTasks,
        trackTask,
        untrackTask,
        completedSteps,
        toggleStep,
        completedDocs,
        toggleDoc,
        resetTaskProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
