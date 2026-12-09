import {
  siPython, siTensorflow, siPytorch, siScikitlearn, siFastapi, siReact, siNextdotjs,
  siNodedotjs, siMongodb, siPostgresql, siDocker, siGooglegemini, siMeta, siOpencv,
  siTypescript, siCloudflare, siHuggingface, siFlutter, siPandas, siGithub, siYoutube,
} from 'simple-icons'

// LinkedIn was removed from simple-icons, so its mark is kept here.
const linkedin = {
  title: 'LinkedIn',
  hex: '0A66C2',
  path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
}

// XGBoost and LightGBM have no official marks: a small tree glyph stands in.
const tree = (title, hex) => ({
  title,
  hex,
  path: 'M12 2a3 3 0 0 1 1 5.83V10h5a2 2 0 0 1 2 2v2.17a3 3 0 1 1-2 0V12h-5v2.17a3 3 0 1 1-2 0V12H6v2.17a3 3 0 1 1-2 0V12a2 2 0 0 1 2-2h5V7.83A3 3 0 0 1 12 2z',
})

const byName = {
  Python: siPython,
  TensorFlow: siTensorflow,
  PyTorch: siPytorch,
  'Scikit-learn': siScikitlearn,
  FastAPI: siFastapi,
  React: siReact,
  'Next.js': siNextdotjs,
  'Node.js': siNodedotjs,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  Docker: siDocker,
  'Gemini API': siGooglegemini,
  FAISS: siMeta,
  OpenCV: siOpencv,
  TypeScript: siTypescript,
  Cloudflare: siCloudflare,
  'Hugging Face': siHuggingface,
  Flutter: siFlutter,
  Pandas: siPandas,
  XGBoost: tree('XGBoost', '189FDD'),
  LightGBM: tree('LightGBM', '3E9A3E'),
  GitHub: siGithub,
  YouTube: siYoutube,
  LinkedIn: linkedin,
}

export const hasIcon = (name) => Boolean(byName[name])

export function BrandIcon({ name, size = 22, className, colored = true }) {
  const icon = byName[name]
  if (!icon) return null
  return (
    <svg
      role="img"
      aria-label={icon.title}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill={colored ? `#${icon.hex}` : 'currentColor'}
    >
      <path d={icon.path} />
    </svg>
  )
}
