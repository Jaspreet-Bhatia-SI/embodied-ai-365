import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Trophy, Calendar, RotateCcw, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';
import { resetProgress } from '../utils/storage';

export default function Dashboard({ completedDays = [], streak = 0, masterProjects = 0, onProgressReset }) {
  const safeCompleted = Array.isArray(completedDays) ? completedDays : [];
  const totalDays = 365;
  const totalProjects = 52;
  const completedCount = safeCompleted.length;
  const progressPercent = ((completedCount / totalDays) * 100).toFixed(1);

  const handleReset = () => {
    if (window.confirm('⚠️ Are you sure you want to reset all your learning progress? This action cannot be undone.')) {
      resetProgress();
      if (onProgressReset) onProgressReset();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-7xl mx-auto mb-8 px-4"
    >
      {/* Header Banner */}
      <div className="glass-panel-glow p-6 md:p-8 mb-6 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -left-10 -top-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
              <Cpu className="w-3.5 h-3.5 animate-pulse" />
              EMBODIED AI & ROBOTICS 365 ARCHITECTURE
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
              Master Autonomous Intelligence <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">In 365 Days</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base max-w-2xl">
              From Python OOP & Multivariable Calculus to PyTorch, ROS 2, Gazebo, Isaac Sim, and Vision-Language-Action (VLA) Robotics.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="self-start md:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-red-500/20 text-slate-300 hover:text-red-400 border border-slate-700 hover:border-red-500/40 text-xs font-semibold transition-all shadow-md group"
            title="Reset All Progress"
          >
            <RotateCcw className="w-4 h-4 transition-transform group-hover:-rotate-90" />
            Reset Progress
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-8">
          <div className="flex justify-between items-center text-sm font-semibold mb-2">
            <span className="text-slate-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Total Curriculum Completed
            </span>
            <span className="font-mono text-cyan-400 text-base font-bold">
              Day {completedCount} / {totalDays} &bull; {progressPercent}%
            </span>
          </div>
          <div className="w-full h-4 bg-slate-800/90 rounded-full overflow-hidden p-0.5 border border-slate-700/60 shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-cyan-400 to-purple-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] relative"
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full"></div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Study Streak */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-panel p-5 flex items-center gap-4 relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Flame className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-400">Study Streak</div>
            <div className="text-2xl font-extrabold text-white font-mono mt-0.5">
              🔥 {streak} {streak === 1 ? 'Day' : 'Days'}
            </div>
            <div className="text-xs text-amber-400/80 mt-0.5 font-medium">Keep the momentum active!</div>
          </div>
        </motion.div>

        {/* Card 2: Master Projects Built */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-panel-purple p-5 flex items-center gap-4 relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-400">Master Projects</div>
            <div className="text-2xl font-extrabold text-white font-mono mt-0.5">
              🛠️ {masterProjects} / {totalProjects}
            </div>
            <div className="text-xs text-purple-400/80 mt-0.5 font-medium">Cumulative Engineering Labs</div>
          </div>
        </motion.div>

        {/* Card 3: Days Remaining */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="glass-panel p-5 flex items-center gap-4 relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-400">Days Remaining</div>
            <div className="text-2xl font-extrabold text-white font-mono mt-0.5">
              ⏳ {totalDays - completedCount} Days
            </div>
            <div className="text-xs text-cyan-400/80 mt-0.5 font-medium">Target: Autonomous Roboticist</div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
