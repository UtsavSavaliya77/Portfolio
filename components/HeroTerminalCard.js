"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowCounterClockwise,
  Check,
  Code,
  Copy,
  EnvelopeSimple,
  TerminalWindow,
} from "@phosphor-icons/react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import StarBorder from "@/components/reactbits/StarBorder";
import { educationEntries } from "@/data/education";
import { workExperience } from "@/data/experience";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { skillCategories } from "@/data/skills";

const TABS = [
  { id: "code", label: "utsav.js", icon: Code },
  { id: "terminal", label: "cmd.exe", icon: TerminalWindow },
];

const QUICK_CMDS = ["help", "whoami", "projects", "skills", "cls"];
const VALID_SECTIONS = new Set([
  "home",
  "about",
  "experience",
  "projects",
  "skills",
  "contact",
]);

function buildCodeLines() {
  const latestRole = workExperience[0];
  const currentEdu = educationEntries[0];

  return [
    [
      { text: "const ", cls: "text-accent-secondary" },
      { text: "developer", cls: "text-text" },
      { text: " = {", cls: "text-muted" },
    ],
    [
      { text: "  name: ", cls: "text-muted" },
      { text: `"${siteConfig.name}"`, cls: "text-accent-text" },
      { text: ",", cls: "text-muted" },
    ],
    [
      { text: "  role: ", cls: "text-muted" },
      { text: `"${siteConfig.role}"`, cls: "text-text" },
      { text: ",", cls: "text-muted" },
    ],
    [
      { text: "  location: ", cls: "text-muted" },
      { text: `"${siteConfig.location}"`, cls: "text-text" },
      { text: ",", cls: "text-muted" },
    ],
    [
      { text: "  experience: ", cls: "text-muted" },
      {
        text: `"${latestRole?.shortCompany} (${latestRole?.employmentType})"`,
        cls: "text-text",
      },
      { text: ",", cls: "text-muted" },
    ],
    [
      { text: "  education: ", cls: "text-muted" },
      { text: `"B.E. CST · ${currentEdu?.institution}"`, cls: "text-text" },
      { text: ",", cls: "text-muted" },
    ],
    [
      { text: "  available: ", cls: "text-muted" },
      { text: "true", cls: "text-accent-text" },
    ],
    [{ text: "};", cls: "text-muted" }],
  ];
}

function computeTypedLines(codeLines, charBudget) {
  let remaining = charBudget;
  let activeLineIndex = 0;

  const lines = codeLines.map((tokens, lineIdx) => {
    const slicedTokens = [];
    for (const token of tokens) {
      if (remaining <= 0) break;
      const slice = token.text.slice(0, remaining);
      remaining -= slice.length;
      if (slice.length > 0) {
        slicedTokens.push({ text: slice, cls: token.cls });
        activeLineIndex = lineIdx;
      }
    }
    return slicedTokens;
  });

  return { renderedLines: lines, activeLineIndex };
}

function getInitialHistory() {
  const latestRole = workExperience[0];
  return [
    {
      id: "boot-1",
      type: "system",
      lines: [
        "Utsav Portfolio CMD [Version 1.0]",
        'E:\\Portfolio> Type "help" or click a command below.',
      ],
    },
    {
      id: "boot-whoami",
      type: "entry",
      command: "whoami",
      output: [
        `${siteConfig.name} — ${siteConfig.role} (${siteConfig.location})`,
        `${latestRole?.role} @ ${latestRole?.shortCompany} · ${projects.length} Projects`,
      ],
    },
  ];
}

