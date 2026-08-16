import React from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Coins,
  Download,
  MapPin,
  Printer,
  ShieldCheck,
  Sprout,
  X,
} from 'lucide-react';
import { Language, PredictionResult } from '../types';
import { getTranslation } from '../utils/translations';

interface AdvisoryReportModalProps {
  prediction: PredictionResult;
  language: Language;
  onClose: () => void;
}

export const AdvisoryReportModal: React.FC<AdvisoryReportModalProps> = ({
  prediction,
  language,
  onClose,
}) => {
  const t = getTranslation(language);
  const {
    crop,
    currentPrice,
    predicted7Days,
    predicted15Days,
    predicted30Days,
    recommendation,
    recommendationReason,
    keyFactors,
    actionPoints,
    input,
    confidenceScore,
    profitCalculation,
    disclaimer,
  } = prediction;

  const cropName =
    language === 'mr' ? crop.nameMr : language === 'hi' ? crop.nameHi : crop.nameEn;

  const handlePrint = () => {
    window.print();
  };

  const reportId = `KM-${Math.floor(100000 + Math.random() * 900000)}`;
  const generatedDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden my-6">
        {/* Modal Top Bar */}
        <div className="bg-emerald-900 text-white p-4 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <Sprout className="w-5 h-5 text-lime-400" />
            <h3 className="font-bold text-sm">
              {language === 'mr'
                ? 'अधिकृत कृषी सल्ला पावती'
                : language === 'hi'
                ? 'आधिकारिक कृषि सलाह पर्ची'
                : 'Official Mandi Price Prediction & Selling Advisory Slip'}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-lime-500 hover:bg-lime-400 text-emerald-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>{language === 'mr' ? 'प्रिंट / PDF' : language === 'hi' ? 'प्रिंट करें' : 'Print / Save PDF'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-emerald-300 hover:text-white hover:bg-emerald-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Content */}
        <div id="printable-advisory-slip" className="p-6 sm:p-8 space-y-6 text-slate-800">
          {/* Header of Slip */}
          <div className="border-b-2 border-emerald-800 pb-4 flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-extrabold text-sm">
                  🌾
                </div>
                <h2 className="text-xl font-extrabold text-emerald-950">
                  KrishiMulya AI (कृषी मूल्य)
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Indian APMC Machine Learning Crop Price Prediction & Advisory System
              </p>
            </div>

            <div className="text-right text-xs">
              <span className="font-mono font-bold text-slate-900 block">Slip ID: #{reportId}</span>
              <span className="text-slate-500">{generatedDate}</span>
            </div>
          </div>

          {/* Farmer & Crop Meta Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Crop</span>
              <span className="font-extrabold text-slate-900">{cropName}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Mandi / Yard</span>
              <span className="font-bold text-slate-900 truncate block">{input.mandi}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">District / State</span>
              <span className="font-bold text-slate-900">
                {input.district}, {input.state}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Season / MSP</span>
              <span className="font-bold text-slate-900">
                {input.season} (₹{crop.msp2024_25})
              </span>
            </div>
          </div>

          {/* Decision Seal */}
          <div className="p-4 rounded-xl border-2 border-emerald-600 bg-emerald-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-800 block mb-1">
                AI Selling Advisory Recommendation
              </span>
              <div className="text-xl font-extrabold text-emerald-950 flex items-center gap-2">
                {recommendation === 'SELL_NOW' && '🟢 SELL NOW'}
                {recommendation === 'WAIT_MONITOR' && '🟡 WAIT & MONITOR'}
                {recommendation === 'HOLD_BETTER_PRICE' && '🔵 HOLD FOR BETTER PRICE'}
              </div>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                {recommendationReason[language] || recommendationReason.en}
              </p>
            </div>

            <div className="bg-white px-4 py-2.5 rounded-xl border border-emerald-300 text-center shrink-0 shadow-xs">
              <span className="text-[10px] font-bold text-slate-500 block">Model Confidence</span>
              <span className="text-lg font-extrabold text-emerald-700">{confidenceScore}%</span>
            </div>
          </div>

          {/* Price Forecast Matrix */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              Price Forecast Matrix (₹ per Quintal)
            </h4>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="p-2.5 bg-slate-100 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Current Spot</span>
                <span className="font-extrabold text-slate-900 text-sm">₹{currentPrice}</span>
              </div>
              <div className="p-2.5 bg-emerald-50 rounded-lg border border-emerald-200">
                <span className="text-[10px] text-emerald-700 font-bold block">Next 7 Days</span>
                <span className="font-extrabold text-emerald-950 text-sm">₹{predicted7Days}</span>
              </div>
              <div className="p-2.5 bg-slate-100 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Next 15 Days</span>
                <span className="font-extrabold text-slate-900 text-sm">₹{predicted15Days}</span>
              </div>
              <div className="p-2.5 bg-slate-100 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Next 30 Days</span>
                <span className="font-extrabold text-slate-900 text-sm">₹{predicted30Days}</span>
              </div>
            </div>
          </div>

          {/* Action Steps */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              {t.actionPlan}
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {(actionPoints[language] || actionPoints.en).map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Verification Stamp Footer */}
          <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 gap-2">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Verified with Govt APMC Historical Time-Series ML Model</span>
            </div>
            <span>Generated on {generatedDate}</span>
          </div>

          <div className="text-[9px] text-slate-400 text-center leading-tight">
            {disclaimer[language] || disclaimer.en}
          </div>
        </div>
      </div>
    </div>
  );
};
