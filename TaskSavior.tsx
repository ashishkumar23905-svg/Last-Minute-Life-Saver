import { Eye, Volume2, VolumeX } from "lucide-react";

interface A11yToggleProps {
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  largeText: boolean;
  setLargeText: (val: boolean) => void;
  dyslexicFont: boolean;
  setDyslexicFont: (val: boolean) => void;
  audioEnabled: boolean;
  setAudioEnabled: (val: boolean) => void;
}

export default function A11yToggle({
  highContrast,
  setHighContrast,
  largeText,
  setLargeText,
  dyslexicFont,
  setDyslexicFont,
  audioEnabled,
  setAudioEnabled,
}: A11yToggleProps) {
  return (
    <div
      id="a11y-panel"
      className={`p-4 rounded-xl border-2 transition-all ${
        highContrast
          ? "bg-black border-yellow-400 text-yellow-400"
          : "bg-stone-900 border-stone-800 text-stone-200"
      } shadow-md`}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 id="a11y-title" className="text-sm font-bold tracking-wider uppercase flex items-center gap-2">
            <Eye className="w-4 h-4" />
            STRESS & VISUAL ASSISTIVE SUITE
          </h2>
          <p className="text-xs opacity-75 mt-0.5">
            Adjust layout options to reduce cognitive load, anxiety, or visual fatigue under crisis.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {/* High Contrast Mode */}
          <button
            id="btn-high-contrast"
            onClick={() => setHighContrast(!highContrast)}
            aria-pressed={highContrast}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 text-sm font-black transition-all cursor-pointer min-h-[48px] ${
              highContrast
                ? "bg-yellow-400 border-yellow-400 text-black hover:bg-yellow-300"
                : "bg-stone-800 border-stone-700 hover:border-stone-500 hover:bg-stone-700 text-white"
            }`}
          >
            <Eye className="w-5 h-5" />
            HIGH CONTRAST
          </button>

          {/* Large Text */}
          <button
            id="btn-large-text"
            onClick={() => setLargeText(!largeText)}
            aria-pressed={largeText}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 text-sm font-black transition-all cursor-pointer min-h-[48px] ${
              largeText
                ? highContrast
                  ? "bg-yellow-400 border-yellow-400 text-black"
                  : "bg-amber-500 border-amber-500 text-black"
                : "bg-stone-800 border-stone-700 hover:border-stone-500 hover:bg-stone-700 text-white"
            }`}
          >
            <span className="text-lg font-extrabold">A+</span>
            LARGE TEXT
          </button>

          {/* Dyslexic Font */}
          <button
            id="btn-dyslexic-font"
            onClick={() => setDyslexicFont(!dyslexicFont)}
            aria-pressed={dyslexicFont}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 text-sm font-black transition-all cursor-pointer min-h-[48px] ${
              dyslexicFont
                ? highContrast
                  ? "bg-yellow-400 border-yellow-400 text-black"
                  : "bg-amber-500 border-amber-500 text-black"
                : "bg-stone-800 border-stone-700 hover:border-stone-500 hover:bg-stone-700 text-white"
            }`}
          >
            <span className="font-serif italic underline">Abc</span>
            EASY READ FONT
          </button>

          {/* Audio Assist */}
          <button
            id="btn-audio-assist"
            onClick={() => setAudioEnabled(!audioEnabled)}
            aria-pressed={audioEnabled}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 text-sm font-black transition-all cursor-pointer min-h-[48px] ${
              audioEnabled
                ? highContrast
                  ? "bg-yellow-400 border-yellow-400 text-black"
                  : "bg-amber-500 border-amber-500 text-black"
                : "bg-stone-800 border-stone-700 hover:border-stone-500 hover:bg-stone-700 text-white"
            }`}
          >
            {audioEnabled ? <Volume2 className="w-5 h-5 animate-pulse" /> : <VolumeX className="w-5 h-5" />}
            SPEECH OUT LOUD
          </button>
        </div>
      </div>
    </div>
  );
}
