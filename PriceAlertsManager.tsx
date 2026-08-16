import React, { useState } from 'react';
import {
  Bell,
  BellRing,
  CheckCircle2,
  Plus,
  Trash2,
  TrendingDown,
  TrendingUp,
  Volume2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, PriceAlert } from '../types';
import { getTranslation } from '../utils/translations';

interface PriceAlertsManagerProps {
  alerts: PriceAlert[];
  onAddAlert: (newAlert: Omit<PriceAlert, 'id' | 'createdAt' | 'triggered'>) => void;
  onDeleteAlert: (id: string) => void;
  language: Language;
  currentCropName: string;
  currentCropId: string;
  currentMandi: string;
  currentPrice: number;
}

export const PriceAlertsManager: React.FC<PriceAlertsManagerProps> = ({
  alerts,
  onAddAlert,
  onDeleteAlert,
  language,
  currentCropName,
  currentCropId,
  currentMandi,
  currentPrice,
}) => {
  const t = getTranslation(language);

  const [targetPrice, setTargetPrice] = useState<number>(Math.round(currentPrice * 1.1));
  const [condition, setCondition] = useState<'ABOVE' | 'BELOW'>('ABOVE');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetPrice || targetPrice <= 0) return;

    onAddAlert({
      cropId: currentCropId,
      cropName: currentCropName,
      mandi: currentMandi,
      condition,
      targetPrice,
      currentPrice,
    });

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
    });
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-emerald-50">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <BellRing className="w-4 h-4 text-amber-500" />
            {t.alertsTitle}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">{t.alertsSubtitle}</p>
        </div>

        <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
          {alerts.length} {t.activeAlerts}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form to add alert */}
        <form
          onSubmit={handleSubmit}
          className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4"
        >
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5 text-emerald-600" />
            {t.setAlert}
          </h4>

          <div>
            <label className="text-[11px] font-semibold text-slate-600 block mb-1">
              {language === 'mr' ? 'पीक व बाजार समिती' : language === 'hi' ? 'फसल एवं मंडी' : 'Crop & Mandi'}
            </label>
            <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-900">
              {currentCropName} • {currentMandi}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-600 block mb-1">
              {language === 'mr' ? 'सूचना अट' : language === 'hi' ? 'सूचना शर्त' : 'Trigger Condition'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCondition('ABOVE')}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                  condition === 'ABOVE'
                    ? 'bg-emerald-600 text-white border-emerald-700'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Rises Above (≥)</span>
              </button>
              <button
                type="button"
                onClick={() => setCondition('BELOW')}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                  condition === 'BELOW'
                    ? 'bg-rose-600 text-white border-rose-700'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                <TrendingDown className="w-3.5 h-3.5" />
                <span>Drops Below (≤)</span>
              </button>
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-slate-600 block mb-1">
              {t.targetPriceLabel} (Current: ₹{currentPrice})
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 font-bold text-slate-400">₹</span>
              <input
                type="number"
                min="100"
                value={targetPrice}
                onChange={(e) => setTargetPrice(Number(e.target.value))}
                className="w-full pl-7 pr-3 py-1.5 rounded-lg border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <Bell className="w-3.5 h-3.5 text-lime-300" />
            <span>
              {language === 'mr' ? 'अलर्ट जतन करा' : language === 'hi' ? 'अलर्ट सेट करें' : 'Activate Price Alert'}
            </span>
          </button>
        </form>

        {/* Active Alerts List */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            {t.activeAlerts} ({alerts.length})
          </h4>

          {alerts.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300 text-slate-500 text-xs">
              <Bell className="w-8 h-8 text-slate-300 mx-auto mb-2 stroke-1" />
              <span>
                {language === 'mr'
                  ? 'अद्याप कोणतेही अलर्ट सेट केलेले नाहीत. अपेक्षित दर सेट करण्यासाठी डावीकडील फॉर्म वापरा.'
                  : language === 'hi'
                  ? 'कोई सक्रिय अलर्ट नहीं है। नया अलर्ट जोड़ने के लिए बाईं ओर फॉर्म का उपयोग करें।'
                  : 'No active target alerts configured yet. Add your price targets to receive real-time notifications.'}
              </span>
            </div>
          ) : (
            <div className="space-y-2.5">
              {alerts.map((a) => (
                <div
                  key={a.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                    a.triggered
                      ? 'bg-amber-50/80 border-amber-300'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold shrink-0 ${
                        a.triggered
                          ? 'bg-amber-500 text-slate-950 animate-bounce'
                          : a.condition === 'ABOVE'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {a.triggered ? (
                        <BellRing className="w-4 h-4" />
                      ) : a.condition === 'ABOVE' ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                        <span>{a.cropName}</span>
                        <span className="text-[11px] font-normal text-slate-500">• {a.mandi}</span>
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        Trigger:{' '}
                        <strong className="text-slate-900">
                          {a.condition === 'ABOVE' ? '≥' : '≤'} ₹{a.targetPrice}
                        </strong>{' '}
                        (Baseline: ₹{a.currentPrice})
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {a.triggered && (
                      <span className="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-amber-400 text-emerald-950">
                        TARGET REACHED!
                      </span>
                    )}
                    <button
                      onClick={() => onDeleteAlert(a.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Remove alert"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
