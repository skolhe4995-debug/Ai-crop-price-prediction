import React from 'react';
import { Sprout, Volume2, VolumeX, Bell, Globe, Sparkles, ShieldCheck } from 'lucide-react';
import { Language, PriceAlert } from '../types';
import { getTranslation } from '../utils/translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isSpeaking: boolean;
  onToggleSpeech: () => void;
  alerts: PriceAlert[];
  onOpenAlertsTab: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  isSpeaking,
  onToggleSpeech,
  alerts,
  onOpenAlertsTab,
}) => {
  const t = getTranslation(language);
  const triggeredCount = alerts.filter((a) => a.triggered).length;

  return (
    <header className="bg-emerald-900 text-white shadow-md border-b border-emerald-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3.5 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-lime-500 flex items-center justify-center shadow-inner text-emerald-950">
              <Sprout className="w-7 h-7 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  {t.appTitle}
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-700/80 text-emerald-100 border border-emerald-600">
                  <ShieldCheck className="w-3 h-3 text-lime-300" />
                  APMC ML 2.5
                </span>
              </div>
              <p className="text-xs text-emerald-200 line-clamp-1">{t.appSubtitle}</p>
            </div>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onToggleSpeech}
              title={isSpeaking ? t.stopAudio : t.readAloud}
              className={`p-2 rounded-lg text-xs font-medium border transition-colors ${
                isSpeaking
                  ? 'bg-amber-500 text-slate-950 border-amber-400 animate-pulse'
                  : 'bg-emerald-800/80 text-emerald-100 border-emerald-700'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          {/* Language Switcher */}
          <div className="flex items-center bg-emerald-950/70 p-1 rounded-xl border border-emerald-700/60 shadow-inner">
            <Globe className="w-3.5 h-3.5 text-emerald-400 ml-2 mr-1 hidden md:inline" />
            <button
              id="lang-mr-btn"
              onClick={() => onLanguageChange('mr')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                language === 'mr'
                  ? 'bg-lime-500 text-emerald-950 shadow-sm font-bold'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
            >
              मराठी
            </button>
            <button
              id="lang-hi-btn"
              onClick={() => onLanguageChange('hi')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                language === 'hi'
                  ? 'bg-lime-500 text-emerald-950 shadow-sm font-bold'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
            >
              हिन्दी
            </button>
            <button
              id="lang-en-btn"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                language === 'en'
                  ? 'bg-lime-500 text-emerald-950 shadow-sm font-bold'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
            >
              English
            </button>
          </div>

          {/* Voice Readout Toggle (Desktop) */}
          <button
            id="voice-toggle-btn"
            onClick={onToggleSpeech}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              isSpeaking
                ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-md animate-pulse'
                : 'bg-emerald-800 hover:bg-emerald-700 text-emerald-100 border-emerald-600'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4 text-slate-950" /> : <Volume2 className="w-4 h-4 text-lime-300" />}
            <span>{isSpeaking ? t.stopAudio : t.readAloud}</span>
          </button>

          {/* Target Alerts Button with Badge */}
          <button
            id="alerts-bell-btn"
            onClick={onOpenAlertsTab}
            className="relative p-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-emerald-100 border border-emerald-600 transition-colors"
            title="Price Alerts"
          >
            <Bell className="w-4 h-4" />
            {triggeredCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 text-emerald-950 rounded-full text-[10px] font-extrabold flex items-center justify-center animate-bounce">
                {triggeredCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