export default function HeroTerminalCard() {
  const shouldReduceMotion = useReducedMotion();
  const codeLines = useMemo(() => buildCodeLines(), []);
  const totalChars = useMemo(
    () =>
      codeLines.reduce(
        (sum, tokens) =>
          sum + tokens.reduce((lineSum, token) => lineSum + token.text.length, 0),
        0
      ),
    [codeLines]
  );

  const [activeTab, setActiveTab] = useState("code");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Code typing animation state
  const [typedChars, setTypedChars] = useState(() =>
    shouldReduceMotion ? totalChars : 0
  );

  // Interactive CMD terminal state
  const [cmdHistory, setCmdHistory] = useState(() => getInitialHistory());
  const [cmdInput, setCmdInput] = useState("");
  const [pastCommands, setPastCommands] = useState(["whoami"]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [typingCommand, setTypingCommand] = useState(null);

  const terminalViewportRef = useRef(null);
  const cmdInputRef = useRef(null);
  const entryCounterRef = useRef(0);

  // Drive character-by-character typing animation when utsav.js tab is active
  useEffect(() => {
    if (activeTab !== "code") return undefined;
    if (shouldReduceMotion) return undefined;
    if (typedChars >= totalChars) return undefined;

    const timer = setTimeout(() => {
      setTypedChars((prev) => Math.min(totalChars, prev + 2));
    }, 24);

    return () => clearTimeout(timer);
  }, [activeTab, shouldReduceMotion, totalChars, typedChars]);

  // Keep CMD output scrolled to latest entry
  useEffect(() => {
    if (activeTab !== "terminal") return;
    const viewport = terminalViewportRef.current;
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  }, [activeTab, cmdHistory, typingCommand]);

  const scrollToSection = useCallback(
    (sectionId) => {
      const el =
        typeof document !== "undefined"
          ? document.getElementById(sectionId)
          : null;
      if (!el) return;
      if (sectionId === "home") {
        window.scrollTo({
          top: 0,
          behavior: shouldReduceMotion ? "auto" : "smooth",
        });
        window.history.replaceState(null, "", "/");
      } else {
        el.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "start",
        });
        window.history.replaceState(null, "", `/#${sectionId}`);
      }
    },
    [shouldReduceMotion]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  const handleTabSwitch = (tabId) => {
    setActiveTab(tabId);
    if (tabId === "code") {
      setTypedChars(shouldReduceMotion ? totalChars : 0);
    }
  };

  const handleReplayCode = () => {
    setTypedChars(shouldReduceMotion ? totalChars : 0);
  };

  const buildCommandOutput = useCallback(
    (rawCommand) => {
      const trimmed = rawCommand.trim();
      const lower = trimmed.toLowerCase();
      const [cmd, arg] = lower.split(/\s+/);

      if (!cmd) return [];

      if (cmd === "help") {
        return [
          "Commands: whoami, dir, projects, skills, experience,",
          "          education, email, goto <section>, cls",
        ];
      }

      if (cmd === "whoami") {
        return [
          `${siteConfig.name} — ${siteConfig.role} (${siteConfig.location})`,
          `Status: ${siteConfig.availabilityText}`,
        ];
      }

      if (cmd === "dir" || cmd === "ls") {
        return [
          " Directory of E:\\Portfolio",
          "  <DIR>   about       <DIR>   experience",
          "  <DIR>   projects    <DIR>   skills",
          "  <DIR>   contact     <FILE>  CV_Utsav_Rajeshbhai_Savaliya_LJIET.pdf",
        ];
      }

      if (cmd === "projects") {
        return projects.map(
          (p) => `  ${p.index}  ${p.name} [${p.category}] - ${p.subtitle}`
        );
      }

      if (cmd === "skills") {
        const labels = {
          frontend: "Frontend",
          backend: "Backend",
          database: "Database",
          tools: "Dev Tools",
        };
        return skillCategories.flatMap((cat) => {
          const label = labels[cat.id] || cat.title.split(" ")[0];
          const names = cat.skills.map((s) => s.name);
          if (names.length <= 3) {
            return [`  ${label.padEnd(10, " ")} -> ${names.join(", ")}`];
          }
          const mid = Math.ceil(names.length / 2);
          return [
            `  ${label.padEnd(10, " ")} -> ${names.slice(0, mid).join(", ")},`,
            `                ${names.slice(mid).join(", ")}`,
          ];
        });
      }

      if (cmd === "experience") {
        const exp = workExperience[0];
        return [
          `${exp?.role} @ ${exp?.company}`,
          `${exp?.duration} (${exp?.employmentType})`,
        ];
      }

      if (cmd === "education") {
        const edu = educationEntries[0];
        return [`${edu?.degree}`, `${edu?.institution} (${edu?.duration})`];
      }

      if (cmd === "email") {
        navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
        return [
          `Email: ${siteConfig.email} (copied to clipboard)`,
        ];
      }

      if (cmd === "goto" || cmd === "cd") {
        const target = (arg || "").replace(/^#/, "");
        if (VALID_SECTIONS.has(target)) {
          scrollToSection(target);
          return [`Navigating to #${target}...`];
        }
        return [
          `Unknown section "${arg || ""}". Try: about, experience, projects, skills, contact`,
        ];
      }

      return [
        `'${trimmed}' is not recognized as an internal or external command.`,
        'Type "help" to see available commands.',
      ];
    },
    [scrollToSection]
  );

  const commitCommand = useCallback(
    (rawCommand) => {
      const trimmed = rawCommand.trim();
      if (!trimmed) return;

      const lower = trimmed.toLowerCase();
      setPastCommands((prev) => [trimmed, ...prev.slice(0, 19)]);
      setHistoryCursor(-1);

      if (lower === "cls" || lower === "clear") {
        setCmdHistory([]);
        return;
      }

      const output = buildCommandOutput(trimmed);
      entryCounterRef.current += 1;
      const nextId = `cmd-${entryCounterRef.current}`;
      setCmdHistory((prev) => [
        ...prev,
        { id: nextId, type: "entry", command: trimmed, output },
      ]);
    },
    [buildCommandOutput]
  );

  // Quick-chip animated CMD typing effect
  useEffect(() => {
    if (!typingCommand) return undefined;

    if (typingCommand.typed.length < typingCommand.full.length) {
      const t = setTimeout(() => {
        setTypingCommand((prev) =>
          prev
            ? {
                ...prev,
                typed: prev.full.slice(0, prev.typed.length + 1),
              }
            : null
        );
      }, 32);
      return () => clearTimeout(t);
    }

    const doneTimer = setTimeout(() => {
      const cmdToRun = typingCommand.full;
      setTypingCommand(null);
      commitCommand(cmdToRun);
    }, 110);

    return () => clearTimeout(doneTimer);
  }, [commitCommand, typingCommand]);

  const handleQuickCmd = (commandText) => {
    if (typingCommand) return;
    if (shouldReduceMotion) {
      commitCommand(commandText);
      return;
    }
    setTypingCommand({ full: commandText, typed: "" });
  };

  const handleCmdSubmit = (e) => {
    e.preventDefault();
    if (typingCommand) return;
    const trimmed = cmdInput.trim();
    if (!trimmed) return;
    setCmdInput("");
    commitCommand(trimmed);
  };

  const handleCmdKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (pastCommands.length === 0) return;
      const nextIdx = Math.min(pastCommands.length - 1, historyCursor + 1);
      setHistoryCursor(nextIdx);
      setCmdInput(pastCommands[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setCmdInput("");
      } else {
        const nextIdx = historyCursor - 1;
        setHistoryCursor(nextIdx);
        setCmdInput(pastCommands[nextIdx]);
      }
    }
  };

  // Compute visible slice of syntax-highlighted tokens up to typedChars
  const effectiveTyped = shouldReduceMotion ? totalChars : typedChars;
  const { renderedLines, activeLineIndex } = useMemo(
    () => computeTypedLines(codeLines, effectiveTyped),
    [codeLines, effectiveTyped]
  );

  const isTypingFinished = effectiveTyped >= totalChars;

  return (
    <SpotlightCard className="overflow-hidden p-0 hover:border-text/25">
      {/* Terminal Window Chrome Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-bg-secondary px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-border-subtle" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-subtle" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          </span>
          <span className="truncate font-mono text-[11px] tracking-wide text-muted">
            {activeTab === "terminal" ? "E:\\Portfolio" : "~/portfolio/utsav.js"}
          </span>
        </div>

        {/* Mode Switch Tabs */}
        <div
          className="flex items-center gap-1.5"
          role="tablist"
          aria-label="Developer card view"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <StarBorder
                key={tab.id}
                as="button"
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTabSwitch(tab.id)}
                radius={999}
                stars={1}
                duration={3.8}
                glow={0.45}
                hover="lap"
                clickPulse
                backgroundColor={
                  active
                    ? "color-mix(in srgb, var(--accent) 16%, var(--surface))"
                    : "var(--surface)"
                }
                textColor={active ? "var(--accent-text)" : "var(--muted)"}
                borderColor={
                  active
                    ? "color-mix(in srgb, var(--accent) 45%, transparent)"
                    : "var(--border-subtle)"
                }
                className="gap-1.5 px-2.5 py-1 font-mono text-[11px] font-medium"
              >
                <Icon size={12} weight="duotone" />
                <span>{tab.label}</span>
              </StarBorder>
            );
          })}
        </div>
      </div>

      {/* Main Code / CMD Content */}
      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {activeTab === "code" ? (
            <motion.div
              key="code-tab"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative flex h-[238px] flex-col justify-between rounded-xl border border-border-subtle bg-bg-secondary p-3.5 font-mono text-[12px] leading-[1.6]"
            >
              <div className="space-y-0.5 overflow-hidden">
                {codeLines.map((_, idx) => {
                  const tokens = renderedLines[idx];
                  const isCurrentLine =
                    idx === activeLineIndex || (effectiveTyped === 0 && idx === 0);
                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="w-4 shrink-0 select-none text-right text-[10px] text-muted/45"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="min-h-[19px] whitespace-pre-wrap break-words">
                        {tokens.map((tok, tokIdx) => (
                          <span key={tokIdx} className={tok.cls}>
                            {tok.text}
                          </span>
                        ))}
                        {isCurrentLine && (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] animate-pulse bg-accent"
                          />
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-border-subtle/70 pt-2 text-[10px] text-muted">
                <span>
                  {isTypingFinished ? "UTF-8 · JavaScript" : "Typing..."}
                </span>
                <StarBorder
                  as="button"
                  type="button"
                  onClick={handleReplayCode}
                  aria-label="Replay code typing animation"
                  radius={999}
                  stars={1}
                  duration={4}
                  glow={0.45}
                  hover="lap"
                  clickPulse
                  backgroundColor="var(--surface)"
                  textColor="var(--muted)"
                  className="gap-1 px-2 py-0.5 font-mono text-[10px] hover:!text-accent-text"
                >
                  <ArrowCounterClockwise size={11} weight="bold" />
                  <span>Replay</span>
                </StarBorder>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="terminal-tab"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => cmdInputRef.current?.focus()}
              className="flex h-[238px] cursor-text flex-col justify-between rounded-xl border border-border-subtle bg-bg p-3.5 font-mono text-[11.5px] leading-relaxed"
            >
              {/* Scrollable CMD History */}
              <div
                ref={terminalViewportRef}
                className="flex-1 space-y-2.5 overflow-x-hidden overflow-y-auto pr-1"
              >
                {cmdHistory.map((item) =>
                  item.type === "system" ? (
                    <div key={item.id} className="text-muted/85">
                      {item.lines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  ) : (
                    <div key={item.id} className="space-y-0.5">
                      <p className="text-text">
                        <span className="text-accent-text">E:\Portfolio&gt;</span>{" "}
                        <span>{item.command}</span>
                      </p>
                      {item.output.map((line, i) => (
                        <p
                          key={i}
                          className="whitespace-pre-wrap break-words text-muted"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  )
                )}

                {typingCommand && (
                  <p className="text-text">
                    <span className="text-accent-text">E:\Portfolio&gt;</span>{" "}
                    <span>{typingCommand.typed}</span>
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] animate-pulse bg-accent"
                    />
                  </p>
                )}
              </div>

              {/* Interactive CMD Prompt + Quick Command Chips */}
              <div className="mt-2 space-y-2 border-t border-border-subtle pt-2">
                <form
                  onSubmit={handleCmdSubmit}
                  className="flex items-center gap-1.5"
                >
                  <span className="shrink-0 text-accent-text">
                    E:\Portfolio&gt;
                  </span>
                  <input
                    ref={cmdInputRef}
                    type="text"
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    onKeyDown={handleCmdKeyDown}
                    aria-label="CMD command input"
                    placeholder="type 'help' & press Enter..."
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full bg-transparent text-text placeholder-muted/55 focus:outline-none"
                  />
                </form>

                <div className="flex flex-wrap items-center gap-1.5">
                  {QUICK_CMDS.map((cmd) => (
                    <StarBorder
                      key={cmd}
                      as="button"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuickCmd(cmd);
                      }}
                      radius={999}
                      stars={1}
                      duration={4}
                      glow={0.4}
                      hover="lap"
                      clickPulse
                      backgroundColor="var(--bg-secondary)"
                      textColor="var(--muted)"
                      className="px-2 py-0.5 font-mono text-[10px] hover:!text-accent-text"
                    >
                      {cmd}
                    </StarBorder>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Actions Footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3.5">
          <StarBorder
            as="button"
            type="button"
            onClick={handleCopyEmail}
            radius={999}
            stars={1}
            duration={4}
            glow={0.5}
            hover="lap"
            clickPulse
            backgroundColor="var(--bg-secondary)"
            className="gap-1.5 px-3 py-1.5 font-mono text-[11px] font-medium transition-colors hover:!text-accent-text"
          >
            {copiedEmail ? (
              <>
                <Check size={13} weight="bold" className="text-accent-text" />
                <span className="text-accent-text">Email Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} weight="duotone" className="text-accent-text" />
                <span>Copy Email</span>
              </>
            )}
          </StarBorder>

          <div className="flex items-center gap-2">
            <StarBorder
              as="button"
              type="button"
              onClick={() => scrollToSection("contact")}
              radius={999}
              stars={1}
              duration={4}
              glow={0.5}
              hover="lap"
              clickPulse
              backgroundColor="color-mix(in srgb, var(--accent) 12%, var(--surface))"
              textColor="var(--accent-text)"
              borderColor="color-mix(in srgb, var(--accent) 40%, transparent)"
              className="gap-1.5 px-3 py-1.5 font-mono text-[11px] font-semibold"
            >
              <EnvelopeSimple size={12} weight="duotone" />
              <span>Hire Me</span>
            </StarBorder>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
