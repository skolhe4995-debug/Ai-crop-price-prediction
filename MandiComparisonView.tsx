import React from 'react';
import { ArrowRight, CheckCircle, Compass, DollarSign, MapPin, Navigation, TrendingUp, Truck } from 'lucide-react';
import { Language, PredictionResult } from '../types';
import { getTranslation } from '../utils/translations';

interface MandiComparisonViewProps {
  prediction: PredictionResult;
  language: Language;
}

export const MandiComparisonView: React.FC<MandiComparisonViewProps> = ({ prediction, language }) => {
  const t = getTranslation(language);
  const { nearbyMandis, currentPrice, input } = prediction;

  // Find best net realization mandi
  let bestMandi = nearbyMandis[0];
  nearbyMandis.forEach((m) => {
    if (m.netRealization > (bestMandi ? bestMandi.netRealization : 0)) {
      bestMandi = m;
    }
  });

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-emerald-50">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Compass className="w-4 h-4 text-emerald-600" />
            {t.mandiCompareTitle}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'mr'
              ? `आपल्या निवडलेल्या ${input.mandi} च्या तुलनेत आजूबाजूच्या बाजार समित्यांचे भाव व प्रत्यक्ष नफा.`
              : language === 'hi'
              ? `आपकी चयनित ${input.mandi} की तुलना में आसपास की मंडियों के भाव और शुद्ध मुनाफा।`
              : `Compare prices, transport costs, and net farm realizations across regional APMC mandis.`}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 text-xs font-semibold text-slate-700">
          <span>Current Base:</span>
          <span className="font-bold text-emerald-800">₹{currentPrice}/qtl</span>
        </div>
      </div>

      {/* Recommended Mandi Callout Card */}
      {bestMandi && bestMandi.netRealization > currentPrice && (
        <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-lime-50 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">
                {t.recommendationMandi}
              </span>
              <h4 className="text-sm font-extrabold text-emerald-950">
                {bestMandi.mandiName} ({bestMandi.district})
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                {language === 'mr'
                  ? `वाहतूक खर्च (₹${bestMandi.transportCostPerQuintal}) वजा करूनही प्रति क्विंटल ₹${bestMandi.netRealization - currentPrice} अधिक नफा मिळेल.`
                  : language === 'hi'
                  ? `भाड़ा (₹${bestMandi.transportCostPerQuintal}) काटकर भी प्रति क्विंटल ₹${bestMandi.netRealization - currentPrice} अतिरिक्त मुनाफा मिलेगा।`
                  : `Yields ₹${bestMandi.netRealization - currentPrice}/qtl extra net profit even after deducting ₹${bestMandi.transportCostPerQuintal}/qtl transport freight.`}
              </p>
            </div>
          </div>

          <div className="bg-white px-4 py-2 rounded-xl border border-emerald-200 text-right self-stretch sm:self-auto">
            <span className="text-[10px] text-slate-500 font-bold block">Net Realization</span>
            <span className="text-base font-extrabold text-emerald-700">₹{bestMandi.netRealization}/qtl</span>
          </div>
        </div>
      )}

      {/* Mandis Comparison Table / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {nearbyMandis.map((m, idx) => {
          const isBest = bestMandi && bestMandi.mandiName === m.mandiName;
          const netDiff = m.netRealization - currentPrice;
          return (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all ${
                isBest
                  ? 'bg-emerald-50/40 border-emerald-300 ring-1 ring-emerald-400/40 shadow-xs'
                  : 'bg-slate-50/80 border-slate-200 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h5 className="text-xs font-extrabold text-slate-900">{m.mandiName}</h5>
                  <span className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {m.district}, {m.state} ({m.distanceKm} km)
                  </span>
                </div>

                {isBest && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white">
                    Top Net Gain
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-200/80 text-center">
                <div>
                  <span className="text-[10px] text-slate-500 block font-semibold">{t.mandiPrice}</span>
                  <span className="text-xs font-bold text-slate-900">₹{m.currentPrice}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block font-semibold">{t.mandiTransport}</span>
                  <span className="text-xs font-bold text-rose-600">-₹{m.transportCostPerQuintal}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block font-semibold">{t.mandiNetRealization}</span>
                  <span className="text-xs font-extrabold text-emerald-700">₹{m.netRealization}</span>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Daily Arrival: {m.arrivalTons} Tons</span>
                <span className={`font-bold ${netDiff >= 0 ? 'text-emerald-700' : 'text-slate-600'}`}>
                  {netDiff >= 0 ? `+₹${netDiff}` : `-₹${Math.abs(netDiff)}`} vs base
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
