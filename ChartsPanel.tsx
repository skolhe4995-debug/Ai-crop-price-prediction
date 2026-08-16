import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  BarChart3,
  Cpu,
  GitCompare,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Language, PredictionResult } from '../types';
import { getTranslation } from '../utils/translations';

interface ChartsPanelProps {
  prediction: PredictionResult;
  language: Language;
}

export const ChartsPanel: React.FC<ChartsPanelProps> = ({ prediction, language }) => {
  const t = getTranslation(language);
  const [horizonFilter, setHorizonFilter] = useState<'7' | '15' | '30'>('30');
  const [activeChartTab, setActiveChartTab] = useState<'forecast' | 'historical' | 'mlMetrics'>('forecast');

  const { dailyForecast, historical30Days, modelComparison, currentPrice, crop } = prediction;

  // Filter daily forecast according to 7, 15, 30 days
  const filteredForecast =
    horizonFilter === '7'
      ? dailyForecast.slice(0, 7)
      : horizonFilter === '15'
      ? dailyForecast.slice(0, 15)
      : dailyForecast;

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 transition-all">
      {/* Tab Navigation for Charts */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-emerald-50">
        <div className="flex items-center gap-2">
          <button
            id="tab-forecast-chart"
            onClick={() => setActiveChartTab('forecast')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeChartTab === 'forecast'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>
              {language === 'mr'
                ? 'किंमत अंदाज व विश्वासार्हता (Forecast)'
                : language === 'hi'
                ? 'भाव भविष्यवाणी व रेंज (Forecast)'
                : '7/15/30-Day Price Forecast Curve'}
            </span>
          </button>

          <button
            id="tab-historical-chart"
            onClick={() => setActiveChartTab('historical')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeChartTab === 'historical'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>
              {language === 'mr'
                ? 'ऐतिहासिक भाव व आवक'
                : language === 'hi'
                ? 'ऐतिहासिक भाव एवं आवक'
                : 'Historical Prices & Arrivals'}
            </span>
          </button>

          <button
            id="tab-ml-metrics"
            onClick={() => setActiveChartTab('mlMetrics')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeChartTab === 'mlMetrics'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>
              {language === 'mr'
                ? 'एमएल मॉडेल्स तुलना (MAE/RMSE)'
                : language === 'hi'
                ? 'एमएल मॉडल तुलना (MAE/RMSE)'
                : 'ML Model Evaluation (MAE/RMSE)'}
            </span>
          </button>
        </div>

        {/* Horizon Filter (For Forecast Chart) */}
        {activeChartTab === 'forecast' && (
          <div className="flex items-center bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
            <span className="text-[11px] font-bold text-slate-500 mr-1.5 ml-2">Days:</span>
            {(['7', '15', '30'] as const).map((days) => (
              <button
                key={days}
                id={`horizon-btn-${days}`}
                onClick={() => setHorizonFilter(days)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  horizonFilter === days
                    ? 'bg-white text-emerald-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {days}D
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 1. Forecast Trajectory Chart */}
      {activeChartTab === 'forecast' && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {language === 'mr'
                  ? 'अंदाजित बाजारभाव व ९०% संभाव्य किंमत कक्ष (Confidence Interval)'
                  : language === 'hi'
                  ? 'अनुमानित भाव एवं 90% सांख्यिकीय रेंज (Confidence Interval)'
                  : 'Predicted Price Curve with 90% Statistical Confidence Range'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'mr'
                  ? 'हिरवी रेषा अंदाजित दर दर्शवते; फिकट हिरवा पट्टा संभाव्य चढ-उतार दर्शवतो.'
                  : language === 'hi'
                  ? 'हरी रेखा अनुमानित भाव और हल्का हरा क्षेत्र संभावित उतार-चढ़ाव दिखाता है।'
                  : 'Solid emerald line represents expected central rate; shaded ribbon shows upper/lower error bounds.'}
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-600"></span>
                <span>AI Predicted (₹)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-emerald-100 border border-emerald-400"></span>
                <span>Confidence Band</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-amber-500"></span>
                <span>Govt MSP (₹{crop.msp2024_25})</span>
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredForecast} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis
                  domain={['dataMin - 100', 'dataMax + 100']}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  tickFormatter={(val) => `₹${val}`}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs border border-slate-700">
                          <div className="font-bold text-emerald-400 mb-1">
                            {data.date} (Day {data.day})
                          </div>
                          <div className="text-sm font-extrabold text-white mb-1.5">
                            Expected: ₹{data.predictedPrice}/qtl
                          </div>
                          <div className="text-slate-300 flex justify-between gap-4">
                            <span>Range:</span>
                            <span className="font-mono text-emerald-300">
                              ₹{data.lowerBound} - ₹{data.upperBound}
                            </span>
                          </div>
                          <div className="text-slate-400 text-[10px] mt-1 pt-1 border-t border-slate-800 flex justify-between gap-4">
                            <span>Supply / Demand:</span>
                            <span>
                              {data.supplyFactor}x / {data.demandFactor}x
                            </span>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine
                  y={crop.msp2024_25}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  label={{
                    value: `MSP: ₹${crop.msp2024_25}`,
                    position: 'right',
                    fill: '#b45309',
                    fontSize: 10,
                    fontWeight: 'bold',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="upperBound"
                  stroke="transparent"
                  fill="url(#colorConfidence)"
                />
                <Area
                  type="monotone"
                  dataKey="lowerBound"
                  stroke="transparent"
                  fill="#ffffff"
                />
                <Line
                  type="monotone"
                  dataKey="predictedPrice"
                  stroke="#059669"
                  strokeWidth={3}
                  dot={{ r: 3, fill: '#059669' }}
                  activeDot={{ r: 6, fill: '#10b981' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 2. Historical Price & Arrival Volume Chart */}
      {activeChartTab === 'historical' && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {language === 'mr'
                  ? 'मागील ३० दिवसांतील प्रत्यक्ष बाजारभाव आणि आवक (Arrivals)'
                  : language === 'hi'
                  ? 'पिछले 30 दिनों का वास्तविक मंडी भाव एवं आवक (Arrivals)'
                  : 'Historical 30-Day Mandi Price & Arrival Trends'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'mr'
                  ? 'निळी रेषा बाजारभाव दर्शवते; करडे बार रोजची आवक (टन) दर्शवतात.'
                  : language === 'hi'
                  ? 'नीली रेखा मंडी भाव और ग्रे बार दैनिक आवक (टन) दर्शाते हैं।'
                  : 'Blue curve indicates modal mandi rate; bars indicate daily APMC market arrival volume.'}
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                <span>Price (₹/qtl)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-slate-300"></span>
                <span>Arrival (Tons)</span>
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historical30Days} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis
                  yAxisId="left"
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  tickFormatter={(val) => `₹${val}`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  tickFormatter={(val) => `${val}T`}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs">
                          <div className="font-bold text-blue-400 mb-1">{data.date}</div>
                          <div className="text-white font-bold">Price: ₹{data.price}/qtl</div>
                          <div className="text-slate-300">Arrivals: {data.arrivalTons} Tons</div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="price"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 3. Machine Learning Benchmark & Feature Importance */}
      {activeChartTab === 'mlMetrics' && (
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                {t.mlHeading}
              </h3>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                Train: {modelComparison.trainSamplesCount.toLocaleString('en-IN')} | Test: {modelComparison.testSamplesCount.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-4">{t.trainingInfo}</p>

            {/* Models Metric Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {modelComparison.models.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${
                    idx === 0
                      ? 'bg-emerald-50/50 border-emerald-300 ring-1 ring-emerald-400/30'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-900">{m.name}</span>
                    {idx === 0 && (
                      <span className="text-[10px] font-extrabold uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-md">
                        Selected Primary
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500 block mb-3">{m.type}</span>

                  <div className="grid grid-cols-4 gap-2 text-center bg-white p-2.5 rounded-lg border border-slate-200/80">
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block">MAE</span>
                      <span className="text-xs font-extrabold text-slate-900">₹{m.mae}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block">RMSE</span>
                      <span className="text-xs font-extrabold text-slate-900">₹{m.rmse}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block">R² Score</span>
                      <span className="text-xs font-extrabold text-emerald-700">{m.r2Score}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block">MAPE</span>
                      <span className="text-xs font-extrabold text-slate-900">{m.mape}%</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 mt-2.5 leading-relaxed">{m.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Importance Bars */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
              {t.featureImportance} (% Weight in Ensemble)
            </h4>
            <div className="space-y-3">
              {modelComparison.featureImportances.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>{item.feature}</span>
                    <span className="font-mono text-emerald-700">{item.importancePercent}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-lime-500 h-full rounded-full transition-all"
                      style={{ width: `${item.importancePercent * 3.2}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
