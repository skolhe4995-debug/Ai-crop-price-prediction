import React, { useState } from 'react';
import {
  CloudLightning,
  CloudRain,
  Droplets,
  Flame,
  Info,
  Sliders,
  Sun,
  Thermometer,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { Language, PredictionResult } from '../types';
import { getTranslation } from '../utils/translations';

interface WeatherImpactSimulatorProps {
  prediction: PredictionResult;
  language: Language;
}

export const WeatherImpactSimulator: React.FC<WeatherImpactSimulatorProps> = ({
  prediction,
  language,
}) => {
  const t = getTranslation(language);
  const { input, crop, currentPrice, predicted7Days } = prediction;

  const [simulatedRainOffset, setSimulatedRainOffset] = useState<number>(0);
  const [simulatedTempOffset, setSimulatedTempOffset] = useState<number>(0);

  // Dynamic sensitivity calculation
  const isVegetable = crop.category === 'Vegetables';
  let dynamicShock = 0;

  // Rain sensitivity: vegetables price spikes with excess rain (+supply disruption), grains dip due to moisture penalty
  if (isVegetable) {
    dynamicShock += (simulatedRainOffset / 50) * 0.09; // +9% per 50mm rain
  } else {
    dynamicShock -= (simulatedRainOffset / 50) * 0.04; // -4% per 50mm rain (quality hit)
  }

  // Temp sensitivity
  dynamicShock += (simulatedTempOffset / 10) * 0.03;

  const simulated7DayPrice = Math.round(predicted7Days * (1 + dynamicShock));
  const diffSimulated = simulated7DayPrice - predicted7Days;

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-emerald-50">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <CloudLightning className="w-4 h-4 text-sky-600" />
            {t.weatherImpactTitle}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">{t.weatherSubtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
            {crop.category} Elasticity Index
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sliders Area */}
        <div className="space-y-5 bg-slate-50/70 p-4 rounded-xl border border-slate-200">
          {/* Rainfall Offset Slider */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-slate-800 mb-2">
              <span className="flex items-center gap-1.5">
                <CloudRain className="w-4 h-4 text-sky-600" />
                {t.simulateRainfall}
              </span>
              <span
                className={`font-mono text-sm font-extrabold ${
                  simulatedRainOffset > 0
                    ? 'text-sky-700'
                    : simulatedRainOffset < 0
                    ? 'text-amber-700'
                    : 'text-slate-600'
                }`}
              >
                {simulatedRainOffset > 0 ? `+${simulatedRainOffset}` : simulatedRainOffset} mm (Total:{' '}
                {input.expectedRainfall + simulatedRainOffset} mm)
              </span>
            </div>
            <input
              type="range"
              min="-40"
              max="80"
              step="5"
              value={simulatedRainOffset}
              onChange={(e) => setSimulatedRainOffset(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>-40 mm (Deficit)</span>
              <span>Baseline (0)</span>
              <span>+80 mm (Excess)</span>
            </div>
          </div>

          {/* Temperature Offset Slider */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-slate-800 mb-2">
              <span className="flex items-center gap-1.5">
                <Thermometer className="w-4 h-4 text-amber-600" />
                {t.simulateTemp}
              </span>
              <span
                className={`font-mono text-sm font-extrabold ${
                  simulatedTempOffset > 0
                    ? 'text-rose-700'
                    : simulatedTempOffset < 0
                    ? 'text-blue-700'
                    : 'text-slate-600'
                }`}
              >
                {simulatedTempOffset > 0 ? `+${simulatedTempOffset}` : simulatedTempOffset} °C (Total:{' '}
                {input.temperature + simulatedTempOffset} °C)
              </span>
            </div>
            <input
              type="range"
              min="-6"
              max="8"
              step="1"
              value={simulatedTempOffset}
              onChange={(e) => setSimulatedTempOffset(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>-6 °C (Cooler)</span>
              <span>Baseline (0)</span>
              <span>+8 °C (Heatwave)</span>
            </div>
          </div>

          <button
            onClick={() => {
              setSimulatedRainOffset(0);
              setSimulatedTempOffset(0);
            }}
            className="text-xs text-slate-500 hover:text-emerald-700 underline font-semibold"
          >
            Reset to Baseline Weather
          </button>
        </div>

        {/* Dynamic Simulation Result Card */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-emerald-800 tracking-wider block mb-1">
              Simulated 7-Day Forecast Reaction
            </span>
            <div className="flex items-baseline gap-3 my-2">
              <span className="text-3xl font-extrabold text-slate-900">
                ₹{simulated7DayPrice}
                <span className="text-xs font-normal text-slate-500 ml-1">/qtl</span>
              </span>
              <span
                className={`text-sm font-bold flex items-center gap-1 ${
                  diffSimulated >= 0 ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {diffSimulated >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {diffSimulated >= 0 ? `+₹${diffSimulated}` : `-₹${Math.abs(diffSimulated)}`}{' '}
                (Weather Shift)
              </span>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed mt-3">
              {isVegetable
                ? language === 'mr'
                  ? `भाजीपाला पिकांमध्ये (उदा. कांदा/टोमॅटो) अतिपावसामुळे बाजारातील आवक मंदावते व स्थानिक बाजारभाव वाढतात.`
                  : language === 'hi'
                  ? `सब्जी फसलों (उदा. प्याज/टमाटर) में भारी बारिश से मंडी आवक रुकने पर भाव में उछाल आता है।`
                  : `In perishable horticultural crops, excess rainfall damages transport corridors, creating temporary spot price surges.`
                : language === 'mr'
                ? `धान्य व तेलबिया पिकांमध्ये काढणीच्या वेळी पाऊस झाल्यास ओलावा वाढून डागी मालाला कमी भाव मिळतो.`
                : language === 'hi'
                ? `अनाज और तिलहन में कटाई के समय बारिश होने से नमी बढ़ने पर मंडी में भाव कम मिल सकता है।`
                : `In grains & oilseeds, unseasonal harvest rains increase moisture levels beyond standard 12%, resulting in APMC quality discounts.`}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-emerald-200/80 flex items-center justify-between text-xs font-semibold text-emerald-950">
            <span>Ideal Temp: {crop.optimalTempRange[0]}-{crop.optimalTempRange[1]}°C</span>
            <span>Max Humidity Tolerance: {crop.humidityTolerance}%</span>
          </div>
        </div>
      </div>
    </section>
  );
};
