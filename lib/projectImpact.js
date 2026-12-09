// Headline numbers per project. Every figure comes from that project's README or
// write-up (see lib/projectExtras.js); projects without measured results have none.
// `value` is shown big; `label` explains it in a few words.
export const impact = {
  scamshield: [
    { value: '98.4%', label: 'accuracy on Indian scam SMS' },
    { value: '99.3%', label: 'scam recall' },
    { value: '0.97', label: 'F1, matching DistilBERT' },
    { value: '6,061', label: 'test messages' },
  ],
  'phys-trust-lite': [
    { value: '9%', label: 'lower error than fixed-weight fusion' },
    { value: '90%', label: 'conformal uncertainty band' },
    { value: '1', label: 'low-cost sensor node' },
  ],
  'sret-rag': [
    { value: '4', label: 'budget PCs, one role each' },
    { value: '0', label: 'cloud calls after setup' },
    { value: '7B', label: 'Qwen2.5 model on CPU' },
    { value: '8 GB', label: 'RAM per machine' },
  ],
  'pollumap-v3': [
    { value: '24 h', label: 'XGBoost AQI forecast' },
    { value: '4', label: 'data sources fused' },
    { value: '3', label: 'route modes with A* search' },
  ],
  frontier: [
    { value: '10+', label: 'content sources' },
    { value: '0', label: 'cloud API calls' },
    { value: 'Local', label: 'LLM: Gemma 3 4B on Ollama' },
  ],
  'attendance-erp': [
    { value: '<1 day', label: 'problem to working MVP' },
    { value: 'Edge', label: 'Cloudflare Workers + D1' },
  ],
  absorbai: [
    { value: '~45', label: 'drugs simulated' },
    { value: '10', label: 'layer PK/PD engine' },
    { value: '2', label: 'roles: doctor and patient' },
  ],
  'market-oracle': [
    { value: '9', label: 'model ensemble' },
    { value: 'Bayesian', label: 'meta-ensemble with intervals' },
  ],
  hyperlocalaq: [
    { value: '7', label: 'APIs fused' },
    { value: 'Area', label: 'level estimates between stations' },
  ],
  'cardio-disease-detection-engine': [
    { value: '0.962', label: 'ROC-AUC on held-out data' },
    { value: '88.7%', label: 'accuracy, stacking ensemble' },
  ],
  aerosight: [
    { value: '2nd', label: 'place, Research Day 2025' },
    { value: '2', label: 'models: Prophet + XGBoost' },
  ],
  'ai-drug-food-interactions': [
    { value: '99.2%', label: 'accuracy, gradient boosting' },
    { value: '6', label: 'interaction classes' },
  ],
  'intel-scene-classification': [
    { value: '~93%', label: 'test accuracy, ensemble' },
    { value: '3', label: 'approaches compared' },
  ],
  'glove-from-scratch': [
    { value: '4.93×', label: 'GPU speed-up over CPU' },
    { value: '99.72%', label: 'sparse co-occurrence matrix' },
    { value: '26 s', label: 'for 30 training epochs' },
  ],
  voteiq: [
    { value: '8 h', label: 'build time at Prompt Wars' },
    { value: 'Top 250', label: 'of 17,165 developers' },
  ],
  'quantum-teleportation-simulation': [
    { value: '~99%', label: 'fidelity without noise' },
    { value: '66.7%', label: 'classical limit shown live' },
  ],
  'arduino-calc-matrix-edition': [
    { value: '8%', label: 'of flash used' },
    { value: '3', label: 'platforms over USB' },
  ],
}

export const getImpact = (slug) => impact[slug] ?? []
