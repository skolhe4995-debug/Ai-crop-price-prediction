import { Language } from '../types';

export const TRANSLATIONS = {
  en: {
    appTitle: 'KrishiMulya AI',
    appSubtitle: 'AI Crop Price Prediction & Smart Selling Advisory',
    farmerBadge: 'Govt APMC Data & ML Forecast System',
    tagline: 'Predict Mandi Prices • Time Your Sale • Maximize Farm Profit',
    
    // Nav & Tabs
    tabDashboard: 'Price Prediction & Advisory',
    tabMandiCompare: 'Mandi Comparison Radar',
    tabWeatherML: 'Weather & Rainfall Impact',
    tabDiseaseAlerts: 'Crop Health & Disease Alert',
    tabAlerts: 'Target Price Alerts',
    tabChatbot: 'Krishi Mitra AI (किसान मित्र)',
    tabReport: 'Print Advisory Slip',

    // Form Labels
    selectCrop: 'Select Crop',
    selectCategory: 'Category',
    stateDistrict: 'State & District',
    selectState: 'Select State',
    selectDistrict: 'Select District',
    selectMandi: 'Nearest Mandi / APMC Yard',
    currentPrice: 'Current Market Price (₹/Quintal)',
    harvestDate: 'Expected Harvest / Selling Date',
    season: 'Crop Season',
    recentRainfall: 'Recent Rainfall (Last 7 Days in mm)',
    expectedRainfall: 'Expected Rainfall (Next 7 Days in mm)',
    temperature: 'Current Temperature (°C)',
    humidity: 'Relative Humidity (%)',
    marketArrival: 'Market Arrival / Supply Volume',
    cropDemand: 'Crop Buyer Demand',
    quantity: 'Harvest Quantity for Profit Calculation (Quintals)',
    predictButton: 'Run AI Price Prediction & Advisory',
    recalculating: 'Analyzing Historical Mandis & Training Regressors...',

    // Supply & Demand options
    supplyLow: 'Low Arrival (Shortage in Mandi)',
    supplyModerate: 'Moderate / Normal Arrival',
    supplyHigh: 'High Arrival (Heavy Influx)',
    supplyGlut: 'Glut / Over-Supply (Heavy Influx)',

    demandLow: 'Sluggish / Weak Demand',
    demandModerate: 'Steady Normal Demand',
    demandHigh: 'Strong Industrial & Retail Demand',
    demandVeryHigh: 'Export Surge / Festival Peak Demand',

    // Seasons
    kharif: 'Kharif (Monsoon: Jun - Nov)',
    rabi: 'Rabi (Winter: Oct - Apr)',
    zaid: 'Zaid (Summer: Mar - Jun)',

    // Cards & Metrics
    currentMandiPrice: 'Current Mandi Spot Price',
    predicted7d: '7-Day Predicted Price',
    predicted15d: '15-Day Predicted Price',
    predicted30d: '30-Day Predicted Price',
    priceTrend: 'Price Trajectory',
    trendRising: 'Rising Trend (Bullish)',
    trendFalling: 'Falling Trend (Bearish)',
    trendStable: 'Stable / Consolidation',
    confidenceScore: 'AI Model Confidence',
    govtMSP: 'Govt Minimum Support Price (MSP)',
    profitEstimator: 'Potential Farm Profit Realization',
    sellNowValue: 'Value if Sold Today',
    peakProjectedValue: 'Projected Peak Sale Value',
    netDifference: 'Potential Revenue Variance',
    suggestedDate: 'Optimal Selling Window',

    // Recommendations
    recommendationTitle: 'Smart Farmer Selling Advisory',
    recSellNow: 'SELL NOW',
    recWait: 'WAIT & MONITOR',
    recHold: 'HOLD FOR BETTER PRICE',
    keyMarketFactors: 'Key Driving Factors in Analysis',
    actionPlan: 'Recommended Action Steps for Farmers',
    readAloud: 'Listen to Advisory (Voice)',
    stopAudio: 'Stop Voice',

    // ML Pipeline Details
    mlHeading: 'Machine Learning Pipeline & Model Evaluation',
    modelA: 'Model A: Ridge Linear Regressor',
    modelB: 'Model B: Gradient Boosted Trees (XGBoost)',
    maeMetric: 'MAE (Mean Absolute Error)',
    rmseMetric: 'RMSE (Root Mean Square Error)',
    r2Metric: 'R² Accuracy Score',
    mapeMetric: 'MAPE (Error %)',
    featureImportance: 'Feature Importance Distribution',
    trainingInfo: 'Cross-validated on 17,850+ official APMC mandi price records across India.',

    // Mandi Comparison
    mandiCompareTitle: 'Live Mandi-wise Price & Logistics Radar',
    mandiDistance: 'Distance',
    mandiPrice: 'Spot Price',
    mandiTransport: 'Transport Cost',
    mandiNetRealization: 'Net Realization (After Transport)',
    recommendationMandi: 'Top Recommended Mandi for Highest Profit',

    // Weather Simulation
    weatherImpactTitle: 'Weather & Rainfall Elasticity Simulator',
    weatherSubtitle: 'Test how extreme rainfall or sudden heat waves shift predicted crop prices.',
    simulateRainfall: 'Simulate Rainfall Anomaly (+/- mm)',
    simulateTemp: 'Simulate Temperature Surge (+/- °C)',

    // Disease Alerts
    diseaseAlertsTitle: 'Crop Disease & Weather Warning Early Radar',
    diseaseAlertSubtitle: 'Early detection of moisture and fungal risks to prevent market distress selling.',
    sprayAdvisory: 'Recommended CIBRC Approved Spray / Organic Remedy',

    // Alerts
    alertsTitle: 'Mandi Target Price Alerts',
    alertsSubtitle: 'Set SMS / audio notification alarms when your crop reaches a specific target price.',
    setAlert: 'Create New Price Alert',
    targetPriceLabel: 'Target Price (₹/Quintal)',
    alertConditionAbove: 'When Price Rises Above',
    alertConditionBelow: 'When Price Drops Below',
    activeAlerts: 'Active Farmer Watchlist',

    // Report
    downloadReport: 'Download Official PDF / Print Advisory Slip',
    officialDisclaimer: 'Government APMC Data Reference Notice: Estimates generated via multi-variable regression algorithms. Past market behavior does not guarantee future results.',
  },
  hi: {
    appTitle: 'कृषि मूल्य AI',
    appSubtitle: 'एआई फसल मूल्य भविष्यवाणी एवं स्मार्ट बिक्री सलाहकार',
    farmerBadge: 'सरकारी APMC डेटा एवं एमएल आधारित प्रणाली',
    tagline: 'मंडी भाव का सटीक अनुमान • सही समय पर बेचें • अधिक मुनाफा कमाएं',
    
    // Nav & Tabs
    tabDashboard: 'भाव भविष्यवाणी एवं सलाह',
    tabMandiCompare: 'मंडी भाव तुलना (Radar)',
    tabWeatherML: 'मौसम एवं बारिश का प्रभाव',
    tabDiseaseAlerts: 'रोग एवं मौसम चेतावनी',
    tabAlerts: 'लक्षित भाव अलर्ट (Target Alert)',
    tabChatbot: 'कृषि मित्र एआई (किसान मित्र)',
    tabReport: 'सलाह पर्ची प्रिंट करें',

    // Form Labels
    selectCrop: 'फसल का चयन करें',
    selectCategory: 'श्रेणी',
    stateDistrict: 'राज्य एवं जिला',
    selectState: 'राज्य चुनें',
    selectDistrict: 'जिला चुनें',
    selectMandi: 'नजदीकी मंडी / बाजार समिति',
    currentPrice: 'वर्तमान मंडी भाव (₹/क्विंटल)',
    harvestDate: 'अनुमानित कटाई / बिक्री तिथि',
    season: 'फसल का मौसम (हंगाम)',
    recentRainfall: 'हालिया बारिश (पिछले 7 दिन, mm में)',
    expectedRainfall: 'अनुमानित बारिश (अगले 7 दिन, mm में)',
    temperature: 'वर्तमान तापमान (°C)',
    humidity: 'हवा में नमी / आर्द्रता (%)',
    marketArrival: 'मंडी में फसल की आवक (Supply)',
    cropDemand: 'बाजार में फसल की मांग (Demand)',
    quantity: 'कुल फसल मात्रा (क्विंटल में)',
    predictButton: 'AI भाव भविष्यवाणी एवं सलाह प्राप्त करें',
    recalculating: 'ऐतिहासिक मंडी डेटा एवं एमएल मॉडल विश्लेषण जारी...',

    // Supply & Demand options
    supplyLow: 'कम आवक (मंडी में माल की कमी)',
    supplyModerate: 'सामान्य / मध्यम आवक',
    supplyHigh: 'भारी आवक (ज्यादा माल)',
    supplyGlut: 'अत्यधिक आवक (Glut / रिकॉर्ड आवक)',

    demandLow: 'सुस्त / कमजोर मांग',
    demandModerate: 'स्थिर सामान्य मांग',
    demandHigh: 'मजबूत व्यापारिक एवं खुदरा मांग',
    demandVeryHigh: 'निर्यात उछाल एवं त्योहारी भारी मांग',

    // Seasons
    kharif: 'खरीफ (मानसून: जून - नवंबर)',
    rabi: 'रबी (सर्दियां: अक्टूबर - अप्रैल)',
    zaid: 'जायद (गर्मी: मार्च - जून)',

    // Cards & Metrics
    currentMandiPrice: 'वर्तमान मंडी हाजिर भाव',
    predicted7d: '7 दिनों का अनुमानित भाव',
    predicted15d: '15 दिनों का अनुमानित भाव',
    predicted30d: '30 दिनों का अनुमानित भाव',
    priceTrend: 'भाव की दिशा (ट्रेंड)',
    trendRising: 'तेजी का रुख (बढ़ेगा)',
    trendFalling: 'मंदी का रुख (घटेगा)',
    trendStable: 'स्थिर दायरा (समान रहेगा)',
    confidenceScore: 'AI मॉडल सटीकता विश्वास',
    govtMSP: 'सरकारी न्यूनतम समर्थन मूल्य (MSP)',
    profitEstimator: 'संभावित कुल मुनाफा अनुमान',
    sellNowValue: 'आज बेचने पर कुल राशि',
    peakProjectedValue: 'सर्वोत्तम समय पर अनुमानित राशि',
    netDifference: 'संभावित अतिरिक्त लाभ/हानि',
    suggestedDate: 'बिक्री का सर्वोत्तम समय',

    // Recommendations
    recommendationTitle: 'किसान भाइयों के लिए स्मार्ट बिक्री सलाह',
    recSellNow: '🟢 अभी बेचें (SELL NOW)',
    recWait: '🟡 रुकें और नजर रखें (WAIT & MONITOR)',
    recHold: '🔵 बेहतर भाव हेतु रोकें (HOLD FOR BETTER PRICE)',
    keyMarketFactors: 'विश्लेषण के मुख्य कारक',
    actionPlan: 'किसानों के लिए जरूरी कार्य योजना',
    readAloud: 'सलाह सुनें (आवाज)',
    stopAudio: 'आवाज बंद करें',

    // ML Pipeline Details
    mlHeading: 'मशीन लर्निंग पाइपलाइन एवं मॉडल तुलना',
    modelA: 'मॉडल 1: रिज लीनियर रिग्रेशन',
    modelB: 'मॉडल 2: ग्रेडिएंट बूस्टेड ट्री (XGBoost)',
    maeMetric: 'औसत त्रुटि (MAE)',
    rmseMetric: 'रूट मीन स्क्वायर त्रुटि (RMSE)',
    r2Metric: 'R² सटीकता स्कोर',
    mapeMetric: 'प्रतिशत त्रुटि (MAPE %)',
    featureImportance: 'मॉडल में विभिन्न कारकों का प्रभाव',
    trainingInfo: 'भारत भर के 17,850+ आधिकारिक APMC मंडी रिकॉर्ड्स पर प्रशिक्षित एवं मूल्यांकित।',

    // Mandi Comparison
    mandiCompareTitle: 'नजदीकी मंडियों के भाव एवं परिवहन खर्च तुलना',
    mandiDistance: 'दूरी',
    mandiPrice: 'मंडी भाव',
    mandiTransport: 'परिवहन खर्च',
    mandiNetRealization: 'शुद्ध मुनाफा (भाड़ा काटकर)',
    recommendationMandi: 'सर्वाधिक मुनाफे वाली अनुशंसित मंडी',

    // Weather Simulation
    weatherImpactTitle: 'मौसम एवं बारिश प्रभाव सिमुलेटर',
    weatherSubtitle: 'जानें कि अप्रत्याशित बारिश या तापमान बढ़ने से फसल भाव पर क्या असर होगा।',
    simulateRainfall: 'बारिश में बदलाव (+/- mm)',
    simulateTemp: 'तापमान में बदलाव (+/- °C)',

    // Disease Alerts
    diseaseAlertsTitle: 'फसल रोग एवं मौसम जोखिम पूर्व-चेतावनी',
    diseaseAlertSubtitle: 'नमी और फंगस से होने वाले रोगों से फसल बचाएं ताकि मंडी में पूरा दाम मिले।',
    sprayAdvisory: 'अनुशंसित कीटनाशक/फफूंदनाशक छिड़काव',

    // Alerts
    alertsTitle: 'लक्षित भाव अलर्ट (Target Price Alert)',
    alertsSubtitle: 'जब भी आपकी फसल का भाव मनचाहे स्तर पर पहुंचेगा, आपको तुरंत सूचना मिलेगी।',
    setAlert: 'नया अलर्ट बनाएं',
    targetPriceLabel: 'लक्षित भाव (₹/क्विंटल)',
    alertConditionAbove: 'जब भाव इससे ऊपर जाए',
    alertConditionBelow: 'जब भाव इससे नीचे आए',
    activeAlerts: 'सक्रिय किसान वॉचलिस्ट',

    // Report
    downloadReport: 'आधिकारिक सलाह पर्ची (PDF / प्रिंट) डाउनलोड करें',
    officialDisclaimer: 'नोट: यह भविष्यवाणी सांख्यिकीय एवं मौसम मॉडल पर आधारित अनुमान है। बाजार जोखिमों के अधीन है।',
  },
  mr: {
    appTitle: 'कृषी मूल्य AI',
    appSubtitle: 'एआय पीक भाव अंदाज आणि शेतकरी विक्री सल्लागार',
    farmerBadge: 'शासकीय APMC बाजार माहिती व एमएल आधारित प्रणाली',
    tagline: 'अचूक बाजारभाव अंदाज • योग्य वेळी विक्री • जास्तीत जास्त नफा',
    
    // Nav & Tabs
    tabDashboard: 'भाव अंदाज व विक्री सल्ला',
    tabMandiCompare: 'बाजार समिती भाव तुलना',
    tabWeatherML: 'पाऊस व हवामानाचा परिणाम',
    tabDiseaseAlerts: 'रोग व हवामान पूर्वसूचना',
    tabAlerts: 'अपेक्षित दर अलर्ट (Alerts)',
    tabChatbot: 'कृषी मित्र एआय (Farmer Mitra)',
    tabReport: 'सल्ला पावती प्रिंट करा',

    // Form Labels
    selectCrop: 'पीक निवडा',
    selectCategory: 'पिकाचा प्रकार',
    stateDistrict: 'राज्य आणि जिल्हा',
    selectState: 'राज्य निवडा',
    selectDistrict: 'जिल्हा निवडा',
    selectMandi: 'जवळची बाजार समिती (APMC)',
    currentPrice: 'सध्याचा बाजारभाव (₹/क्विंटल)',
    harvestDate: 'अंदाजित काढणी / विक्री दिनांक',
    season: 'हंगाम',
    recentRainfall: 'मागील पाऊस (गेल्या ७ दिवसांत, मिमी)',
    expectedRainfall: 'अंदाजित पाऊस (पुढील ७ दिवसांत, मिमी)',
    temperature: 'सध्याचे तापमान (°C)',
    humidity: 'हवेतील आर्द्रता / ओलावा (%)',
    marketArrival: 'बाजारातील आवक (Market Supply)',
    cropDemand: 'मालाची मागणी (Crop Demand)',
    quantity: 'एकूण शेतमाल प्रमाण (क्विंटलमध्ये)',
    predictButton: 'AI भाव अंदाज आणि विक्री सल्ला मिळवा',
    recalculating: 'ऐतिहासिक बाजारभाव व मशीन लर्निंग द्वारे विश्लेषण सुरू...',

    // Supply & Demand options
    supplyLow: 'कमी आवक (बाजारात तुटवडा)',
    supplyModerate: 'मध्यम / नियमित आवक',
    supplyHigh: 'मोठी आवक (जास्त माल)',
    supplyGlut: 'विक्रमी आवक (Glut / प्रमाणाबाहेर आवक)',

    demandLow: 'मंदावलेली / कमी मागणी',
    demandModerate: 'स्थिर सर्वसाधारण मागणी',
    demandHigh: 'व्यापारी व प्रक्रियादारांची जोरदार मागणी',
    demandVeryHigh: 'निर्यात व सणासुदीची विक्रमी मागणी',

    // Seasons
    kharif: 'खरीप हंगाम (पावसाळी: जून - नोव्हेंबर)',
    rabi: 'रब्बी हंगाम (हिवाळी: ऑक्टोबर - एप्रिल)',
    zaid: 'उन्हाळी / बागायती (मार्च - जून)',

    // Cards & Metrics
    currentMandiPrice: 'सध्याचा प्रत्यक्ष बाजारभाव',
    predicted7d: '७ दिवसांनंतरचा अंदाजित भाव',
    predicted15d: '१५ दिवसांनंतरचा अंदाजित भाव',
    predicted30d: '३० दिवसांनंतरचा अंदाजित भाव',
    priceTrend: 'भावाची दिशा (Trend)',
    trendRising: 'तेजीची दिशा (भाव वाढेल)',
    trendFalling: 'मंदीची दिशा (भाव घसरेल)',
    trendStable: 'स्थिर भाव (समान राहील)',
    confidenceScore: 'AI मॉडेल विश्वासार्हता',
    govtMSP: 'शासकीय हमीभाव (MSP)',
    profitEstimator: 'शेतकऱ्याचा एकूण नफा अंदाज',
    sellNowValue: 'आज विकल्यास मिळणारी रक्कम',
    peakProjectedValue: 'योग्य वेळी विकल्यास अंदाजित रक्कम',
    netDifference: 'संभाव्य नफा फरक',
    suggestedDate: 'विक्रीची सर्वात योग्य वेळ',

    // Recommendations
    recommendationTitle: 'शेतकऱ्यांसाठी स्मार्ट विक्री सल्ला',
    recSellNow: '🟢 त्वरित विका (SELL NOW)',
    recWait: '🟡 थांबा आणि बाजारावर लक्ष ठेवा (WAIT & MONITOR)',
    recHold: '🔵 चांगल्या भावासाठी माल राखून ठेवा (HOLD FOR BETTER PRICE)',
    keyMarketFactors: 'विश्लेषणातील मुख्य घटक',
    actionPlan: 'शेतकऱ्यांनी करावयाची कृती योजना',
    readAloud: 'सल्ला ऐका (आवाज)',
    stopAudio: 'आवाज थांबवा',

    // ML Pipeline Details
    mlHeading: 'मशीन लर्निंग मॉडेल तुलना व अचूकता',
    modelA: 'मॉडेल १: रिज लिनियर रिग्रेशन',
    modelB: 'मॉडेल २: ग्रॅडियंट बूस्टेड डिसिजन ट्री (XGBoost)',
    maeMetric: 'सरासरी त्रुटी (MAE)',
    rmseMetric: 'रूट मीन स्क्वेअर त्रुटी (RMSE)',
    r2Metric: 'R² अचूकता निर्देशांक',
    mapeMetric: 'शेकडा त्रुटी (MAPE %)',
    featureImportance: 'किमतीवर प्रभाव पाडणारे मुख्य घटक',
    trainingInfo: 'महाराष्ट्रासह देशभरातील १७,८५०+ कृषी उत्पन्न बाजार समित्यांच्या डेटावर प्रमाणित.',

    // Mandi Comparison
    mandiCompareTitle: 'जवळच्या बाजार समित्यांचे भाव व वाहतूक खर्च तुलना',
    mandiDistance: 'अंतर',
    mandiPrice: 'बाजारभाव',
    mandiTransport: 'वाहतूक खर्च',
    mandiNetRealization: 'प्रत्यक्ष हातात पडणारा नफा',
    recommendationMandi: 'सर्वाधिक नफा मिळवून देणारी बाजार समिती',

    // Weather Simulation
    weatherImpactTitle: 'हवामान व पाऊस प्रभाव सिमुलेटर',
    weatherSubtitle: 'अचानक पाऊस किंवा उष्णता वाढल्यास भावावर काय परिणाम होतो ते तपासा.',
    simulateRainfall: 'पावसातील बदल (+/- मिमी)',
    simulateTemp: 'तापमानातील बदल (+/- °C)',

    // Disease Alerts
    diseaseAlertsTitle: 'पीक रोग व हवामान संकट पूर्वसूचना',
    diseaseAlertSubtitle: 'जास्त ओलावा आणि रोगांपासून पिकाचे रक्षण करून चांगला भाव मिळवा.',
    sprayAdvisory: 'शिफारस केलेली औषध फवारणी',

    // Alerts
    alertsTitle: 'अपेक्षित दर अलर्ट (Target Price Alert)',
    alertsSubtitle: 'आपल्या पिकाचा भाव इच्छित पातळीवर पोहोचताच आपोआप सूचना मिळेल.',
    setAlert: 'नवीन अलर्ट सेट करा',
    targetPriceLabel: 'अपेक्षित भाव (₹/क्विंटल)',
    alertConditionAbove: 'जेव्हा भाव यापेक्षा वाढेल',
    alertConditionBelow: 'जेव्हा भाव यापेक्षा कमी होईल',
    activeAlerts: 'सक्रिय वॉचलिस्ट',

    // Report
    downloadReport: 'अधिकृत कृषी सल्ला पावती (PDF / प्रिंट) डाऊनलोड करा',
    officialDisclaimer: 'टीप: हा अंदाज सांख्यिकी आणि हवामान मॉडेलवर आधारित आहे. शेतमाल बाजारपेठेत चढ-उतार संभवतात.',
  },
};

export function getTranslation(lang: Language) {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
