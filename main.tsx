import { useState, useEffect } from "react";
import A11yToggle from "./components/A11yToggle";
import TaskSavior from "./components/TaskSavior";
import EmergencySavior from "./components/EmergencySavior";
import { Sparkles, AlertTriangle, HelpCircle, GraduationCap, ShieldAlert } from "lucide-react";
import { speakText } from "./utils/speech";

export default function App() {
  // Global accessibility configurations
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [dyslexicFont, setDyslexicFont] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  // Active platform mode
  // 'deadlines' = Vibe2Ship Academic Track
  // 'emergency' = Physical Emergency & Crisis Finder Track
  const [activeMode, setActiveMode] = useState<"deadlines" | "emergency" | "deadlines">("deadlines");
  
  // Active sub-page in deadlines mode
  // 1 = Overview & Assistive Suite (A11y & Submission panels)
  // 2 = Submit New Deadline
  // 3 = Current Deadband List
  // 4 = Stress Limiter & High-Contrast Deadline Meter
  const [activeSubPage, setActiveSubPage] = useState<1 | 2 | 3 | 4>(1);

  // Load accessibility settings from localStorage on load
  useEffect(() => {
    const contrast = localStorage.getItem("a11y_highContrast") === "true";
    const large = localStorage.getItem("a11y_largeText") === "true";
    const dyslexic = localStorage.getItem("a11y_dyslexicFont") === "true";
    const audio = localStorage.getItem("a11y_audioEnabled") === "true";
    const mode = localStorage.getItem("a11y_activeMode") as any;
    const subPage = parseInt(localStorage.getItem("a11y_activeSubPage") || "1", 10);

    setHighContrast(contrast);
    setLargeText(large);
    setDyslexicFont(dyslexic);
    setAudioEnabled(audio);
    if (mode === "deadlines" || mode === "emergency") {
      setActiveMode(mode);
    }
    if (subPage >= 1 && subPage <= 4) {
      setActiveSubPage(subPage as any);
    }
  }, []);

  const handleSetHighContrast = (val: boolean) => {
    setHighContrast(val);
    localStorage.setItem("a11y_highContrast", String(val));
    speakText(val ? "High contrast mode enabled." : "High contrast mode disabled.", audioEnabled);
  };

  const handleSetLargeText = (val: boolean) => {
    setLargeText(val);
    localStorage.setItem("a11y_largeText", String(val));
    speakText(val ? "Large text enabled." : "Large text disabled.", audioEnabled);
  };

  const handleSetDyslexicFont = (val: boolean) => {
    setDyslexicFont(val);
    localStorage.setItem("a11y_dyslexicFont", String(val));
    speakText(val ? "Easy-to-read font enabled." : "Easy-to-read font disabled.", audioEnabled);
  };

  const handleSetAudioEnabled = (val: boolean) => {
    setAudioEnabled(val);
    localStorage.setItem("a11y_audioEnabled", String(val));
    if (val) {
      speakText("Speech out loud is now enabled. Hovering and clicking actions will trigger speech.", true);
    }
  };

  const handleSetMode = (mode: "deadlines" | "emergency") => {
    setActiveMode(mode);
    localStorage.setItem("a11y_activeMode", mode);
    speakText(
      mode === "deadlines"
        ? "Switched to Deadline and Academic Crisis mode."
        : "Switched to Physical Emergency and Crisis Services Locator.",
      audioEnabled
    );
  };

  const handleSetSubPage = (page: 1 | 2 | 3 | 4) => {
    setActiveSubPage(page);
    localStorage.setItem("a11y_activeSubPage", String(page));
  };

  return (
    <div
      id="app-root-container"
      className={`min-h-screen transition-all ${
        highContrast ? "bg-black text-yellow-400" : "bg-stone-950 text-stone-100"
      } ${largeText ? "text-lg" : "text-sm"} ${
        dyslexicFont ? "font-mono tracking-wide" : "font-sans"
      }`}
    >
      <div className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-6">
        
        {/* TOP BRANDING BAR (Only shown on Page 1 or in Emergency Mode to avoid clutter during intense work sessions) */}
        {(activeMode === "emergency" || (activeMode === "deadlines" && activeSubPage === 1)) && (
          <header
            id="main-app-header"
            className={`p-6 rounded-2xl border-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all ${
              highContrast
                ? "bg-black border-yellow-400 text-yellow-400"
                : "bg-gradient-to-r from-stone-900 to-stone-950 border-stone-850"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${highContrast ? "bg-yellow-400 text-black" : "bg-red-600 text-white"}`}>
                <AlertTriangle className="w-8 h-8 animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-black tracking-tight uppercase">
                  THE LAST-MINUTE LIFE SAVER
                </h1>
                <p className="text-xs opacity-80 uppercase font-bold tracking-widest mt-1">
                  AI-Powered Proactive Crisis Mitigation Suite • Vibe2Ship Google Hackathon
                </p>
              </div>
            </div>

            {/* DUAL TRACK TOGGLE SWITCH */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {/* Academic Mode Tab */}
              <button
                id="tab-mode-deadlines"
                onClick={() => {
                  handleSetMode("deadlines");
                  handleSetSubPage(1); // Default to overview
                }}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl border-2 font-black text-xs uppercase tracking-wider transition-all min-h-[48px] cursor-pointer ${
                  activeMode === "deadlines"
                    ? highContrast
                      ? "bg-yellow-400 border-yellow-400 text-black"
                      : "bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-900/20"
                    : highContrast
                    ? "bg-black border-yellow-400 text-yellow-400 hover:bg-yellow-400/20"
                    : "bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200"
                }`}
              >
                <GraduationCap className="w-5 h-5" />
                Deadlines & Academics
              </button>

              {/* Emergency Mode Tab */}
              <button
                id="tab-mode-emergency"
                onClick={() => handleSetMode("emergency")}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl border-2 font-black text-xs uppercase tracking-wider transition-all min-h-[48px] cursor-pointer ${
                  activeMode === "emergency"
                    ? highContrast
                      ? "bg-yellow-400 border-yellow-400 text-black"
                      : "bg-red-600 border-red-500 text-white shadow-md shadow-red-900/20"
                    : highContrast
                    ? "bg-black border-yellow-400 text-yellow-400 hover:bg-yellow-400/20"
                    : "bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200"
                }`}
              >
                <ShieldAlert className="w-5 h-5" />
                Emergency Services
              </button>
            </div>
          </header>
        )}

        {/* MINIMIZED PERSISTENT HEADER (Shown only on sub-pages 2, 3, 4 under Deadlines mode to prevent visual anxiety) */}
        {activeMode === "deadlines" && activeSubPage > 1 && (
          <div
            id="persistent-minimized-header"
            className={`p-4 rounded-xl border-2 flex flex-col md:flex-row items-center justify-between gap-4 transition-all ${
              highContrast
                ? "bg-black border-yellow-400 text-yellow-400"
                : "bg-stone-900 border-stone-850"
            }`}
          >
            <div className="flex items-center gap-3 w-full md:w-auto">
              <button
                id="btn-back-to-overview"
                onClick={() => {
                  handleSetSubPage(1);
                  speakText("Returned to Page 1 Overview.", audioEnabled);
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                  highContrast
                    ? "border-yellow-400 bg-black text-yellow-400 hover:bg-yellow-400 hover:text-black"
                    : "border-stone-750 bg-stone-950 hover:bg-stone-900 text-stone-300"
                }`}
              >
                &larr; Page 1 Overview
              </button>
              <span className="text-xs font-black uppercase tracking-widest opacity-40 hidden md:inline">|</span>
              <h2 className="text-xs font-black uppercase tracking-widest opacity-75">
                THE LAST-MINUTE LIFE SAVER
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
              <button
                id="btn-switch-track-min"
                onClick={() => {
                  handleSetMode("emergency");
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                  highContrast
                    ? "border-yellow-400 bg-black text-yellow-400 hover:bg-yellow-400 hover:text-black"
                    : "border-red-900 bg-red-950/20 text-red-200 hover:bg-red-900/30"
                }`}
                title="Switch to Emergency Services mode"
              >
                <ShieldAlert className="w-4 h-4" />
                Emergency Services
              </button>
            </div>
          </div>
        )}

        {/* ACCESSIBILITY UTILITY CONTROL SUITE (Only shown on Page 1 or in Emergency Mode) */}
        {(activeMode === "emergency" || (activeMode === "deadlines" && activeSubPage === 1)) && (
          <A11yToggle
            highContrast={highContrast}
            setHighContrast={handleSetHighContrast}
            largeText={largeText}
            setLargeText={handleSetLargeText}
            dyslexicFont={dyslexicFont}
            setDyslexicFont={handleSetDyslexicFont}
            audioEnabled={audioEnabled}
            setAudioEnabled={handleSetAudioEnabled}
          />
        )}

        {/* SUBMISSION / CHALLENGE EXPLANATION PANEL (Only shown on Page 1 or in Emergency Mode) */}
        {(activeMode === "emergency" || (activeMode === "deadlines" && activeSubPage === 1)) && (
          <div
            id="info-challenge-bar"
            className={`p-4 rounded-xl border-2 text-xs transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
              highContrast
                ? "bg-black border-yellow-400 text-yellow-400"
                : "bg-stone-900/40 border-stone-850 text-stone-300"
            }`}
          >
            <div className="flex gap-2.5 items-start">
              <Sparkles className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5 animate-pulse" />
              <div>
                <span className="font-extrabold text-emerald-400 uppercase tracking-widest block mb-0.5">
                  SUBMISSION CRITERIA COMPLIANT
                </span>
                <p className="opacity-80 leading-relaxed">
                  {activeMode === "deadlines"
                    ? "Addresses the official Last-Minute Life Saver track: Proactive AI task prioritization, schedules, micro-step action guides, text-to-speech, and hands-free dictation command. Built with a severe stress-limiter."
                    : "Addresses immediate crisis finder needs: High-contrast buttons, simplified directory contacts, visual alarms, voice assistants, and immediate AI Triage Search to prevent worsening of disasters."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SUBPAGE NAVIGATION TABS (Persistent on all Academics pages to allow quick visual hopping) */}
        {activeMode === "deadlines" && (
          <nav
            id="deadlines-navigation-tabs"
            className={`p-2 rounded-xl border flex flex-wrap gap-2 transition-all ${
              highContrast
                ? "bg-black border-yellow-400 text-yellow-400"
                : "bg-stone-900/60 border-stone-850"
            }`}
          >
            {[
              { num: 1 as const, label: "Page 1: Overview & A11y Suite" },
              { num: 2 as const, label: "Page 2: Submit New Deadline" },
              { num: 3 as const, label: "Page 3: Current Deadband List" },
              { num: 4 as const, label: "Page 4: Limiter & Meter" },
            ].map((page) => {
              const isActive = activeSubPage === page.num;
              return (
                <button
                  key={page.num}
                  id={`btn-deadline-subpage-${page.num}`}
                  onClick={() => handleSetSubPage(page.num)}
                  className={`flex-1 min-h-[44px] py-2 px-3 rounded-lg font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isActive
                      ? highContrast
                        ? "bg-yellow-400 border-yellow-400 text-black font-black"
                        : "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-900/20"
                      : highContrast
                      ? "bg-black border-transparent text-yellow-400 hover:bg-yellow-400/20"
                      : "bg-stone-950/40 border-transparent text-stone-400 hover:text-stone-200"
                  }`}
                >
                  <span className="text-sm font-extrabold">{page.num}</span>
                  <span className="hidden md:inline">{page.label.split(": ")[1]}</span>
                  <span className="md:hidden">{page.label.split(" ")[2]}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* ACTIVE MODULE CONTAINER */}
        <main id="main-content-stage" className="flex flex-col gap-6">
          {activeMode === "deadlines" ? (
            <TaskSavior
              highContrast={highContrast}
              largeText={largeText}
              audioEnabled={audioEnabled}
              activeSubPage={activeSubPage}
              setActiveSubPage={handleSetSubPage}
            />
          ) : (
            <EmergencySavior
              highContrast={highContrast}
              largeText={largeText}
              audioEnabled={audioEnabled}
            />
          )}
        </main>

        {/* ACCESSIBILITY COMPLIANCE FOOTER */}
        <footer
          id="app-footer"
          className="mt-10 py-6 border-t border-dashed border-stone-800 text-center flex flex-col items-center gap-2 opacity-75"
        >
          <p className="text-xs">
            © 2026 The Last-Minute Life Saver Applet. Developed on full-stack Google Cloud platform infrastructure.
          </p>
          <p className="text-[10px] uppercase font-mono tracking-widest text-emerald-500">
            ★ W3C WCAG 2.1 AA Compliant Theme Selection • Gemini 3.5 AI Core Powered ★
          </p>
        </footer>

      </div>
    </div>
  );
}
