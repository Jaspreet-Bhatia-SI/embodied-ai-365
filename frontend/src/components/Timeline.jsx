import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Star, CheckCircle, ChevronDown, ChevronUp, Lock, Sparkles, Layers, Cpu, Compass } from 'lucide-react';

export default function Timeline({ curriculum = [], completedDays = [], onSelectDay }) {
  const safeCompleted = Array.isArray(completedDays) ? completedDays : [];
  const safeCurriculum = Array.isArray(curriculum) ? curriculum : [];

  const [activeStage, setActiveStage] = useState('ALL');
  const [expandedWeeks, setExpandedWeeks] = useState(() => {
    // Expand week 1 by default
    return { 1: true };
  });

  const toggleWeek = (weekNum) => {
    setExpandedWeeks(prev => ({
      ...prev,
      [weekNum]: !prev[weekNum]
    }));
  };

  const expandAll = () => {
    const all = {};
    safeCurriculum.forEach(w => { all[w.weekNumber] = true; });
    setExpandedWeeks(all);
  };

  const collapseAll = () => {
    setExpandedWeeks({});
  };

  const stages = [
    { id: 'ALL', label: 'All 52 Weeks (365 Days)' },
    { id: 'Stage 1', label: 'Stage 1: Beginner Foundations & Math' },
    { id: 'Stage 2', label: 'Stage 2: Machine Learning & Vision' },
    { id: 'Stage 3', label: 'Stage 3: ROS 2 & Robotics' },
    { id: 'Stage 4', label: 'Stage 4: Embodied AI & Simulation' },
  ];

  const filteredCurriculum = activeStage === 'ALL'
    ? safeCurriculum
    : safeCurriculum.filter(w => w.stage === activeStage);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 pb-24">
      {/* Stage Navigation & Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-slate-900/90 border border-slate-700/60 p-3 rounded-2xl backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {stages.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveStage(s.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeStage === s.id
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700/80'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 self-end md:self-auto text-xs font-medium">
          <button
            onClick={expandAll}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700"
          >
            Expand All
          </button>
          <button
            onClick={collapseAll}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Curriculum Weeks List */}
      <div className="space-y-6">
        {filteredCurriculum.map((week) => {
          const isExpanded = !!expandedWeeks[week.weekNumber];
          const completedInWeek = week.days.filter(d => safeCompleted.includes(d.dayNumber)).length;
          const totalInWeek = week.days.length;
          const isWeekCompleted = completedInWeek === totalInWeek;

          return (
            <div
              key={week.weekNumber}
              className={`rounded-2xl border transition-all duration-300 ${
                isWeekCompleted
                  ? 'bg-slate-900/60 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                  : 'bg-slate-900/80 border-slate-700/50 hover:border-slate-600'
              }`}
            >
              {/* Week Header Banner */}
              <div
                onClick={() => toggleWeek(week.weekNumber)}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none group"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm border ${
                    isWeekCompleted
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                      : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                  }`}>
                    W{week.weekNumber}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                        {week.stage}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        Days {week.days[0].dayNumber} - {week.days[week.days.length - 1].dayNumber}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors mt-1">
                      {week.weekTitle}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400">
                      {completedInWeek} / {totalInWeek} Completed
                    </span>
                    <div className="w-20 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                      <div
                        className="h-full bg-emerald-400 transition-all duration-300"
                        style={{ width: `${(completedInWeek / totalInWeek) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-800 text-slate-400 group-hover:text-white transition-colors">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Collapsible Day Cards Grid */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-5 pt-0 border-t border-slate-800/80"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mt-4">
                      {week.days.map((day) => {
                        const isDone = completedDays.includes(day.dayNumber);
                        const isProject = day.type === 'project';

                        // Card dynamic styling
                        let cardStyle = 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-600';
                        if (isDone) {
                          cardStyle = 'border-emerald-500/60 bg-emerald-950/30 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]';
                        } else if (isProject) {
                          cardStyle = 'border-purple-500/80 bg-purple-950/20 text-purple-200 shadow-[0_0_20px_rgba(139,92,246,0.25)] hover:border-purple-400';
                        } else {
                          cardStyle = 'border-slate-700/60 bg-slate-900/80 text-slate-200 hover:border-cyan-500/60 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]';
                        }

                        return (
                          <motion.div
                            key={day.dayNumber}
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onSelectDay(day)}
                            className={`p-3.5 rounded-xl border flex flex-col justify-between min-h-[140px] cursor-pointer transition-all relative overflow-hidden group ${cardStyle}`}
                          >
                            {/* Project Glow Badge */}
                            {isProject && (
                              <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-500 to-indigo-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-bl-lg shadow">
                                PROJECT
                              </div>
                            )}

                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                                  isDone
                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                    : isProject
                                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                    : 'bg-slate-800 text-slate-400'
                                }`}>
                                  Day {day.dayNumber}
                                </span>

                                {isDone ? (
                                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                                ) : isProject ? (
                                  <Star className="w-4 h-4 text-purple-400 fill-purple-400/30 animate-pulse" />
                                ) : (
                                  <BookOpen className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                                )}
                              </div>

                              <h4 className="text-xs font-semibold line-clamp-3 leading-snug text-slate-100 group-hover:text-cyan-300 transition-colors">
                                {day.title}
                              </h4>
                            </div>

                            <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                              <span>{day.estimatedHours}</span>
                              <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity font-sans font-bold">
                                View &rarr;
                              </span>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
