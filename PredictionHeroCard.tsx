import React from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  Coins,
  DollarSign,
  HelpCircle,
  Info,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, PredictionResult, RecommendationAction } from '../types';
import { getTranslation } from '../utils/translations';

interface PredictionHeroCardProps {
  prediction: PredictionResult;
  language: Language;
  isSpeaking: boolean;
  onToggleSpeech: () => void;
  onOpenReportModal: () => void;
}

export const PredictionHeroCard: React.FC<PredictionHeroCardProps> = ({
  prediction,
  language,
  isSpeaking,
  onToggleSpeech,
  onOpenReportModal,
}) => {
  const t = getTranslation(language);
  const {
    currentPrice,
    predicted7Days,
    predicted15Days,
    predicted30Days,
    priceTrend,
    confidenceScore,
    trendPercentage7d,
    trendPercentage30d,
    recommendation,
    recommendationReason,
    keyFactors,
    actionPoints,
    crop,
    profitCalculation,
    disclaimer,
  } = prediction;

  // Visual styling based on recommendation
  const recConfig: Record<
    RecommendationAction,
    {
      title: string;
      bgColor: string;
      borderColor: string;
      badgeColor: string;
      textColor: string;
      icon: React.ReactNode;
    }
  > = {
    SELL_NOW: {
      title: t.recSellNow,
      bgColor: 'bg-emerald-50/80',
      borderColor: 'border-emerald-300',
      badgeColor: 'bg-emerald-600 text-white',
      textColor: 'text-emerald-950',
      icon: <CheckCircle2 className="w-5 h-5 text-white" />,
    },
    WAIT_MONITOR: {
      title: t.recWait,
      bgColor: 'bg-amber-50/80',
      borderColor: 'border-amber-300',
      badgeColor: 'bg-amber-500 text-slate-950',
      textColor: 'text-amber-950',
      icon: <Clock className="w-5 h-5 text-slate-950" />,
    },
    HOLD_BETTER_PRICE: {
      title: t.recHold,
      bgColor: 'bg-blue-50/80',
      borderColor: 'border-blue-300',
      badgeColor: 'bg-blue-600 text-white',
      textColor: 'text-blue-950',
      icon: <TrendingUp className="w-5 h-5 text-white" />,
    },
  };

  const currentRec = recConfig[recommendation];
  const cropName =
    language === 'mr' ? crop.nameMr : language === 'hi' ? crop.nameHi : crop.nameEn;

  const diff7 = predicted7Days - currentPrice;
  const isDiff7Positive = diff7 >= 0;

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden transition-all">
      {/* Top Banner: Smart Recommendation */}
      <div
        className={`p-5 sm:p-6 border-b ${currentRec.bgColor} ${currentRec.borderColor} transition-colors`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {t.recommendationTitle}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-white text-emerald-800 border border-emerald-200">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                {confidenceScore}% {t.confidenceScore}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-base sm:text-lg font-extrabold shadow-sm ${currentRec.badgeColor}`}
              >
                {currentRec.icon}
                {currentRec.title}
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">{cropName}</h3>
            </div>
          </div>

          {/* Quick Voice & Print Actions */}
          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              id="hero-voice-btn"
              onClick={onToggleSpeech}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                isSpeaking
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md animate-pulse'
                  : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300'
              }`}
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4 text-slate-950" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-700" />
              )}
              <span>{isSpeaking ? t.stopAudio : t.readAloud}</span>
            </button>

            <button
              id="hero-print-slip-btn"
              onClick={onOpenReportModal}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-800 shadow-sm transition-all"
            >
              <Award className="w-4 h-4 text-lime-300" />
              <span>{language === 'mr' ? 'सल्ला पावती' : language === 'hi' ? 'सलाह पर्ची' : 'Advisory Slip'}</span>
            </button>
          </div>
        </div>

        {/* Natural Language Reason Text */}
        <p className="mt-4 text-sm font-medium text-slate-800 leading-relaxed bg-white/80 p-3.5 rounded-xl border border-white/60">
          {recommendationReason[language] || recommendationReason.en}
        </p>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Current Spot Price */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <span className="text-xs font-bold text-slate-500 block mb-1">
            {t.currentMandiPrice}
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ₹{currentPrice}
            <span className="text-xs font-normal text-slate-500 ml-1">/qtl</span>
          </div>
          <div className="mt-2 text-xs font-medium text-slate-600 flex items-center justify-between">
            <span>MSP: ₹{crop.msp2024_25}</span>
            <span
              className={`font-bold ${
                currentPrice >= crop.msp2024_25 ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {currentPrice >= crop.msp2024_25
                ? `+₹${currentPrice - crop.msp2024_25}`
                : `-₹${crop.msp2024_25 - currentPrice}`}
            </span>
          </div>
        </div>

        {/* 2. Predicted 7-Day Price */}
        <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200">
          <span className="text-xs font-bold text-emerald-800 block mb-1">
            {t.predicted7d}
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
            ₹{predicted7Days}
            <span className="text-xs font-normal text-emerald-700 ml-1">/qtl</span>
          </div>
          <div
            className={`mt-2 text-xs font-bold flex items-center gap-1 ${
              isDiff7Positive ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {isDiff7Positive ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5" />
            )}
            <span>
              {isDiff7Positive ? '+' : ''}
              {trendPercentage7d}% ({isDiff7Positive ? '+' : ''}₹{diff7})
            </span>
          </div>
        </div>

        {/* 3. Predicted 15-Day Price */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <span className="text-xs font-bold text-slate-500 block mb-1">
            {t.predicted15d}
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ₹{predicted15Days}
            <span className="text-xs font-normal text-slate-500 ml-1">/qtl</span>
          </div>
          <div className="mt-2 text-xs font-semibold text-slate-600 flex items-center gap-1">
            <span>
              {predicted15Days >= currentPrice ? '↗ Surge Expected' : '↘ Retracement'}
            </span>
          </div>
        </div>

        {/* 4. Predicted 30-Day Price */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <span className="text-xs font-bold text-slate-500 block mb-1">
            {t.predicted30d}
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ₹{predicted30Days}
            <span className="text-xs font-normal text-slate-500 ml-1">/qtl</span>
          </div>
          <div
            className={`mt-2 text-xs font-bold flex items-center gap-1 ${
              trendPercentage30d >= 0 ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {trendPercentage30d >= 0 ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5" />
            )}
            <span>
              {trendPercentage30d >= 0 ? '+' : ''}
              {trendPercentage30d}% (30-Day Outlook)
            </span>
          </div>
        </div>
      </div>

      {/* Profit Estimator Card */}
      {profitCalculation && (
        <div className="mx-5 sm:mx-6 mb-6 p-4 rounded-xl bg-gradient-to-r from-emerald-900 to-teal-950 text-white shadow-inner">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-lime-300" />
                {t.profitEstimator} ({prediction.input.quantityQuintals || 50} Quintals Batch)
              </span>
              <p className="text-xs text-emerald-100/90 mt-1">
                {language === 'mr'
                  ? `जर आज विकले तर ₹${profitCalculation.sellNowTotal.toLocaleString(
                      'en-IN'
                    )} मिळतील. अंदाजित सर्वात चांगल्या दिवशी (${
                      profitCalculation.suggestedSellDate
                    }) विकल्यास ₹${profitCalculation.sellPeakEstimatedTotal.toLocaleString('en-IN')} अपेक्षित.`
                  : language === 'hi'
                  ? `आज बेचने पर ₹${profitCalculation.sellNowTotal.toLocaleString(
                      'en-IN'
                    )} मिलेंगे। सर्वोत्तम दिन (${
                      profitCalculation.suggestedSellDate
                    }) पर बिक्री से ₹${profitCalculation.sellPeakEstimatedTotal.toLocaleString(
                      'en-IN'
                    )} संभावित।`
                  : `Realization if sold today: ₹${profitCalculation.sellNowTotal.toLocaleString(
                      'en-IN'
                    )} vs ₹${profitCalculation.sellPeakEstimatedTotal.toLocaleString(
                      'en-IN'
                    )} on projected optimal window (${profitCalculation.suggestedSellDate}).`}
              </p>
            </div>

            <div className="flex items-center gap-4 bg-emerald-950/80 px-4 py-2.5 rounded-xl border border-emerald-700/60 self-start md:self-auto">
              <div>
                <span className="text-[10px] text-emerald-300 uppercase block font-bold">
                  {t.netDifference}
                </span>
                <span
                  className={`text-lg font-extrabold ${
                    profitCalculation.potentialGainLoss >= 0 ? 'text-lime-300' : 'text-amber-300'
                  }`}
                >
                  {profitCalculation.potentialGainLoss >= 0 ? '+₹' : '-₹'}
                  {Math.abs(profitCalculation.potentialGainLoss).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Key Factors & Action Points */}
      <div className="px-5 sm:px-6 pb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Factors */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-emerald-600" />
            {t.keyMarketFactors}
          </h4>
          <ul className="space-y-2 text-xs text-slate-700 font-medium">
            {(keyFactors[language] || keyFactors.en).map((factor, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Points */}
        <div className="p-4 rounded-xl bg-emerald-50/40 border border-emerald-200">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-2.5 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
            {t.actionPlan}
          </h4>
          <ul className="space-y-2 text-xs text-emerald-950 font-medium">
            {(actionPoints[language] || actionPoints.en).map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 mt-1.5 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Non-guaranteed AI Disclaimer Banner */}
      <div className="px-5 sm:px-6 py-3 bg-amber-50/60 border-t border-amber-100 flex items-start gap-2 text-[11px] text-amber-900">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
        <span>{disclaimer[language] || disclaimer.en}</span>
      </div>
    </section>
  );
};
