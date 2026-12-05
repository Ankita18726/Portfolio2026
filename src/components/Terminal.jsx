import { useEffect, useRef, useState } from 'react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const INITIAL_SCRIPT = [
  {
    cmd: 'whoami',
    output: [
      { text: 'Computer Engineering Student', tone: 'highlight' },
      { text: 'Full-Stack Developer', tone: 'normal' },
      { text: 'AI/ML Enthusiast', tone: 'normal' },
      { text: 'Problem Solver', tone: 'normal' },
    ],
  },
  {
    cmd: 'current_focus',
    output: [
      { text: 'Building intelligent applications', tone: 'success' },
      { text: 'Exploring AI/ML and cloud technologies', tone: 'normal' },
    ],
  },
];

const COMMAND_MAP = {
  help: [
    { text: 'Available commands:', tone: 'highlight' },
    { text: '  whoami         - Developer identity & roles', tone: 'normal' },
    { text: '  current_focus  - Active engineering focus', tone: 'normal' },
    { text: '  education      - Academic profile @ DBIT', tone: 'normal' },
    { text: '  skills         - Core stack summary', tone: 'normal' },
    { text: '  projects       - Featured builds (01-04)', tone: 'normal' },
    { text: '  contact        - Email, GitHub & LinkedIn', tone: 'normal' },
    { text: '  clear          - Reset terminal output', tone: 'normal' },
  ],
  whoami: INITIAL_SCRIPT[0].output,
  current_focus: INITIAL_SCRIPT[1].output,
  education: [
    { text: 'Don Bosco Institute of Technology (DBIT), Mumbai', tone: 'highlight' },
    { text: 'B.E. Computer Engineering (2023 - Present) | CGPA: 9.67', tone: 'success' },
    { text: 'HSC: 82% (2023) | SSC: 96% (2021) | No backlogs', tone: 'normal' },
  ],
  skills: [
    { text: 'Languages: Java, Python, JavaScript, C, SQL', tone: 'normal' },
    { text: 'Web & Backend: React, Node.js, Spring, REST APIs, HTML5/CSS3', tone: 'normal' },
    { text: 'Cloud & DB: AWS (S3, Lambda, Glue, IAM), MongoDB, MySQL, Firebase', tone: 'highlight' },
    { text: 'Problem Solving: 150+ LeetCode problems solved', tone: 'success' },
  ],
  projects: [
    { text: '[01] AI-Powered Plagiarism Detection & Text Humanization Platform', tone: 'highlight' },
    { text: '[02] Financial Fraud Detection via Transaction Graphs (GraphSAGE/GAT)', tone: 'normal' },
    { text: '[03] Event-Driven Serverless Data Analytics Pipeline (AWS)', tone: 'normal' },
    { text: '[04] Elder Care Harmony - Full-Stack Healthcare Platform', tone: 'normal' },
  ],
  contact: [
    { text: 'Email:    agadre412@gmail.com', tone: 'highlight' },
    { text: 'GitHub:   github.com/Ankita18726', tone: 'normal' },
    { text: 'LinkedIn: linkedin.com/in/ankita-gadre', tone: 'normal' },
  ],
};

export default function Terminal() {
  const reducedMotion = useReducedMotionSafe();
  const [history, setHistory] = useState(() => (reducedMotion ? INITIAL_SCRIPT : []));
  const [typingCmd, setTypingCmd] = useState('');
  const [scriptDone, setScriptDone] = useState(() => reducedMotion);
  const [userInput, setUserInput] = useState('');
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    let cancelled = false;
    const timeouts = [];

    const wait = (ms) =>
      new Promise((resolve) => {
        const id = window.setTimeout(resolve, ms);
        timeouts.push(id);
      });

    async function runBootScript() {
      await wait(450);
      for (let i = 0; i < INITIAL_SCRIPT.length; i++) {
        if (cancelled) return;
        const step = INITIAL_SCRIPT[i];
        for (let c = 1; c <= step.cmd.length; c++) {
          if (cancelled) return;
          setTypingCmd(step.cmd.slice(0, c));
          await wait(52);
        }
        await wait(240);
        if (cancelled) return;
        setTypingCmd('');
        setHistory((prev) => [...prev, step]);
        await wait(380);
      }
      if (!cancelled) {
        setScriptDone(true);
      }
    }

    runBootScript();

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history, typingCmd]);

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      return;
    }

    const matched = COMMAND_MAP[trimmed];
    const output = matched || [
      { text: `command not found: ${trimmed}. Type "help" for available commands.`, tone: 'normal' },
    ];

    setHistory((prev) => [...prev, { cmd: trimmed, output }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(userInput);
    setUserInput('');
  };

  return (
    <div
      className="terminal-window"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Interactive developer terminal"
    >
      <div className="terminal-titlebar">
        <div className="terminal-controls" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="terminal-title">ankita@portfolio: ~</span>
        <span className="terminal-hint">interactive zsh</span>
      </div>

      <div className="terminal-body" ref={bodyRef}>
        {history.map((entry, idx) => (
          <div className="terminal-block" key={`${entry.cmd}-${idx}`}>
            <div className="terminal-cmd-line">
              <span className="terminal-prompt">ankita@portfolio:</span>
              <span className="terminal-path">~$</span>
              <span>{entry.cmd}</span>
            </div>
            <div className="terminal-output">
              {entry.output.map((line, lineIdx) => (
                <span
                  key={lineIdx}
                  className={`terminal-output-line ${
                    line.tone === 'highlight'
                      ? 'is-highlight'
                      : line.tone === 'success'
                      ? 'is-success'
                      : ''
                  }`}
                >
                  {line.text}
                </span>
              ))}
            </div>
          </div>
        ))}

        {!scriptDone && (
          <div className="terminal-cmd-line">
            <span className="terminal-prompt">ankita@portfolio:</span>
            <span className="terminal-path">~$</span>
            <span>{typingCmd}</span>
            <span className="cursor-blink" aria-hidden="true" />
          </div>
        )}

        {scriptDone && (
          <form className="terminal-input-form" onSubmit={handleSubmit}>
            <span className="terminal-prompt">ankita@portfolio:</span>
            <span className="terminal-path">~$</span>
            <label htmlFor="hero-terminal-input" className="sr-only">
              Type a terminal command such as help, skills, or projects
            </label>
            <input
              id="hero-terminal-input"
              ref={inputRef}
              type="text"
              className="terminal-input"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="type 'help'..."
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        )}
      </div>

      <div className="terminal-quick-cmds">
        {['help', 'skills', 'projects', 'education', 'clear'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="terminal-chip"
            onClick={(e) => {
              e.stopPropagation();
              setScriptDone(true);
              executeCommand(cmd);
            }}
          >
            $ {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
