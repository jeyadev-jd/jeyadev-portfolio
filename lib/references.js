// Primary sources and official docs cited by each article: papers, datasets and
// project documentation. Shown as "Sources and further reading" and sent as
// schema.org `citation`, so readers and search engines can check each claim.
const ref = {
  rag: { name: 'Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)', url: 'https://arxiv.org/abs/2005.11401' },
  faiss: { name: 'FAISS: library for efficient similarity search (Meta AI)', url: 'https://github.com/facebookresearch/faiss' },
  llamacpp: { name: 'llama.cpp: LLM inference in C/C++', url: 'https://github.com/ggml-org/llama.cpp' },
  qwen: { name: 'Qwen2.5 model family (Qwen team)', url: 'https://github.com/QwenLM/Qwen2.5' },
  minilm: { name: 'all-MiniLM-L6-v2 sentence embedding model', url: 'https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2' },
  fastapi: { name: 'FastAPI documentation', url: 'https://fastapi.tiangolo.com/' },
  uci: { name: 'UCI Machine Learning Repository: SMS Spam Collection', url: 'https://archive.ics.uci.edu/dataset/228/sms+spam+collection' },
  distilbert: { name: 'Sanh et al., DistilBERT, a distilled version of BERT (2019)', url: 'https://arxiv.org/abs/1910.01108' },
  sklearn: { name: 'scikit-learn: probability calibration', url: 'https://scikit-learn.org/stable/modules/calibration.html' },
  xgboost: { name: 'XGBoost documentation', url: 'https://xgboost.readthedocs.io/' },
  prophet: { name: 'Prophet forecasting library (Meta)', url: 'https://facebook.github.io/prophet/' },
  who: { name: 'WHO global air quality guidelines (2021)', url: 'https://www.who.int/publications/i/item/9789240034228' },
  cpcb: { name: 'Central Pollution Control Board, India', url: 'https://cpcb.nic.in/' },
  astar: { name: 'Hart, Nilsson and Raphael, A formal basis for the heuristic determination of minimum cost paths (1968)', url: 'https://doi.org/10.1109/TSSC.1968.300136' },
  ollama: { name: 'Ollama: run open models locally', url: 'https://ollama.com/' },
  discordpy: { name: 'discord.py documentation', url: 'https://discordpy.readthedocs.io/' },
  mcp: { name: 'Model Context Protocol specification', url: 'https://modelcontextprotocol.io/' },
  nextjs: { name: 'Next.js documentation', url: 'https://nextjs.org/docs' },
  workers: { name: 'Cloudflare Workers documentation', url: 'https://developers.cloudflare.com/workers/' },
  d1: { name: 'Cloudflare D1 documentation', url: 'https://developers.cloudflare.com/d1/' },
  hono: { name: 'Hono web framework', url: 'https://hono.dev/' },
  prisma: { name: 'Prisma ORM documentation', url: 'https://www.prisma.io/docs' },
}

export const references = {
  'offline-rag-on-budget-pcs': [ref.rag, ref.faiss, ref.llamacpp, ref.qwen, ref.minilm, ref.fastapi],
  'scam-sms-detection-india': [ref.uci, ref.distilbert, ref.sklearn, ref.fastapi],
  'chennai-air-quality-dashboard': [ref.xgboost, ref.astar, ref.who, ref.cpcb],
  'local-llm-discord-content-pipeline': [ref.ollama, ref.discordpy, ref.mcp, ref.fastapi],
  'attendance-analytics-erp': [ref.nextjs, ref.workers, ref.d1, ref.hono, ref.prisma],
  'ai-powered-air-quality-projects': [ref.prophet, ref.xgboost, ref.who, ref.cpcb],
}

export const getReferences = (slug) => references[slug] ?? []
