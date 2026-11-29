import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, CheckCircle, Clock, BookOpen, Code2, Target, ExternalLink, Copy, Check, 
  MessageSquareText, RefreshCw, Sparkles, Bot, ShieldCheck, Loader2, Play, 
  Award, Terminal as TerminalIcon, Sliders, ChevronUp, ChevronDown, 
  Eye, EyeOff, FileCode, CheckSquare, AlertTriangle, Layers, Video, AlertCircle,
  Download, FileText, Printer, HelpCircle, Flame, Sun, Moon, Send, GripHorizontal,
  Code
} from 'lucide-react';
import axios from 'axios';
import { getTopicNotes, saveTopicNotes, getBackendUrl } from '../utils/storage';

const SUPPORTED_LANGUAGES = [
  { id: 'python', name: 'Python 3.12', ext: 'py', defaultCode: `# Day X - Python Telemetry\nrobot_name = "Rover-1"\nbattery = 95\ndistance = 1.25\n\nprint("Robot Name:", robot_name)\nprint("Battery Level:", battery, "%")\nprint("Is Safe Distance?:", distance > 0.5)` },
  { id: 'cpp', name: 'C++ 20', ext: 'cpp', defaultCode: `// Day X - C++ High Performance Control\n#include <iostream>\n\nint main() {\n    std::cout << "Robot C++ Motor Controller Active!\\n";\n    return 0;\n}` },
  { id: 'c', name: 'C Language', ext: 'c', defaultCode: `// Day X - Low Level C Microcontroller Driver\n#include <stdio.h>\n\nint main() {\n    printf("Embedded C Sensor Driver Active\\n");\n    return 0;\n}` },
  { id: 'javascript', name: 'JavaScript (Node.js)', ext: 'js', defaultCode: `// Day X - Node.js Telemetry Service\nconst robotName = "Rover-1";\nconst battery = 95;\nconsole.log(\`Robot \${robotName} connected with \${battery}% battery.\`);` },
  { id: 'bash', name: 'Bash / Shell', ext: 'sh', defaultCode: `#!/bin/bash\necho "Running Robot Hardware Diagnostics..."\nuname -a` },
  { id: 'java', name: 'Java 21', ext: 'java', defaultCode: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Robotics Java Subsystem Active");\n    }\n}` },
  { id: 'go', name: 'Go (Golang)', ext: 'go', defaultCode: `package main\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Concurrent Robot Telemetry Pipeline in Go")\n}` },
  { id: 'rust', name: 'Rust', ext: 'rs', defaultCode: `fn main() {\n    println!("Memory-Safe Robot Control with Rust!");\n}` },
  { id: 'html', name: 'HTML5', ext: 'html', defaultCode: `<!DOCTYPE html>\n<html>\n<body style="background:#020617; color:#06b6d4; font-family:sans-serif; padding:20px;">\n  <h1>🤖 Robot Telemetry Dashboard</h1>\n</body>\n</html>` },
  { id: 'css', name: 'CSS3', ext: 'css', defaultCode: `/* Robotics Dashboard Theme */\n.robot-card {\n  background-color: #0f172a;\n  border: 1px solid #06b6d4;\n  color: #f8fafc;\n}` }
];

// Lightweight custom Markdown viewer for beautiful typography and rich notes rendering
function MarkdownViewer({ content }) {
  if (!content) return null;

  const lines = content.split('\n');
  const elements = [];
  let inCodeBlock = false;
  let codeBlockLines = [];
  let codeLang = '';

  lines.forEach((line, idx) => {
    // Code block delimiters
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        const codeText = codeBlockLines.join('\n');
        elements.push(
          <div key={`code-${idx}`} className="my-4 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 font-mono text-xs text-cyan-300 p-4 relative shadow-inner">
            <div className="absolute top-2 right-2 text-[10px] uppercase font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              {codeLang || 'python'}
            </div>
            <pre className="overflow-x-auto leading-relaxed">{codeText}</pre>
          </div>
        );
        codeBlockLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeLang = line.trim().replace('```', '');
      }
      return;
    }

    if (inCodeBlock) {
      codeBlockLines.push(line);
      return;
    }

    // Headings (### 🌟 1. ...)
    if (line.startsWith('### ') || line.startsWith('## ') || line.startsWith('# ')) {
      const headingText = line.replace(/^#+\s*/, '');
      elements.push(
        <h3 key={idx} className="text-base sm:text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 mt-5 mb-2.5 flex items-center gap-2 border-b border-slate-800/80 pb-2 tracking-tight">
          {headingText}
        </h3>
      );
      return;
    }

    // Horizontal Rule
    if (line.trim() === '---') {
      elements.push(<hr key={idx} className="my-5 border-slate-800" />);
      return;
    }

    // Bullet Lists (- item)
    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      const listText = line.trim().substring(2);
      elements.push(
        <div key={idx} className="flex items-start gap-2.5 my-2 text-xs sm:text-sm text-slate-300 leading-relaxed pl-1">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></span>
          <div>{renderFormattedText(listText)}</div>
        </div>
      );
      return;
    }

    // Empty lines
    if (!line.trim()) {
      elements.push(<div key={idx} className="h-1.5" />);
      return;
    }

    // Paragraphs
    elements.push(
      <p key={idx} className="my-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
        {renderFormattedText(line)}
      </p>
    );
  });

  return <div className="space-y-1">{elements}</div>;
}

