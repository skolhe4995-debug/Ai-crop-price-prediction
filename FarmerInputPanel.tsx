import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CloudRain,
  Coins,
  Compass,
  DollarSign,
  Droplets,
  Layers,
  MapPin,
  RefreshCw,
  Scale,
  Sparkles,
  Sun,
  Thermometer,
  TrendingUp,
  Wind,
} from 'lucide-react';
import { CROPS_DATA, STATES_DATA } from '../data/agriData';
import { CropMetadata, DemandLevel, Language, PredictionInput, SeasonType, SupplyLevel } from '../types';
import { getTranslation } from '../utils/translations';

interface FarmerInputPanelProps {
  language: Language;
  inputState: PredictionInput;
  onChange: (updated: PredictionInput) => void;
  onPredict: () => void;
  isPredicting: boolean;
}

export const FarmerInputPanel: React.FC<FarmerInputPanelProps> = ({
  language,
  inputState,
  onChange,
  onPredict,
  isPredicting,
}) => {
  const t = getTranslation(language);
  const selectedCrop = CROPS_DATA.find((c) => c.id === inputState.cropId) || CROPS_DATA[0];

  // Available districts for selected state
  const stateObj = STATES_DATA.find((s) => s.state === inputState.state) || STATES_DATA[0];
  const availableDistricts = stateObj.districts;

  // Available mandis for selected district
  const districtObj =
    availableDistricts.find((d) => d.name === inputState.district) || availableDistricts[0];
  const availableMandis = districtObj ? districtObj.mandis : [];

  // Update weather defaults when district changes if not customized
  const handleDistrictChange = (distName: string) => {
    const d = availableDistricts.find((item) => item.name === distName);
    if (d) {
      onChange({
        ...inputState,
        district: distName,
        mandi: d.mandis[0] || '',
        recentRainfall: d.avgRainfallMm,
        expectedRainfall: Math.round(d.avgRainfallMm * 1.1),
        temperature: d.avgTempC,
        humidity: d.avgHumidity,
      });
    } else {
      onChange({ ...inputState, district: distName });
    }
  };

  const handleStateChange = (st: string) => {
    const newState = STATES_DATA.find((s) => s.state === st) || STATES_DATA[0];
    const firstDist = newState.districts[0];
    onChange({
      ...inputState,
      state: st,
      district: firstDist.name,
      mandi: firstDist.mandis[0] || '',
      recentRainfall: firstDist.avgRainfallMm,
      expectedRainfall: Math.round(firstDist.avgRainfallMm * 1.1),
      temperature: firstDist.avgTempC,
      humidity: firstDist.avgHumidity,
    });
  };

  const handleCropSelect = (crop: CropMetadata) => {
    const avgPrice = Math.round((crop.typicalPriceRange[0] + crop.typicalPriceRange[1]) / 2);
    onChange({
      ...inputState,
      cropId: crop.id,
      currentPrice: avgPrice,
      season: crop.defaultSeason,
    });
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-5 sm:p-6 transition-all">
      {/* Panel Title & Quick Category */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-emerald-50">
        <div>
          <h2 className="text-lg font-bold text-emerald-950 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            {language === 'mr'
              ? 'शेतकरी माहिती व पीक पॅरामीटर्स'
              : language === 'hi'
              ? 'किसान इनपुट एवं फसल विवरण'
              : 'Farmer Input & Market Parameters'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'mr'
              ? 'अचूक भाव अंदाजासाठी आपले पीक, बाजार समिती आणि हवामान निवडा'
              : language === 'hi'
              ? 'सटीक भविष्यवाणी के लिए अपनी फसल, मंडी और मौसम की जानकारी भरें'
              : 'Enter regional mandi parameters for AI econometric regression modeling'}
          </p>
        </div>

        {/* Selected Crop Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900 self-start sm:self-auto">
          <span>{language === 'mr' ? 'हमीभाव (MSP):' : language === 'hi' ? 'एमएसपी (MSP):' : 'Govt MSP:'}</span>
          <span className="font-bold text-emerald-700">₹{selectedCrop.msp2024_25}/qtl</span>
        </div>
      </div>

      {/* 1. Quick Crop Selector Chips */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5">
          {t.selectCrop}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {CROPS_DATA.map((c) => {
            const isSelected = c.id === inputState.cropId;
            const displayName =
              language === 'mr' ? c.nameMr : language === 'hi' ? c.nameHi : c.nameEn;
            return (
              <button
                key={c.id}
                id={`crop-chip-${c.id}`}
                type="button"
                onClick={() => handleCropSelect(c)}
                className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-md ring-2 ring-emerald-400/40'
                    : 'bg-slate-50 hover:bg-emerald-50/70 border-slate-200 text-slate-800'
                }`}
              >
                <span className="text-xs font-bold truncate w-full">{displayName}</span>
                <span
                  className={`text-[10px] mt-1 font-medium ${
                    isSelected ? 'text-emerald-100' : 'text-slate-500'
                  }`}
                >
                  {c.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Grid: Location & Pricing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {/* State */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            {t.selectState}
          </label>
          <select
            id="state-select"
            value={inputState.state}
            onChange={(e) => handleStateChange(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all font-medium"
          >
            {STATES_DATA.map((s) => (
              <option key={s.state} value={s.state}>
                {s.state}
              </option>
            ))}
          </select>
        </div>

        {/* District */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-emerald-600" />
            {t.selectDistrict}
          </label>
          <select
            id="district-select"
            value={inputState.district}
            onChange={(e) => handleDistrictChange(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all font-medium"
          >
            {availableDistricts.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        {/* Mandi */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-emerald-600" />
            {t.selectMandi}
          </label>
          <select
            id="mandi-select"
            value={inputState.mandi}
            onChange={(e) => onChange({ ...inputState, mandi: e.target.value })}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all font-medium"
          >
            {availableMandis.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Current Price */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-emerald-600" />
              {t.currentPrice}
            </span>
            <span className="text-[11px] font-normal text-slate-500">
              Range: ₹{selectedCrop.typicalPriceRange[0]} - ₹{selectedCrop.typicalPriceRange[1]}
            </span>
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">₹</span>
            <input
              id="current-price-input"
              type="number"
              value={inputState.currentPrice}
              onChange={(e) => onChange({ ...inputState, currentPrice: Number(e.target.value) })}
              className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
              placeholder="e.g. 2400"
            />
          </div>
        </div>

        {/* Harvest Date */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-emerald-600" />
            {t.harvestDate}
          </label>
          <input
            id="harvest-date-input"
            type="date"
            value={inputState.expectedHarvestDate}
            onChange={(e) => onChange({ ...inputState, expectedHarvestDate: e.target.value })}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all font-medium"
          />
        </div>

        {/* Season */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-emerald-600" />
            {t.season}
          </label>
          <select
            id="season-select"
            value={inputState.season}
            onChange={(e) => onChange({ ...inputState, season: e.target.value as SeasonType })}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all font-medium"
          >
            <option value="Kharif">{t.kharif}</option>
            <option value="Rabi">{t.rabi}</option>
            <option value="Zaid">{t.zaid}</option>
          </select>
        </div>
      </div>

      {/* 3. Weather & Market Dynamics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/80 mb-6">
        {/* Rainfall Controls */}
        <div className="bg-white p-3.5 rounded-xl border border-emerald-100 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-2">
            <span className="flex items-center gap-1.5">
              <CloudRain className="w-4 h-4 text-sky-600" />
              {t.recentRainfall}
            </span>
            <span className="text-sky-700 font-extrabold">{inputState.recentRainfall} mm</span>
          </div>
          <input
            type="range"
            min="0"
            max="120"
            value={inputState.recentRainfall}
            onChange={(e) => onChange({ ...inputState, recentRainfall: Number(e.target.value) })}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>0 mm</span>
            <span>60 mm</span>
            <span>120 mm</span>
          </div>
        </div>

        {/* Expected Rainfall */}
        <div className="bg-white p-3.5 rounded-xl border border-emerald-100 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-2">
            <span className="flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-blue-600" />
              {t.expectedRainfall}
            </span>
            <span className="text-blue-700 font-extrabold">{inputState.expectedRainfall} mm</span>
          </div>
          <input
            type="range"
            min="0"
            max="150"
            value={inputState.expectedRainfall}
            onChange={(e) => onChange({ ...inputState, expectedRainfall: Number(e.target.value) })}
            className="w-full accent-blue-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>Dry (0mm)</span>
            <span>Normal</span>
            <span>Heavy (150mm)</span>
          </div>
        </div>

        {/* Temperature & Humidity */}
        <div className="bg-white p-3.5 rounded-xl border border-emerald-100 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-2">
            <span className="flex items-center gap-1.5">
              <Thermometer className="w-4 h-4 text-amber-600" />
              {t.temperature}
            </span>
            <span className="text-amber-700 font-extrabold">{inputState.temperature}°C</span>
          </div>
          <input
            type="range"
            min="10"
            max="45"
            value={inputState.temperature}
            onChange={(e) => onChange({ ...inputState, temperature: Number(e.target.value) })}
            className="w-full accent-amber-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>Cool (10°C)</span>
            <span>Optimal (28°C)</span>
            <span>Hot (45°C)</span>
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-white p-3.5 rounded-xl border border-emerald-100 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-2">
            <span className="flex items-center gap-1.5">
              <Wind className="w-4 h-4 text-teal-600" />
              {t.humidity}
            </span>
            <span className="text-teal-700 font-extrabold">{inputState.humidity}%</span>
          </div>
          <input
            type="range"
            min="20"
            max="98"
            value={inputState.humidity}
            onChange={(e) => onChange({ ...inputState, humidity: Number(e.target.value) })}
            className="w-full accent-teal-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>Dry (20%)</span>
            <span>Comfort (60%)</span>
            <span>Humid (98%)</span>
          </div>
        </div>
      </div>

      {/* 4. Market Supply & Demand Level Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Market Arrival / Supply */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5 text-emerald-600" />
            {t.marketArrival}
          </label>
          <select
            id="market-arrival-select"
            value={inputState.marketArrival}
            onChange={(e) => onChange({ ...inputState, marketArrival: e.target.value as SupplyLevel })}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none font-medium"
          >
            <option value="low">{t.supplyLow}</option>
            <option value="moderate">{t.supplyModerate}</option>
            <option value="high">{t.supplyHigh}</option>
            <option value="glut">{t.supplyGlut}</option>
          </select>
        </div>

        {/* Crop Demand */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            {t.cropDemand}
          </label>
          <select
            id="crop-demand-select"
            value={inputState.cropDemand}
            onChange={(e) => onChange({ ...inputState, cropDemand: e.target.value as DemandLevel })}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none font-medium"
          >
            <option value="low">{t.demandLow}</option>
            <option value="moderate">{t.demandModerate}</option>
            <option value="high">{t.demandHigh}</option>
            <option value="very_high">{t.demandVeryHigh}</option>
          </select>
        </div>

        {/* Quantity (Quintals) */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
            {t.quantity}
          </label>
          <input
            id="quantity-quintals-input"
            type="number"
            min="1"
            max="10000"
            value={inputState.quantityQuintals || 50}
            onChange={(e) =>
              onChange({ ...inputState, quantityQuintals: Math.max(1, Number(e.target.value)) })
            }
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none font-bold"
            placeholder="e.g. 50 quintals"
          />
        </div>
      </div>

      {/* 5. Predict Action Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>
            {language === 'mr'
              ? 'XGBoost आणि Ridge लिनियर रिग्रेशन मॉडेल द्वारे त्वरित गणना'
              : language === 'hi'
              ? 'XGBoost एवं रिज लीनियर रिग्रेशन द्वारा त्वरित विश्लेषण'
              : 'Calculates 7/15/30-day forecast curves using XGBoost & Ridge ensembles'}
          </span>
        </div>

        <button
          id="run-prediction-btn"
          type="button"
          onClick={onPredict}
          disabled={isPredicting}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 active:scale-[0.98] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 disabled:opacity-75 disabled:cursor-not-allowed"
        >
          {isPredicting ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-lime-300" />
              <span>{t.recalculating}</span>
            </>
          ) : (
            <>
              <TrendingUp className="w-4 h-4 text-lime-300" />
              <span>{t.predictButton}</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
