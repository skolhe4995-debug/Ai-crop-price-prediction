import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  Bell,
  Bot,
  CloudRain,
  Compass,
  FileText,
  HelpCircle,
  Layers,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Sprout,
  TrendingUp,
  Volume2,
} from 'lucide-react';
import { Header } from './components/Header';
import { FarmerInputPanel } from './components/FarmerInputPanel';
import { PredictionHeroCard } from './components/PredictionHeroCard';
import { ChartsPanel } from './components/ChartsPanel';
import { MandiComparisonView } from './components/MandiComparisonView';
import { WeatherImpactSimulator } from './components/WeatherImpactSimulator';
import { CropDiseaseRadar } from './components/CropDiseaseRadar';
import { PriceAlertsManager } from './components/PriceAlertsManager';
import { FarmerChatbot } from './components/FarmerChatbot';
import { AdvisoryReportModal } from './components/AdvisoryReportModal';
import { CROPS_DATA, STATES_DATA } from './data/agriData';
import { runPricePrediction } from './data/mlEngine';
import { Language, PredictionInput, PredictionResult, PriceAlert } from './types';
import { getTranslation } from './utils/translations';

export default function App() {
  const [language, setLanguage] = useState<Language>('mr'); // Default to Marathi for Indian farmers
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'mandiCompare' | 'weatherML' | 'diseaseAlerts' | 'alerts' | 'chatbot'
  >('dashboard');

  const defaultState = STATES_DATA[0]; // Maharashtra
  const defaultDistrict = defaultState.districts[0]; // Nashik
  const defaultCrop = CROPS_DATA[0]; // Onion

  const [inputState, setInputState] = useState<PredictionInput>({
    cropId: defaultCrop.id,
    state: defaultState.state,
    district: defaultDistrict.name,
    mandi: defaultDistrict.mandis[0],
    currentPrice: 2450,
    expectedHarvestDate: new Date(Date.now() + 86400000 * 10).toISOString().split('T')[0],
    season: defaultCrop.defaultSeason,
    recentRainfall: defaultDistrict.avgRainfallMm,
    expectedRainfall: 35,
    temperature: defaultDistrict.avgTempC,
    humidity: defaultDistrict.avgHumidity,
    marketArrival: 'high',
    cropDemand: 'high',
    quantityQuintals: 50,
  });

  const [prediction, setPrediction] = useState<PredictionResult>(() =>
    runPricePrediction(inputState)
  );
  const [isPredicting, setIsPredicting] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Price Alerts State (Loaded from localStorage if available)
  const [alerts, setAlerts] = useState<PriceAlert[]>(() => {
    try {
      const saved = localStorage.getItem('krishimulya_alerts');
      return saved
        ? JSON.parse(saved)
        : [
            {
              id: '1',
              cropId: 'onion',
              cropName: 'कांदा (Onion)',
              mandi: 'Lasalgaon APMC (Asia’s Largest Onion Market)',
              condition: 'ABOVE',
              targetPrice: 2800,
              createdAt: new Date().toISOString(),
              triggered: false,
              currentPrice: 2450,
            },
          ];
    } catch {
      return [];
    }
  });

  // Speech synthesis state
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('krishimulya_alerts', JSON.stringify(alerts));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [alerts]);

  // Run prediction calculation
  const handleRunPrediction = () => {
    setIsPredicting(true);
    setTimeout(() => {
      const result = runPricePrediction(inputState);
      setPrediction(result);
      setIsPredicting(false);

      // Check alert triggers
      setAlerts((prev) =>
        prev.map((a) => {
          if (a.cropId === inputState.cropId) {
            if (a.condition === 'ABOVE' && inputState.currentPrice >= a.targetPrice) {
              return { ...a, triggered: true, currentPrice: inputState.currentPrice };
            }
            if (a.condition === 'BELOW' && inputState.currentPrice <= a.targetPrice) {
              return { ...a, triggered: true, currentPrice: inputState.currentPrice };
            }
          }
          return a;
        })
      );
    }, 350);
  };

  // Text-To-Speech function
  const speakAdvisory = (customText?: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis not supported in this browser.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToSpeak =
      customText ||
      `${prediction.crop.nameMr}. ${prediction.recommendationReason[language] || prediction.recommendationReason.mr}. ७ दिवसांचा अंदाजित भाव ₹${prediction.predicted7Days} रुपये प्रति क्विंटल राहील.`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.92;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const t = getTranslation(language);

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col font-sans selection:bg-lime-300 selection:text-emerald-950">
      {/* Top Header */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        isSpeaking={isSpeaking}
        onToggleSpeech={() => speakAdvisory()}
        alerts={alerts}
        onOpenAlertsTab={() => setActiveTab('alerts')}
      />

      {/* Main Navigation Sub-Bar */}
      <nav className="bg-white border-b border-emerald-100 shadow-2xs sticky top-[57px] z-30 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 py-2">
          <button
            id="nav-tab-dashboard"
            onClick={() => setActiveTab('dashboard')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'dashboard'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{t.tabDashboard}</span>
          </button>

          <button
            id="nav-tab-mandi-compare"
            onClick={() => setActiveTab('mandiCompare')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'mandiCompare'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{t.tabMandiCompare}</span>
          </button>

          <button
            id="nav-tab-weather-ml"
            onClick={() => setActiveTab('weatherML')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'weatherML'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>{t.tabWeatherML}</span>
          </button>

          <button
            id="nav-tab-disease-alerts"
            onClick={() => setActiveTab('diseaseAlerts')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'diseaseAlerts'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{t.tabDiseaseAlerts}</span>
          </button>

          <button
            id="nav-tab-alerts"
            onClick={() => setActiveTab('alerts')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'alerts'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>{t.tabAlerts}</span>
          </button>

          <button
            id="nav-tab-chatbot"
            onClick={() => setActiveTab('chatbot')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'chatbot'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>{t.tabChatbot}</span>
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Tab 1: Primary Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* 1. Farmer Input Panel */}
            <FarmerInputPanel
              language={language}
              inputState={inputState}
              onChange={setInputState}
              onPredict={handleRunPrediction}
              isPredicting={isPredicting}
            />

            {/* 2. Hero Smart Recommendation & Key Price Cards */}
            <PredictionHeroCard
              prediction={prediction}
              language={language}
              isSpeaking={isSpeaking}
              onToggleSpeech={() => speakAdvisory()}
              onOpenReportModal={() => setIsReportModalOpen(true)}
            />

            {/* 3. Interactive Charts (7/15/30 Day Forecast + Historical + ML Benchmarks) */}
            <ChartsPanel prediction={prediction} language={language} />

            {/* 4. Quick Previews of Mandi Comparison & Weather */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MandiComparisonView prediction={prediction} language={language} />
              <WeatherImpactSimulator prediction={prediction} language={language} />
            </div>
          </div>
        )}

        {/* Tab 2: Mandi Comparison Radar */}
        {activeTab === 'mandiCompare' && (
          <div className="space-y-6">
            <MandiComparisonView prediction={prediction} language={language} />
            <PredictionHeroCard
              prediction={prediction}
              language={language}
              isSpeaking={isSpeaking}
              onToggleSpeech={() => speakAdvisory()}
              onOpenReportModal={() => setIsReportModalOpen(true)}
            />
          </div>
        )}

        {/* Tab 3: Weather & Rainfall Impact */}
        {activeTab === 'weatherML' && (
          <div className="space-y-6">
            <WeatherImpactSimulator prediction={prediction} language={language} />
            <ChartsPanel prediction={prediction} language={language} />
          </div>
        )}

        {/* Tab 4: Crop Health & Disease Radar */}
        {activeTab === 'diseaseAlerts' && (
          <div className="space-y-6">
            <CropDiseaseRadar prediction={prediction} language={language} />
          </div>
        )}

        {/* Tab 5: Target Price Alerts Manager */}
        {activeTab === 'alerts' && (
          <div className="space-y-6">
            <PriceAlertsManager
              alerts={alerts}
              onAddAlert={(newAlert) => {
                const added: PriceAlert = {
                  ...newAlert,
                  id: Date.now().toString(),
                  createdAt: new Date().toISOString(),
                  triggered: false,
                };
                setAlerts((prev) => [added, ...prev]);
              }}
              onDeleteAlert={(id) => {
                setAlerts((prev) => prev.filter((a) => a.id !== id));
              }}
              language={language}
              currentCropName={
                language === 'mr'
                  ? prediction.crop.nameMr
                  : language === 'hi'
                  ? prediction.crop.nameHi
                  : prediction.crop.nameEn
              }
              currentCropId={prediction.crop.id}
              currentMandi={inputState.mandi}
              currentPrice={inputState.currentPrice}
            />
          </div>
        )}

        {/* Tab 6: Krishi Mitra AI Chatbot */}
        {activeTab === 'chatbot' && (
          <div className="space-y-6">
            <FarmerChatbot
              prediction={prediction}
              language={language}
              onSpeakText={(txt) => speakAdvisory(txt)}
              isSpeaking={isSpeaking}
            />
          </div>
        )}
      </main>

      {/* Advisory Slip Modal */}
      {isReportModalOpen && (
        <AdvisoryReportModal
          prediction={prediction}
          language={language}
          onClose={() => setIsReportModalOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-200 border-t border-emerald-900 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <Sprout className="w-4 h-4 text-lime-400" />
            <span className="font-bold text-white">KrishiMulya AI (कृषी मूल्य)</span>
            <span>• Indian Farmers AgriTech & Mandi Intelligence</span>
          </div>

          <div className="text-center sm:text-right text-emerald-400">
            <span>Powered by Gradient Boosted Ensembles & Gemini AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
