// Builds lib/techIcons.json: one icon per tech name used anywhere in data/profile.json
// (plus a few extras). Brand logos come from simple-icons; tools without a brand logo
// get a matching line icon from lucide. Run: node scripts/gen-tech-icons.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import * as si from 'simple-icons'

const profile = JSON.parse(readFileSync(new URL('../data/profile.json', import.meta.url)))
const names = new Set([
  ...profile.skills,
  ...profile.projects.flatMap((p) => p.tech),
  ...profile.experience.flatMap((e) => e.tech ?? []),
  'GitHub', 'YouTube', 'LinkedIn', 'OpenCV', 'Cloudflare', 'Hugging Face', 'Flutter', 'Pandas', 'TypeScript',
])

// Brand logo for names that don't match a simple-icons title directly.
const brandAlias = {
  'Gemini API': 'siGooglegemini', 'Gemini 2.0 Flash': 'siGooglegemini', 'Gemma 1.5B': 'siGooglegemini',
  Java: 'siOpenjdk', CUDA: 'siNvidia', JWT: 'siJsonwebtokens', Web3: 'siWeb3dotjs', 'Google OAuth': 'siGoogle',
  'HTML/CSS': 'siHtml5', 'Vanilla JS': 'siJavascript', D1: 'siCloudflare', 'Cloudflare Workers': 'siCloudflareworkers',
  'discord.py': 'siDiscord', Instaloader: 'siInstagram', Transformers: 'siHuggingface',
  'sentence-transformers': 'siHuggingface', DistilBERT: 'siHuggingface', ChemBERTa: 'siHuggingface',
  MCP: 'siModelcontextprotocol', WebSocket: 'siSocketdotio', 'Qwen2.5': 'siQwen', 'llama.cpp': 'siOllama',
  'Hugging Face': 'siHuggingface',
}

// Line icon (lucide name) for tools and skills that have no brand logo.
const lineIcon = {
  XGBoost: 'TreePine', LightGBM: 'TreePine', CatBoost: 'TreePine',
  Prophet: 'ChartSpline', NeuralProphet: 'ChartSpline', Chronos: 'ChartSpline',
  FAISS: 'Database', ChromaDB: 'Database', NetworkX: 'Network', 'Grad-CAM': 'ScanEye',
  YOLOv4: 'ScanSearch', Darknet: 'ScanSearch', 'TF-IDF': 'Text', 'IDW Modeling': 'Map',
  'Open-Meteo': 'CloudSun', Multer: 'Upload', FullCalendar: 'CalendarDays', joblib: 'Package',
  BeautifulSoup: 'Soup', Playwright: 'Globe', LiteSpeed: 'Zap', 'Web Serial API': 'Usb',
  'REST APIs': 'Webhook', 'Data Analysis': 'ChartLine', Algorithms: 'Workflow', 'Data Structures': 'Boxes',
  OOP: 'Shapes', Leadership: 'Users', 'Event Coordination': 'CalendarDays', 'Content Strategy': 'PenLine',
  'Digital Marketing': 'Megaphone',
}

// Accent colours for line icons that stand in for a library's own logo.
const lineColor = { XGBoost: '#1a8fc4', LightGBM: '#3e9a3e', CatBoost: '#d9a400', Prophet: '#0467df', NeuralProphet: '#0467df', FAISS: '#0467df' }

const norm = (s) => s.toLowerCase().replace(/\+/g, 'plus').replace(/\./g, 'dot').replace(/[^a-z0-9]/g, '')
const byTitle = {}
for (const [k, v] of Object.entries(si)) if (k.startsWith('si')) { byTitle[norm(v.title)] = k; byTitle[k.slice(2).toLowerCase()] ??= k }

// Brand colours too pale to read on white keep their hue but are darkened.
const readable = (hex) => {
  const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const lum = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255
  if (lum <= 0.6) return `#${hex}`
  const k = 0.55 / lum
  return `#${rgb.map((c) => Math.round(c * k).toString(16).padStart(2, '0')).join('')}`
}

const out = {}
const missing = []
for (const name of [...names].sort()) {
  const key = brandAlias[name] ?? byTitle[norm(name)]
  if (key && si[key]) out[name] = { type: 'brand', title: si[key].title, color: readable(si[key].hex), path: si[key].path }
  else if (lineIcon[name]) out[name] = { type: 'line', icon: lineIcon[name], ...(lineColor[name] && { color: lineColor[name] }) }
  else missing.push(name)
}
// LinkedIn is not in simple-icons.
out.LinkedIn = { type: 'brand', title: 'LinkedIn', color: '#0A66C2', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' }
missing.splice(missing.indexOf('LinkedIn') >>> 0, missing.includes('LinkedIn') ? 1 : 0)

writeFileSync(new URL('../lib/techIcons.json', import.meta.url), JSON.stringify(out, null, 1) + '\n')
console.log(`${Object.keys(out).length} icons written`, missing.length ? `| no icon: ${missing.join(', ')}` : '| every name covered')
