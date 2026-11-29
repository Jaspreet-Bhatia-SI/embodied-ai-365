import React, { useState, useEffect } from 'react';
import curriculumData from './curriculum.json';
import Dashboard from './components/Dashboard';
import Timeline from './components/Timeline';
import DailyModal from './components/DailyModal';
import PomodoroTimer from './components/PomodoroTimer';
import AITutorWidget from './components/AITutorWidget';
import { getCompletedDays, toggleDayCompleted, calculateStreak, calculateMasterProjects } from './utils/storage';
import { Cpu, Terminal, Sparkles, Code2, Globe, Sun, Moon } from 'lucide-react';

export default function App() {
  const [completedDays, setCompletedDays] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [activeContext, setActiveContext] = useState('');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    const saved = getCompletedDays();
    setCompletedDays(saved);
  }, []);

  useEffect(() => {
    // Apply class to html root element
    document.documentElement.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleDay = (dayNum) => {
    const updated = toggleDayCompleted(dayNum);
    setCompletedDays(updated);
  };

  const handleResetProgress = () => {
    setCompletedDays([]);
  };

  const handleAskAITutor = (topicTitle) => {
    setActiveContext(topicTitle);
  };

  const streak = calculateStreak(completedDays);
  const masterProjects = calculateMasterProjects(completedDays);

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${
      theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Top Navbar */}
      <header className={`border-b sticky top-0 z-30 transition-colors duration-300 ${
        theme === 'dark' 
          ? 'border-slate-800/80 bg-slate-950/90 backdrop-blur-md' 
          : 'border-slate-200 bg-white/90 backdrop-blur-md shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
              <Cpu className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className={`text-lg font-black tracking-tight flex items-center gap-2 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                EMBODIED AI <span className="text-cyan-500 font-mono text-base font-bold">365</span>
              </span>
              <p className={`text-[11px] font-mono ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
              }`}>
                Full-Stack Robotics & AI Curriculum
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all border shadow-sm ${
                theme === 'dark'
                  ? 'bg-slate-900 hover:bg-slate-800 text-amber-300 border-slate-700 hover:border-amber-400/50'
                  : 'bg-slate-100 hover:bg-slate-200 text-purple-700 border-slate-300 hover:border-purple-400'
              }`}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-purple-600 fill-purple-600/20" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-slate-400">
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                <Globe className="w-3.5 h-3.5 text-cyan-500" />
                <span>LAN Server Mode</span>
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${
                theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                <Terminal className="w-3.5 h-3.5 text-purple-500" />
                <span>FastAPI Backend: 8000</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 py-8">
        {/* Top Analytics Dashboard */}
        <Dashboard
          completedDays={completedDays}
          streak={streak}
          masterProjects={masterProjects}
          onProgressReset={handleResetProgress}
        />

        {/* 52-Week Curriculum Timeline */}
        <Timeline
          curriculum={curriculumData}
          completedDays={completedDays}
          onSelectDay={(day) => {
            setSelectedDay(day);
            setActiveContext(`Day ${day.dayNumber}: ${day.title}`);
          }}
        />
      </main>

      {/* Interactive Floating Widgets */}
      <PomodoroTimer />
      <AITutorWidget activeContext={activeContext} />

      {/* Daily Study Detail Modal */}
      {selectedDay && (
        <DailyModal
          day={selectedDay}
          isCompleted={completedDays.includes(selectedDay.dayNumber)}
          onToggleCompleted={handleToggleDay}
          onClose={() => setSelectedDay(null)}
          onAskAITutor={handleAskAITutor}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}

      {/* Global Footer */}
      <footer className={`border-t py-6 text-center text-xs font-mono transition-colors ${
        theme === 'dark' ? 'border-slate-800/80 text-slate-500 bg-slate-950' : 'border-slate-200 text-slate-500 bg-white'
      }`}>
        <p>Embodied AI & Robotics 365 &bull; High-Performance Autonomous Systems Curriculum</p>
      </footer>
    </div>
  );
}
