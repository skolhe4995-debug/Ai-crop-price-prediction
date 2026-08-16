import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Bug,
  CheckCircle,
  Droplets,
  HelpCircle,
  Leaf,
  Send,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { Language, PredictionResult } from '../types';
import { getTranslation } from '../utils/translations';

interface CropDiseaseRadarProps {
  prediction: PredictionResult;
  language: Language;
}

export const CropDiseaseRadar: React.FC<CropDiseaseRadarProps> = ({ prediction, language }) => {
  const t = getTranslation(language);
  const { crop, weatherAlerts, input } = prediction;

  const [symptomQuery, setSymptomQuery] = useState('');
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [aiDiagnosis, setAiDiagnosis] = useState<any | null>(null);

  const handleAskDiagnosis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptomQuery.trim()) return;

    setIsDiagnosing(true);
    try {
      const cropName =
        language === 'mr' ? crop.nameMr : language === 'hi' ? crop.nameHi : crop.nameEn;
      const res = await fetch('/api/gemini/disease-diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cropName,
          symptoms: symptomQuery,
          humidity: input.humidity,
          temperature: input.temperature,
          rainfall: input.expectedRainfall,
          language,
        }),
      });
      const data = await res.json();
      setAiDiagnosis(data);
    } catch (err) {
      console.error('Diagnosis failed:', err);
    } finally {
      setIsDiagnosing(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-emerald-50">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-600" />
            {t.diseaseAlertsTitle}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">{t.diseaseAlertSubtitle}</p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-50 text-xs font-bold text-rose-800 border border-rose-200">
          <Bug className="w-3.5 h-3.5" />
          <span>{crop.diseaseRisks.length} Pathogen Profiles</span>
        </div>
      </div>

      {/* Active Weather Risk Alerts */}
      {weatherAlerts.length > 0 && (
        <div className="space-y-3 mb-6">
          {weatherAlerts.map((alert, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                alert.severity === 'critical'
                  ? 'bg-rose-50/70 border-rose-300 text-rose-950'
                  : alert.severity === 'warning'
                  ? 'bg-amber-50/70 border-amber-300 text-amber-950'
                  : 'bg-blue-50/70 border-blue-300 text-blue-950'
              }`}
            >
              {alert.severity === 'critical' ? (
                <AlertOctagon className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              ) : alert.severity === 'warning' ? (
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              ) : (
                <Droplets className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wide">
                  {alert.title[language] || alert.title.en}
                </h4>
                <p className="text-xs mt-1 leading-relaxed">
                  {alert.detail[language] || alert.detail.en}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pre-mapped crop diseases & remedies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {crop.diseaseRisks.map((d, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <h5 className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                {d.name}
              </h5>
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                  d.riskLevel === 'High'
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {d.riskLevel} Risk
              </span>
            </div>

            <p className="text-[11px] text-slate-500 mb-2">
              <span className="font-semibold text-slate-700">Trigger Condition:</span> {d.condition}
            </p>

            <div className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-200/80 text-xs text-emerald-950">
              <span className="font-bold block text-[10px] uppercase text-emerald-800 mb-0.5">
                {t.sprayAdvisory}
              </span>
              <span>{d.advisory}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive AI Diagnostic Query Box */}
      <div className="p-4 rounded-xl bg-slate-900 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-lime-400" />
          <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
            {language === 'mr'
              ? 'कृषी AI रोग निदान व बाजारभाव परिणाम'
              : language === 'hi'
              ? 'एआई रोग निदान एवं बाजार भाव प्रभाव'
              : 'Interactive AI Disease Diagnosis & Mandi Price Impact'}
          </h4>
        </div>
        <p className="text-xs text-slate-300 mb-3">
          {language === 'mr'
            ? 'आपल्या पिकात दिसणारी लक्षणे टाईप करा (उदा. पानांवर पिवळे डाग, करपा, कीड).'
            : language === 'hi'
            ? 'अपनी फसल में दिखाई देने वाले लक्षण लिखें (उदा. पत्तियों पर धब्बे, इल्ली, फंगस)।'
            : 'Enter observable crop symptoms to get recommended spray dosage and expected mandi discount rate.'}
        </p>

        <form onSubmit={handleAskDiagnosis} className="flex gap-2">
          <input
            type="text"
            value={symptomQuery}
            onChange={(e) => setSymptomQuery(e.target.value)}
            placeholder={
              language === 'mr'
                ? 'उदा. कांद्याची पाने पिवळी पडत आहेत...'
                : language === 'hi'
                ? 'उदा. पत्तियों पर काले धब्बे दिख रहे हैं...'
                : 'e.g. Yellow patches on leaves and sticky residue...'
            }
            className="flex-1 px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={isDiagnosing}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-xs text-white transition-all flex items-center gap-1.5 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isDiagnosing ? '...' : 'Diagnose'}</span>
          </button>
        </form>

        {/* AI Output */}
        {aiDiagnosis && (
          <div className="mt-4 p-3.5 rounded-xl bg-slate-800/90 border border-emerald-500/40 text-xs space-y-2">
            <div className="flex items-center justify-between text-emerald-400 font-bold">
              <span>Pathogen: {aiDiagnosis.diseaseName}</span>
              <span className="text-amber-300">{aiDiagnosis.marketPriceImpact}</span>
            </div>
            <p className="text-slate-200">
              <strong className="text-slate-400">Chemical Spray:</strong>{' '}
              {aiDiagnosis.chemicalTreatment}
            </p>
            {aiDiagnosis.organicTreatment && (
              <p className="text-emerald-300">
                <strong>Organic / Neem:</strong> {aiDiagnosis.organicTreatment}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