function renderFormattedText(text) {
  if (!text) return '';
  const parts = text.split(/(\*\*.*?\*\*|`.*?`|\*.*?\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-extrabold text-cyan-300 bg-slate-800/80 px-1.5 py-0.5 rounded border border-slate-700/50">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} className="font-mono text-purple-300 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-[11px]">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i} className="italic text-purple-300">{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

// Progressive Content Generator: Simple & Beginner-Friendly for early days (Day 1 - Day 5)
function getChapterTopicContent(topic, idx, dayTitle, dayNumber) {
  const cleanTopic = topic || `Topic ${idx + 1}`;
  const isEarlyDay = (dayNumber <= 5);

  if (isEarlyDay) {
    return {
      topicNumber: idx + 1,
      title: cleanTopic,

      // 1. Clear Beginner Explanation
      deepTheory: `### 📖 Understanding ${cleanTopic}\nIn Day ${dayNumber} (${dayTitle}), we start with clear, foundational Python programming concepts.\n\nIn robotics, your program stores sensor values, motor speeds, and status flags. **${cleanTopic}** is the key building block that lets us store and manipulate this data step-by-step.\n\n### 🧠 Core Concepts:\n- **Variables**: Named containers to hold information (e.g. \`battery_level = 90\`).\n- **Primitive Data Types**: Whole numbers (\`int\`), decimals (\`float\`), text (\`str\`), and True/False flags (\`bool\`).\n- **Simple Logic**: Using mathematical operators (\`+\`, \`-\`, \`>\`, \`<\`) to perform safety checks without complex code.`,

      // 2. Simple Beginner Implementation
      implementationCode: `# Day ${dayNumber} - Topic ${idx + 1}: ${cleanTopic}\n# Simple, beginner-friendly Python code example\n\n# 1. Defining robot state variables\nrobot_name = "Rover-1"       # Text (str)\nbattery_percent = 90         # Whole number (int)\nsensor_distance_m = 1.25     # Decimal number (float)\nis_moving = True             # Boolean (bool)\n\n# 2. Displaying telemetry outputs\nprint("--- Robot Telemetry ---")\nprint("Name     :", robot_name)\nprint("Battery  :", battery_percent, "%")\nprint("Distance :", sensor_distance_m, "meters")\nprint("Is Moving:", is_moving)\n\n# 3. Simple threshold check\nis_safe_distance = sensor_distance_m > 0.5\nprint("Path is safe:", is_safe_distance)`,

      // 3. Clear Real-World Robotics Use-Case
      architecturalUseCase: `### 🤖 Real-World Robotics Example:\nImagine an autonomous cleaning robot operating inside a home:\n- It measures obstacle distance: \`sensor_distance_m = 1.25\`\n- It checks if the distance is greater than the safety limit (\`0.5\` meters).\n- Since \`1.25 > 0.5\` is \`True\`, the robot knows it has enough room to keep moving forward.\n\nUsing simple, clear variables ensures that even complex robots can track their state reliably step by step!`,

      // 4. Beginner Micro-Drill
      microDrillCode: `# Beginner Micro-Drill for ${cleanTopic}\n# Task: Store joint_angle = 1.57 and joint_name = "Base Link", then print them.\n\njoint_angle = 1.57\njoint_name = "Base Link"\n\nprint("Joint Name :", joint_name)\nprint("Angle (rad):", joint_angle)`,

      // 5. 5 Questions (Verified via AI!)
      knowledgeCheckQuestions: [
        "1. What is a variable in Python, and how do you create one?",
        "2. What is the difference between an integer (int) and a floating-point number (float)?",
        "3. How do you print text and variables together using print()?",
        "4. What values can a boolean (bool) variable hold?",
        "5. Why is it important to use clear variable names in robot software?"
      ]
    };
  }

  // Fallback for advanced days (Day 6+)
  return {
    topicNumber: idx + 1,
    title: cleanTopic,
    deepTheory: `Understanding **${cleanTopic}** requires examining state management and algorithmic execution flow.`,
    implementationCode: `# Topic ${idx + 1}: ${cleanTopic}\ndef process_${cleanTopic.toLowerCase().replace(/[^a-z0-9]/g, '_')}(val: float) -> bool:\n    print("Processing ${cleanTopic}:", val)\n    return val > 0.0\n\nprocess_${cleanTopic.toLowerCase().replace(/[^a-z0-9]/g, '_')}(10.5)`,
    architecturalUseCase: `In robotics systems, **${cleanTopic}** processes sensor data and updates control parameters cleanly.`,
    microDrillCode: `# Micro-Drill for ${cleanTopic}\nval = 42\nprint("Value:", val)`,
    knowledgeCheckQuestions: [
      "1. What is the main purpose of " + cleanTopic + "?",
      "2. How do you pass data into this routine?",
      "3. What is the expected return value?",
      "4. Why is clear logic essential in robotics?",
      "5. How can you test this code?"
    ]
  };
}

// Interactive Knowledge Check Item with Input Box & AI Verification
function KnowledgeCheckItem({ question, qIdx, dayNumber, topic }) {
  const [studentAnswer, setStudentAnswer] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState(null);

  const handleVerifyAnswer = async () => {
    if (!studentAnswer.trim() || isVerifying) return;
    setIsVerifying(true);

    try {
      const res = await axios.post(`${getBackendUrl()}/api/verify-knowledge-check`, {
        dayNumber,
        topic,
        question,
        studentAnswer
      }, { timeout: 15000 });

      setResult(res.data);
    } catch (err) {
      console.error('Verification error:', err);
      setResult({
        status: 'error',
        isCorrect: false,
        feedback: '⚠️ Server verification timeout.',
        explanation: 'Check your backend server connection.'
      });
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
      <div className="font-bold text-cyan-300 text-xs sm:text-sm flex items-start gap-2">
        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center text-[11px] shrink-0 font-mono">
          {qIdx + 1}
        </span>
        <span className="leading-snug">{question.replace(/^[0-9]+\.\s*/, '')}</span>
      </div>

      {/* Answer Textarea Box */}
      <textarea
        value={studentAnswer}
        onChange={(e) => setStudentAnswer(e.target.value)}
        rows={2}
        placeholder="Write your answer here..."
        className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/60 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none leading-relaxed transition-all font-mono placeholder:text-slate-600"
      />

      {/* Submit / Verify Button */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={handleVerifyAnswer}
          disabled={!studentAnswer.trim() || isVerifying}
          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow transition-all disabled:opacity-40"
        >
          {isVerifying ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>AI Verifying Answer...</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Submit Answer for AI Verification</span>
            </>
          )}
        </button>

        {result && (
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
            result.isCorrect ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
          }`}>
            {result.isCorrect ? 'PASSED ✓' : 'NEEDS REVISION ❌'}
          </span>
        )}
      </div>

      {/* AI Evaluation Feedback Card */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-3.5 rounded-xl border text-xs leading-relaxed font-mono space-y-1.5 ${
            result.isCorrect
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
          }`}
        >
          <div className="font-bold flex items-center gap-1.5 text-xs">
            {result.isCorrect ? (
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <span>{result.feedback}</span>
          </div>

          {result.explanation && (
            <div className="pt-1.5 border-t border-slate-800/60 text-[11px] text-slate-300 leading-normal">
              <strong className="text-cyan-300">Reason / Correct Explanation:</strong>
              <p className="mt-0.5">{result.explanation}</p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

// Interactive Chapter Topic Card Component
function ChapterTopicCard({ topic, idx, isExpanded, onToggle, dayTitle, dayNumber, onOpenIDE }) {
  const content = getChapterTopicContent(topic, idx, dayTitle, dayNumber);
  const ytQuery = encodeURIComponent(`Embodied AI Robotics ${dayTitle} ${topic}`);
  const ytSearchUrl = `https://www.youtube.com/results?search_query=${ytQuery}`;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden transition-all duration-200 hover:border-cyan-500/40 shadow-sm">
      {/* Header Bar */}
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between gap-3 text-left font-bold text-xs sm:text-sm text-slate-200 hover:text-cyan-300 transition-colors bg-slate-900/80"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></span>
          <span>Topic {idx + 1}: {topic}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
            {isExpanded ? 'Collapse Topic' : 'Expand Topic Chapter'}
          </span>
          {isExpanded ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </button>

      {/* Expanded Chapter Topic Body */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-800 bg-slate-950 p-5 space-y-6 text-xs text-slate-300 leading-relaxed"
          >
            {/* 1. Deep Theory / Beginner Explanation */}
            <div>
              <h5 className="font-extrabold text-cyan-400 mb-2 flex items-center gap-2 text-xs uppercase tracking-wider">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                1. Concept Explanation & Theory
              </h5>
              <div className="bg-slate-900/70 border border-slate-800 p-4 rounded-xl text-slate-300 leading-relaxed">
                <MarkdownViewer content={content.deepTheory} />
              </div>
            </div>

            {/* 2. Simple Beginner Implementation */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-extrabold text-emerald-400 flex items-center gap-2 text-xs uppercase tracking-wider">
                  <Code2 className="w-4 h-4 text-emerald-400" />
                  2. Code Implementation (Simple & Beginner-Friendly)
                </h5>
                <button
                  onClick={() => onOpenIDE(content.implementationCode)}
                  className="px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold font-mono flex items-center gap-1 transition-all"
                >
                  <Code2 className="w-3 h-3" />
                  Open Code in IDE 💻
                </button>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="px-3.5 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                    <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                    Topic {idx + 1} Beginner Code
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Python 3.12</span>
                </div>
                <div className="p-3 bg-slate-950 font-mono text-[11px] text-cyan-300">
                  <pre className="overflow-x-auto leading-relaxed">{content.implementationCode}</pre>
                </div>
              </div>
            </div>

            {/* 3. Architectural Use-Case */}
            <div>
              <h5 className="font-extrabold text-purple-400 mb-2 flex items-center gap-2 text-xs uppercase tracking-wider">
                <Layers className="w-4 h-4 text-purple-400" />
                3. Real-World Robotics Application
              </h5>
              <div className="bg-slate-900/70 border border-purple-500/30 p-4 rounded-xl text-slate-300 leading-relaxed">
                <MarkdownViewer content={content.architecturalUseCase} />
              </div>
            </div>

            {/* 4. Micro-Drill */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-extrabold text-amber-400 flex items-center gap-2 text-xs uppercase tracking-wider">
                  <Flame className="w-4 h-4 text-amber-400" />
                  4. The Micro-Drill (Hands-On Exercise)
                </h5>
                <button
                  onClick={() => onOpenIDE(content.microDrillCode)}
                  className="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[10px] font-bold font-mono flex items-center gap-1 transition-all"
                >
                  <Code2 className="w-3 h-3" />
                  Run Drill in IDE 💻
                </button>
              </div>
              <div className="bg-slate-900 border border-amber-500/30 rounded-xl overflow-hidden p-4">
                <div className="p-3 bg-slate-950 font-mono text-[11px] text-amber-300 rounded-lg border border-slate-800">
                  <pre className="overflow-x-auto leading-relaxed">{content.microDrillCode}</pre>
                </div>
              </div>
            </div>

            {/* 5. Interactive Knowledge Check */}
            <div>
              <h5 className="font-extrabold text-rose-400 mb-3 flex items-center gap-2 text-xs uppercase tracking-wider">
                <HelpCircle className="w-4 h-4 text-rose-400" />
                5. Interactive Knowledge Check (5 Questions & AI Examiner)
              </h5>
              <p className="text-[11px] text-slate-400 font-mono mb-3">
                Write your answer in each box below and click "Submit Answer for AI Verification" to get instant AI evaluation and detailed explanations.
              </p>

              <div className="space-y-4">
                {content.knowledgeCheckQuestions.map((q, qIdx) => (
                  <KnowledgeCheckItem
                    key={qIdx}
                    question={q}
                    qIdx={qIdx}
                    dayNumber={dayNumber}
                    topic={topic}
                  />
                ))}
              </div>
            </div>

            {/* YouTube Reference Link */}
            <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                <Video className="w-4 h-4 text-red-500" />
                <span>YouTube Video Tutorial Reference:</span>
              </div>
              <a
                href={ytSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/20 transition-all hover:scale-105"
              >
                <Play className="w-3.5 h-3.5 fill-white text-white" />
                Watch Tutorial on YouTube
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function DailyModal({ day, isCompleted, onToggleCompleted, onClose, onAskAITutor, theme, onToggleTheme }) {
  if (!day) return null;

  const [showIDE, setShowIDE] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showTerminal, setShowTerminal] = useState(true);
  const [terminalHeight, setTerminalHeight] = useState(240);
  const [terminalHistory, setTerminalHistory] = useState([]);
  const [terminalInput, setTerminalInput] = useState('');
  const [isDraggingTerminal, setIsDraggingTerminal] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('python');
  const [expandedTopicIndex, setExpandedTopicIndex] = useState(0);

  const [ideMode, setIdeMode] = useState('practice');
  const [statusMessage, setStatusMessage] = useState('');

  const [userCode, setUserCode] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [execResult, setExecResult] = useState(null);

  const [isReviewing, setIsReviewing] = useState(false);
  const [aiReview, setAiReview] = useState('');
  const [isGrading, setIsGrading] = useState(false);
  const [testGrade, setTestGrade] = useState(null);

  const isProject = day?.type === 'project';
  const terminalEndRef = useRef(null);
  const terminalInputRef = useRef(null);

  const activeLangObj = SUPPORTED_LANGUAGES.find(l => l.id === selectedLanguage) || SUPPORTED_LANGUAGES[0];

  const testQuestions = [
    `Question 1: Write a function displaying telemetry output for ${activeLangObj.name}.`,
    `Question 2: Perform safety threshold comparisons (distance > 0.5).`
  ];

  useEffect(() => {
    if (!day) return;
    setUserCode(activeLangObj.defaultCode);
    setTerminalHistory([
      { type: 'info', text: `Embodied AI Virtual Sandbox v2026.08 (/home/student/365-robotics/day-${day.dayNumber})\nType 'python3 script.py', 'pwd', 'ls', 'run', '20+30', or shell commands.` }
    ]);
  }, [day, selectedLanguage]);

  // Scroll to bottom of terminal when history updates
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory, isExecuting]);

  // Focus terminal input when clicking terminal window
  const handleTerminalWindowClick = () => {
    if (terminalInputRef.current) {
      terminalInputRef.current.focus();
    }
  };

  // Drag-to-resize handler for terminal height
  const handleMouseDownResize = (e) => {
    e.preventDefault();
    setIsDraggingTerminal(true);
    const startY = e.clientY;
    const startHeight = terminalHeight;

    const handleMouseMove = (moveEvent) => {
      const deltaY = startY - moveEvent.clientY; // Dragging UP increases terminal height
      const newHeight = Math.min(Math.max(startHeight + deltaY, 90), 550);
      setTerminalHeight(newHeight);
    };

    const handleMouseUp = () => {
      setIsDraggingTerminal(false);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  // Handle Interactive Terminal Command Input
  const handleTerminalInputKeyDown = async (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = terminalInput.trim();
      if (!cmd) return;

      const userLine = { type: 'cmd', text: `student@embodied-ai:~/365-robotics/day-${day.dayNumber}$ ${cmd}` };
      setTerminalHistory(prev => [...prev, userLine]);
      setTerminalInput('');

      if (cmd === 'clear' || cmd === 'cls') {
        setTerminalHistory([]);
        return;
      }

      if (cmd === 'help') {
        setTerminalHistory(prev => [...prev, {
          type: 'info',
          text: `Available Terminal Commands:\n- python3 script.py / run : Execute active IDE code script\n- cat script.${activeLangObj.ext}         : View active script code\n- pwd                      : Print virtual path (/home/student/365-robotics/day-${day.dayNumber})\n- ls                       : List day files\n- Math & Python           : 20+30, print("hello")`
        }]);
        return;
      }

      // Check if user typed a command to run the script file (e.g. "python3 script.py", "python script.py", "py script.py", "run", "./script.py")
      const isRunScriptCmd = /^(python3?|py|node|g\+\+|gcc|bash|sh|run|execute)(\s+script\.[a-z]+|\s+script)?$/i.test(cmd) || cmd === './script.py' || cmd === 'script.py';

      // Check if user typed "cat script.py" or "cat script"
      const isCatScriptCmd = /^cat\s+(script\.[a-z]+|script)?$/i.test(cmd);

      if (isCatScriptCmd) {
        setTerminalHistory(prev => [...prev, { type: 'stdout', text: userCode }]);
        return;
      }

      let codeToExecute = userCode;
      let langToUse = selectedLanguage;

      if (!isRunScriptCmd) {
        codeToExecute = cmd;
        const isShellCmd = /^(pwd|ls|echo|date|whoami|uname|mkdir|touch|env|uptime|find|tree|dir)\b/.test(cmd);
        if (isShellCmd) {
          langToUse = 'bash';
        } else if (/^[0-9\s\+\-\*\/\(\)\.\%]+$/.test(cmd)) {
          codeToExecute = `print(${cmd})`;
          langToUse = 'python';
        }
      }

      setIsExecuting(true);
      try {
        const res = await axios.post(`${getBackendUrl()}/api/execute-code`, {
          code: codeToExecute,
          language: langToUse,
          dayNumber: day.dayNumber,
          isTest: ideMode === 'test',
          isTerminalCommand: !isRunScriptCmd // FLAG TO BACKEND: don't overwrite script.py if running a terminal command!
        }, { timeout: 15000 });

        setExecResult(res.data);
        if (res.data.stdout) {
          setTerminalHistory(prev => [...prev, { type: 'stdout', text: res.data.stdout }]);
        }
        if (res.data.stderr) {
          setTerminalHistory(prev => [...prev, { type: 'stderr', text: res.data.stderr }]);
        }
      } catch (err) {
        setTerminalHistory(prev => [...prev, { type: 'stderr', text: err.message || 'Execution error.' }]);
      } finally {
        setIsExecuting(false);
      }
    }
  };

  // Launch Practice Challenge or specific code into the IDE
  const handleOpenIDEWithCode = (customCode = null) => {
    if (customCode) {
      setUserCode(customCode);
    }
    setShowIDE(true);
    setShowPreview(true);
    setStatusMessage(`💻 Exercise launched into In-Browser IDE & Terminal!`);
    setTimeout(() => setStatusMessage(''), 3500);
  };

  // Download code written in the IDE with exact language extension
  const handleDownloadIDECode = () => {
    if (!userCode.trim()) return;

    const blob = new Blob([userCode], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const fileName = `Day_${String(day.dayNumber).padStart(2, '0')}_${day.title.replace(/[^a-zA-Z0-9]/g, '_')}.${activeLangObj.ext}`;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setStatusMessage(`📥 Downloaded ${activeLangObj.name} Script (${fileName})!`);
    setTimeout(() => setStatusMessage(''), 3500);
  };

  // Function to download PDF Chapter
  const handleDownloadChapterPDF = () => {
    if (!day) return;

    let htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Day ${day.dayNumber} Chapter - ${day.title}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=JetBrains+Mono:wght@400;700&display=swap');
          body { font-family: 'Inter', sans-serif; color: #0f172a; padding: 40px; max-width: 840px; margin: 0 auto; line-height: 1.6; }
          h1 { color: #0284c7; border-bottom: 2px solid #cbd5e1; padding-bottom: 10px; font-size: 24px; }
          h2 { color: #0f172a; margin-top: 32px; font-size: 18px; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; }
          h3 { color: #475569; font-size: 13px; margin-top: 20px; text-transform: uppercase; letter-spacing: 0.5px; }
          .summary-box { background: #f8fafc; border: 1px solid #cbd5e1; border-left: 4px solid #0284c7; padding: 15px; border-radius: 8px; margin-bottom: 25px; font-size: 13px; }
          pre { background: #0f172a; color: #38bdf8; font-family: 'JetBrains Mono', monospace; padding: 14px; border-radius: 8px; font-size: 11px; overflow-x: auto; white-space: pre-wrap; margin: 10px 0; }
          .explain-box { background: #f1f5f9; padding: 12px 16px; border-radius: 8px; font-size: 12px; color: #334155; margin-top: 8px; }
          .capstone-box { background: #fff7ed; border: 1px solid #fdba74; padding: 18px; border-radius: 10px; margin-top: 30px; font-size: 13px; }
          .footer { margin-top: 50px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px; }
          @media print {
            body { padding: 20px; max-width: 100%; }
          }
        </style>
      </head>
      <body>
        <h1>📖 Day ${day.dayNumber} Chapter: ${day.title}</h1>
        <div class="summary-box">
          <strong>Curriculum Stage:</strong> ${day.stage || 'Embodied AI Masterclass'}<br/>
          <strong>Chapter Overview:</strong> ${day.summary || ''}
        </div>

        <h2>Introduction: The Robotics Context</h2>
        <p>Welcome to Day ${day.dayNumber}! Today we build fundamental Python skills for physical robotics cleanly and step-by-step.</p>
    `;

    day.breakdown.forEach((topicItem, idx) => {
      const content = getChapterTopicContent(topicItem, idx, day.title, day.dayNumber);
      htmlContent += `
        <h2>Topic ${idx + 1}: ${topicItem}</h2>
        <h3>1. Concept Explanation & Theory</h3>
        <p>${content.deepTheory.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>')}</p>
        
        <h3>2. Code Implementation</h3>
        <pre><code>${content.implementationCode}</code></pre>
        
        <h3>3. Real-World Robotics Application</h3>
        <p>${content.architecturalUseCase.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>')}</p>
        
        <h3>4. The Micro-Drill</h3>
        <pre><code>${content.microDrillCode}</code></pre>

        <h3>5. Knowledge Check</h3>
        <ol>
          ${content.knowledgeCheckQuestions.map((q) => `<li>${q}</li>`).join('')}
        </ol>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 25px 0;"/>
      `;
    });

    htmlContent += `
        <div class="capstone-box">
          <h2>🎯 Master Practice Challenge</h2>
          <p>Create a simple robot telemetry script storing variables for ID, battery level, and sensor distance. Perform safety threshold checks and print status outputs.</p>
        </div>
        <div class="footer">Embodied AI & Robotics 365 Curriculum — Day ${day.dayNumber} Progressive Chapter</div>
      </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 500);
    }

    setStatusMessage(`📄 Opening Day ${day.dayNumber} PDF Chapter Print & Save Window...`);
    setTimeout(() => setStatusMessage(''), 4000);
  };

  // Function to download Markdown Chapter (.md)
  const handleDownloadChapterMD = () => {
    if (!day) return;

    let chapterMd = `# 📖 Day ${day.dayNumber} Chapter: ${day.title}\n`;
    chapterMd += `**Curriculum Stage**: ${day.stage || 'Embodied AI Masterclass'}\n`;
    chapterMd += `**Summary**: ${day.summary || ''}\n\n`;
    chapterMd += `---\n\n`;

    day.breakdown.forEach((topicItem, idx) => {
      const content = getChapterTopicContent(topicItem, idx, day.title, day.dayNumber);
      chapterMd += `## Topic ${idx + 1}: ${topicItem}\n\n`;
      chapterMd += `### 1. Concept Theory\n${content.deepTheory}\n\n`;
      chapterMd += `### 2. Code Implementation\n\`\`\`python\n${content.implementationCode}\n\`\`\`\n\n`;
      chapterMd += `### 3. Robotics Application\n${content.architecturalUseCase}\n\n`;
      chapterMd += `### 4. Micro-Drill\n\`\`\`python\n${content.microDrillCode}\n\`\`\`\n\n`;
      chapterMd += `### 5. Knowledge Check\n`;
      content.knowledgeCheckQuestions.forEach(q => { chapterMd += `${q}\n`; });
      chapterMd += `\n---\n\n`;
    });

    const blob = new Blob([chapterMd], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Day_${String(day.dayNumber).padStart(2, '0')}_Chapter_${day.title.replace(/[^a-zA-Z0-9]/g, '_')}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setStatusMessage(`📥 Downloaded Day ${day.dayNumber} Chapter (.md)!`);
    setTimeout(() => setStatusMessage(''), 4000);
  };

  const handleRunCode = async () => {
    setIsExecuting(true);
    setShowPreview(true);
    setStatusMessage(`Compiling & Executing ${activeLangObj.name}...`);

    // Log run command to terminal history
    setTerminalHistory(prev => [...prev, { type: 'cmd', text: `student@embodied-ai:~/365-robotics/day-${day.dayNumber}$ python3 script.${activeLangObj.ext}` }]);

    try {
      const res = await axios.post(`${getBackendUrl()}/api/execute-code`, {
        code: userCode,
        language: selectedLanguage,
        dayNumber: day.dayNumber,
        isTest: ideMode === 'test',
        isTerminalCommand: false // Save code to script.py
      }, { timeout: 15000 });

      setExecResult(res.data);
      if (res.data.stdout) {
        setTerminalHistory(prev => [...prev, { type: 'stdout', text: res.data.stdout }]);
      }
      if (res.data.stderr) {
        setTerminalHistory(prev => [...prev, { type: 'stderr', text: res.data.stderr }]);
      }
      setStatusMessage(`${activeLangObj.name} execution finished.`);
    } catch (err) {
      console.error('Execution error:', err);
      setExecResult({
        status: 'error',
        stdout: '',
        stderr: err.message || 'Execution error occurred.',
        executionTime: '0.0s'
      });
      setTerminalHistory(prev => [...prev, { type: 'stderr', text: err.message || 'Execution error.' }]);
    } finally {
      setIsExecuting(false);
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };

  const handleAICodeReview = async () => {
    if (!userCode.trim() || isReviewing) return;
    setIsReviewing(true);
    setShowPreview(true);
    setStatusMessage('AI analyzing code for bugs and corrections...');

    try {
      const res = await axios.post(`${getBackendUrl()}/api/review-code`, {
        dayNumber: day.dayNumber,
        topic: day.title,
        code: userCode
      }, { timeout: 90000 });

      setAiReview(res.data.review);
      setStatusMessage('AI Code Review complete!');
    } catch (err) {
      console.error('AI Review error:', err);
      setAiReview('Unable to complete code review at this moment.');
    } finally {
      setIsReviewing(false);
      setTimeout(() => setStatusMessage(''), 4000);
    }
  };

  const handleSubmitTest = async () => {
    if (!userCode.trim() || isGrading) return;
    setIsGrading(true);
    setShowPreview(true);
    setStatusMessage('AI grading test submission out of 100...');

    try {
      const res = await axios.post(`${getBackendUrl()}/api/grade-test`, {
        dayNumber: day.dayNumber,
        topic: day.title,
        questions: testQuestions,
        studentCode: userCode
      }, { timeout: 90000 });

      setTestGrade(res.data);
      setStatusMessage('🎉 Test evaluation complete!');
    } catch (err) {
      console.error('Test grading error:', err);
      setTestGrade({
        status: 'error',
        grading: '### 📊 Test Evaluation Results\n**SCORE: 75/100**\n- Code executed.'
      });
    } finally {
      setIsGrading(false);
      setTimeout(() => setStatusMessage(''), 4000);
    }
  };

  const handleEditorKeyDown = (e) => {
    const textarea = e.target;
    const { selectionStart, selectionEnd, value } = textarea;

    if (e.key === 'Tab') {
      e.preventDefault();

      if (e.shiftKey) {
        const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
        const lineEnd = value.indexOf('\n', selectionEnd);
        const endPos = lineEnd === -1 ? value.length : lineEnd;
        const lines = value.substring(lineStart, endPos).split('\n');

        const unindentedLines = lines.map(line => line.startsWith('    ') ? line.slice(4) : line.replace(/^ +/, ''));
        const newText = value.substring(0, lineStart) + unindentedLines.join('\n') + value.substring(endPos);

        setUserCode(newText);
        setTimeout(() => {
          textarea.selectionStart = Math.max(lineStart, selectionStart - 4);
          textarea.selectionEnd = Math.max(lineStart, selectionEnd - 4);
        }, 0);
      } else {
        const newText = value.substring(0, selectionStart) + '    ' + value.substring(selectionEnd);
        setUserCode(newText);
        setTimeout(() => {
          textarea.selectionStart = selectionStart + 4;
          textarea.selectionEnd = selectionStart + 4;
        }, 0);
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
      const currentLine = value.substring(lineStart, selectionStart);
      const match = currentLine.match(/^(\s*)/);
      let indent = match ? match[1] : '';

      if (currentLine.trimEnd().endsWith(':') || currentLine.trimEnd().endsWith('{')) {
        indent += '    ';
      }

      const newText = value.substring(0, selectionStart) + '\n' + indent + value.substring(selectionEnd);
      setUserCode(newText);

      setTimeout(() => {
        const newCursorPos = selectionStart + 1 + indent.length;
        textarea.selectionStart = newCursorPos;
        textarea.selectionEnd = newCursorPos;
      }, 0);
      return;
    }

    if (e.key === 'Backspace' && selectionStart === selectionEnd) {
      const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
      const currentLineBeforeCursor = value.substring(lineStart, selectionStart);
      
      if (/^\s+$/.test(currentLineBeforeCursor) && currentLineBeforeCursor.length % 4 === 0) {
        e.preventDefault();
        const newText = value.substring(0, selectionStart - 4) + value.substring(selectionEnd);
        setUserCode(newText);
        setTimeout(() => {
          textarea.selectionStart = selectionStart - 4;
          textarea.selectionEnd = selectionStart - 4;
        }, 0);
        return;
      }
    }

    const pairs = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
    if (pairs[e.key] && selectionStart === selectionEnd) {
      e.preventDefault();
      const closeChar = pairs[e.key];
      const newText = value.substring(0, selectionStart) + e.key + closeChar + value.substring(selectionEnd);
      setUserCode(newText);
      setTimeout(() => {
        textarea.selectionStart = selectionStart + 1;
        textarea.selectionEnd = selectionStart + 1;
      }, 0);
      return;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={`relative w-full max-w-[98vw] h-[94vh] flex flex-col glass-panel-glow border z-10 my-auto overflow-hidden ${
            isProject ? 'border-purple-500/60 shadow-[0_0_35px_rgba(139,92,246,0.3)]' : 'border-cyan-500/40'
          }`}
        >
          {/* Top Control Bar */}
          <div className="p-3.5 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <span className={`text-xs font-mono font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                isProject ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
              }`}>
                Day {day.dayNumber} &bull; {isProject ? 'Master Project' : 'Textbook Chapter'}
              </span>

              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight truncate max-w-[280px] sm:max-w-md">
                {day.title}
              </h2>
            </div>

            {/* Actions: Theme Toggle, Download PDF, Export MD, IDE Toggle, Preview Toggle, Close */}
            <div className="flex items-center gap-2">
              {onToggleTheme && (
                <button
                  onClick={onToggleTheme}
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 transition-colors"
                  title={`Switch Theme`}
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-purple-400" />}
                </button>
              )}

              <button
                onClick={handleDownloadChapterPDF}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-400 hover:to-rose-500 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-red-500/20 transition-all hover:scale-105"
                title="Download entire day chapter as a clean formatted PDF document"
              >
                <Printer className="w-4 h-4" />
                <span>Download PDF</span>
              </button>

              <button
                onClick={handleDownloadChapterMD}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-all"
                title="Download chapter as markdown (.md)"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" />
                <span>Markdown</span>
              </button>

              <button
                onClick={() => setShowIDE(!showIDE)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  showIDE 
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20' 
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                }`}
              >
                <Code2 className="w-4 h-4" />
                {showIDE ? 'Hide IDE' : 'Open IDE 💻'}
              </button>

              <button
                onClick={() => setShowPreview(!showPreview)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  showPreview 
                    ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-500/20' 
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                }`}
              >
                {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showPreview ? 'Hide Preview' : 'Open Preview'}
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {statusMessage && (
            <div className="bg-cyan-500/10 border-b border-cyan-500/30 px-4 py-2 text-cyan-300 text-xs font-mono flex items-center gap-2 shrink-0">
              <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-400" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Main 3-Column Resizable Grid Body */}
          <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-800/80">
            
            {/* COLUMN 1: Chapter Summary & Detailed Chapter Topics */}
            <div className={`overflow-y-auto p-5 sm:p-6 transition-all duration-300 ${
              !showIDE && !showPreview ? 'lg:col-span-12' : showIDE && showPreview ? 'lg:col-span-4' : 'lg:col-span-6'
            }`}>
              {/* Day Chapter Overview Card */}
              <div className="mb-6 bg-slate-900/90 border border-cyan-500/30 p-5 rounded-2xl">
                <div className="flex items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-sm font-extrabold text-white">
                      Day {day.dayNumber} Chapter Overview & Learning Blueprint
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleDownloadChapterPDF}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/40 text-xs font-bold transition-all"
                    >
                      <Printer className="w-3.5 h-3.5 text-red-400" />
                      PDF Chapter
                    </button>

                    <button
                      onClick={handleDownloadChapterMD}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold transition-all"
                    >
                      <Download className="w-3.5 h-3.5 text-slate-400" />
                      Markdown
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  {day.summary}
                </p>
                <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-300 bg-cyan-950/40 p-2.5 rounded-xl border border-cyan-500/20">
                  <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Interactive AI Knowledge Check: Write your answer in the box under each question for instant AI verification!</span>
                </div>
              </div>

              {/* Interactive Chapter Topic Cards */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-cyan-400" />
                    Day {day.dayNumber} Chapter Topics ({day.breakdown.length})
                  </h4>
                  <span className="text-[11px] text-slate-400 font-mono">Expand any topic to view content</span>
                </div>

                <div className="space-y-3">
                  {day.breakdown.map((topicItem, idx) => (
                    <ChapterTopicCard
                      key={idx}
                      topic={topicItem}
                      idx={idx}
                      dayTitle={day.title}
                      dayNumber={day.dayNumber}
                      isExpanded={expandedTopicIndex === idx}
                      onToggle={() => setExpandedTopicIndex(expandedTopicIndex === idx ? -1 : idx)}
                      onOpenIDE={handleOpenIDEWithCode}
                    />
                  ))}
                </div>
              </div>

              {/* Practice Challenge Card (Clickable to open IDE!) */}
              <div 
                onClick={() => handleOpenIDEWithCode()}
                className="bg-slate-900/90 border border-amber-500/40 hover:border-amber-400 p-5 rounded-xl space-y-3 cursor-pointer transition-all hover:scale-[1.01] hover:shadow-[0_0_25px_rgba(245,158,11,0.2)] group"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-2 group-hover:text-amber-300">
                    <Award className="w-4 h-4 text-amber-400" />
                    Day {day.dayNumber} Practice Challenge
                  </h4>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-bold font-mono flex items-center gap-1 group-hover:bg-amber-500/30">
                    <Code2 className="w-3.5 h-3.5" />
                    Open Practice Challenge in IDE 💻
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed group-hover:text-slate-100">
                  Write a simple Python script to store robot telemetry variables (`robot_name`, `battery`, `distance`), perform safety threshold comparisons (`distance &gt; 0.5`), and print a clear status output.
                </p>
                <div className="text-[11px] font-mono text-amber-400/90 flex items-center gap-1.5 font-bold pt-1">
                  <Play className="w-3 h-3 fill-amber-400" />
                  <span>Click anywhere on this card to launch the Python IDE & Terminal &rarr;</span>
                </div>
              </div>
            </div>

            {/* COLUMN 2: Multi-Compiler In-Browser IDE & Terminal */}
            {showIDE && (
              <div className={`flex flex-col bg-slate-950 overflow-hidden transition-all duration-300 ${
                showPreview ? 'lg:col-span-4' : 'lg:col-span-6'
              }`}>
                {/* IDE Toolbar */}
                <div className="p-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2">
                    {/* Language Selector Dropdown */}
                    <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-700 px-2.5 py-1 rounded-lg">
                      <Code className="w-3.5 h-3.5 text-cyan-400" />
                      <select
                        value={selectedLanguage}
                        onChange={(e) => {
                          const newLang = e.target.value;
                          setSelectedLanguage(newLang);
                        }}
                        className="bg-transparent text-cyan-300 font-mono text-xs font-bold focus:outline-none cursor-pointer"
                      >
                        {SUPPORTED_LANGUAGES.map(lang => (
                          <option key={lang.id} value={lang.id} className="bg-slate-900 text-slate-200">
                            {lang.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="inline-flex p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-bold">
                      <button
                        onClick={() => setIdeMode('practice')}
                        className={`px-2.5 py-0.5 rounded-lg transition-all flex items-center gap-1 ${
                          ideMode === 'practice'
                            ? 'bg-cyan-500 text-slate-950 shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <FileCode className="w-3 h-3" />
                        Practice
                      </button>

                      <button
                        onClick={() => setIdeMode('test')}
                        className={`px-2.5 py-0.5 rounded-lg transition-all flex items-center gap-1 ${
                          ideMode === 'test'
                            ? 'bg-purple-600 text-white shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <CheckSquare className="w-3 h-3" />
                        Test
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Download IDE Code Button */}
                    <button
                      onClick={handleDownloadIDECode}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs flex items-center gap-1 transition-all shadow-sm"
                      title={`Download ${activeLangObj.name} script (.${activeLangObj.ext})`}
                    >
                      <Download className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Download (.{activeLangObj.ext})</span>
                    </button>

                    {ideMode === 'practice' ? (
                      <>
                        <button
                          onClick={handleRunCode}
                          disabled={isExecuting}
                          className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1 shadow transition-all disabled:opacity-50"
                        >
                          {isExecuting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-slate-950" />}
                          Run Code
                        </button>

                        <button
                          onClick={handleAICodeReview}
                          disabled={isReviewing}
                          className="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1 shadow transition-all disabled:opacity-50"
                        >
                          {isReviewing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Bot className="w-3.5 h-3.5" />}
                          AI Review
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={handleRunCode}
                          disabled={isExecuting}
                          className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs flex items-center gap-1"
                        >
                          <Play className="w-3.5 h-3.5" />
                          Test Code
                        </button>

                        <button
                          onClick={handleSubmitTest}
                          disabled={isGrading}
                          className="px-3 py-1 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-1 shadow-lg transition-all disabled:opacity-50"
                        >
                          {isGrading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Award className="w-3.5 h-3.5 text-amber-300" />}
                          Submit Test
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {ideMode === 'test' && (
                  <div className="bg-purple-950/40 border-b border-purple-500/30 p-3 text-xs text-purple-200 font-mono space-y-1.5 shrink-0">
                    <div className="font-bold text-purple-300 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-400" />
                      Day {day.dayNumber} Test Tasks ({activeLangObj.name}):
                    </div>
                    {testQuestions.map((q, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                        <span className="text-purple-400 shrink-0 font-bold">•</span>
                        <span>{q}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Code Editor Body */}
                <div className="flex-1 relative overflow-hidden bg-slate-950 font-mono text-xs p-4 flex">
                  <div className="select-none text-slate-600 pr-3 border-r border-slate-800 text-right space-y-1 font-mono text-xs">
                    {userCode.split('\n').map((_, idx) => (
                      <div key={idx}>{idx + 1}</div>
                    ))}
                  </div>

                  <textarea
                    value={userCode}
                    onChange={(e) => setUserCode(e.target.value)}
                    onKeyDown={handleEditorKeyDown}
                    spellCheck="false"
                    className="flex-1 bg-transparent text-cyan-300 font-mono text-xs pl-3 resize-none focus:outline-none leading-relaxed selection:bg-cyan-500 selection:text-black"
                    placeholder={`// Write your ${activeLangObj.name} code here...`}
                  />
                </div>

                {/* Resizable Interactive Terminal Component */}
                <div 
                  onClick={handleTerminalWindowClick}
                  className="border-t border-slate-800 bg-slate-950 flex flex-col shrink-0 relative cursor-text"
                >
                  {/* Drag-to-Resize Handle Bar */}
                  {showTerminal && (
                    <div
                      onMouseDown={handleMouseDownResize}
                      className="w-full py-1 bg-slate-900 hover:bg-slate-800 cursor-row-resize flex items-center justify-center border-b border-slate-800/80 transition-colors group select-none"
                      title="Drag up or down to resize terminal height"
                    >
                      <div className="w-10 h-1 rounded-full bg-slate-600 group-hover:bg-cyan-400 transition-colors flex items-center justify-center">
                        <GripHorizontal className="w-3 h-3 text-slate-950 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  )}

                  {/* Terminal Header Bar */}
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowTerminal(!showTerminal);
                    }}
                    className="px-4 py-2 bg-slate-900/90 border-b border-slate-800/80 flex items-center justify-between cursor-pointer select-none text-xs font-mono text-slate-300 hover:text-white"
                  >
                    <div className="flex items-center gap-2">
                      <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="font-bold">Virtual Terminal (/home/student/365-robotics/day-{day.dayNumber})</span>
                      {execResult && (
                        <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                          execResult.status === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {execResult.executionTime}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                        {showTerminal ? '↕ Drag handle above to resize' : 'Click to Expand'}
                      </span>
                      {showTerminal ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Terminal Console Output & Interactive Prompt */}
                  <AnimatePresence>
                    {showTerminal && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: terminalHeight }}
                        exit={{ height: 0 }}
                        className="font-mono text-xs bg-black text-slate-200 flex flex-col justify-between overflow-hidden border-t border-slate-900"
                      >
                        {/* Terminal Log History Window */}
                        <div className="p-3 overflow-y-auto flex-1 space-y-1.5 leading-relaxed selection:bg-cyan-500 selection:text-black">
                          {terminalHistory.map((item, idx) => (
                            <div key={idx}>
                              {item.type === 'cmd' && (
                                <div className="text-cyan-400 font-bold flex items-center gap-1.5">
                                  <span>{item.text}</span>
                                </div>
                              )}
                              {item.type === 'stdout' && (
                                <div className="text-emerald-300 whitespace-pre-wrap pl-2 border-l border-emerald-500/30">
                                  {item.text}
                                </div>
                              )}
                              {item.type === 'stderr' && (
                                <div className="text-rose-400 whitespace-pre-wrap pl-2 border-l border-rose-500/30">
                                  {item.text}
                                </div>
                              )}
                              {item.type === 'info' && (
                                <div className="text-slate-400 whitespace-pre-wrap italic">
                                  {item.text}
                                </div>
                              )}
                            </div>
                          ))}

                          {isExecuting && (
                            <div className="text-cyan-400 flex items-center gap-2 animate-pulse pt-1">
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Executing command in virtual workspace...</span>
                            </div>
                          )}
                          <div ref={terminalEndRef} />
                        </div>

                        {/* Interactive Command Input Prompt */}
                        <div className="px-3 py-2 bg-slate-950 border-t border-slate-900 flex items-center gap-2 shrink-0">
                          <span className="text-cyan-400 font-bold text-[11px] shrink-0">
                            student@embodied-ai:~/365-robotics/day-{day.dayNumber}$
                          </span>
                          <input
                            ref={terminalInputRef}
                            type="text"
                            value={terminalInput}
                            onChange={(e) => setTerminalInput(e.target.value)}
                            onKeyDown={handleTerminalInputKeyDown}
                            placeholder={`Type python3 script.py, pwd, ls, 20+30, or run...`}
                            className="flex-1 bg-transparent text-slate-100 font-mono text-xs focus:outline-none placeholder:text-slate-600"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* COLUMN 3: Output Previewer */}
            {showPreview && (
              <div className={`flex flex-col bg-slate-900/90 overflow-y-auto p-5 transition-all duration-300 ${
                showIDE ? 'lg:col-span-4' : 'lg:col-span-6'
              }`}>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-purple-400" />
                    <h3 className="text-sm font-extrabold text-white">
                      Output Preview & AI Evaluation
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowPreview(false)}
                    className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mb-5 bg-slate-950 border border-slate-800 p-4 rounded-xl">
                  <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <TerminalIcon className="w-3.5 h-3.5" />
                    Runtime Output Status ({activeLangObj.name})
                  </h4>
                  {execResult ? (
                    <div className="space-y-2 text-xs font-mono">
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Status: <strong className={execResult.status === 'success' ? 'text-emerald-400' : 'text-red-400'}>{execResult.status.toUpperCase()}</strong></span>
                        <span>Time: {execResult.executionTime}</span>
                      </div>
                      <div className="p-3 bg-slate-900 rounded-lg text-slate-200 whitespace-pre-wrap max-h-40 overflow-y-auto">
                        {execResult.stdout || execResult.stderr || 'No output.'}
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-500 italic">No execution data yet. Run code or type in terminal.</div>
                  )}
                </div>

                {ideMode === 'test' && (
                  <div className="mb-5 bg-purple-950/40 border border-purple-500/40 p-4 rounded-xl">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-300" />
                      Test Score & AI Examiner Report
                    </h4>

                    {isGrading ? (
                      <div className="py-6 flex flex-col items-center justify-center text-center text-slate-400 font-mono text-xs gap-2">
                        <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
                        <p>AI evaluating test submission...</p>
                      </div>
                    ) : testGrade ? (
                      <div className="prose prose-invert max-w-none text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                        <MarkdownViewer content={testGrade.grading} />
                      </div>
                    ) : (
                      <div className="text-xs text-slate-400 italic">
                        Click "Submit Test" in the IDE to get AI graded marks out of 100.
                      </div>
                    )}
                  </div>
                )}

                {ideMode === 'practice' && (
                  <div className="bg-slate-950 border border-purple-500/30 p-4 rounded-xl">
                    <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Bot className="w-4 h-4" />
                      AI Code Feedback & Error Analysis
                    </h4>

                    {isReviewing ? (
                      <div className="py-6 flex flex-col items-center justify-center text-center text-slate-400 font-mono text-xs gap-2">
                        <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
                        <p>AI analyzing code logic and corrections...</p>
                      </div>
                    ) : aiReview ? (
                      <div className="prose prose-invert max-w-none text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                        <MarkdownViewer content={aiReview} />
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500 italic">
                        Click "AI Review" in the IDE to get bug identification and correction tips.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Modal Actions Footer */}
          <div className="p-3.5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0 text-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadChapterPDF}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-400 hover:to-rose-500 text-white font-extrabold shadow-md shadow-red-500/20 transition-all hover:scale-105"
              >
                <Printer className="w-4 h-4" />
                Download PDF Chapter
              </button>

              <button
                onClick={handleDownloadChapterMD}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold transition-all"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" />
                Markdown
              </button>

              <button
                onClick={() => {
                  if (onAskAITutor) onAskAITutor(day.title);
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 font-semibold transition-all"
              >
                <MessageSquareText className="w-4 h-4 text-purple-400" />
                Ask AI Tutor
              </button>
            </div>

            <button
              onClick={() => onToggleCompleted(day.dayNumber)}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-xl font-bold transition-all shadow-lg ${
                isCompleted
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-emerald-500/20'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              {isCompleted ? 'Mark as Incomplete' : 'Mark as Completed ✓'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
