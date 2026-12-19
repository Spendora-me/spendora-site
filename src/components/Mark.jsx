import { useId } from 'react'

// Spendora split icon (Amb's design, 19 Dec 2026). The burgundy "water" inside the S
// drifts on its own; when a visitor hovers any contact action (html.cta-hot), the
// water level glides up. Ids are per-instance so header + footer marks don't clash.
const S_PATH = 'M121.03 179.32Q108.36 179.32 98.18 174.85Q88 170.37 81.47 162.02Q74.94 153.66 73.19 142.1L95.69 138.77Q98.06 148.59 105.51 153.9Q112.95 159.2 122.46 159.2Q127.76 159.2 132.75 157.54Q137.74 155.88 140.95 152.63Q144.16 149.38 144.16 144.63Q144.16 142.89 143.64 141.27Q143.13 139.64 141.94 138.22Q140.75 136.79 138.57 135.52Q136.39 134.26 133.07 133.23L103.45 124.52Q100.12 123.56 95.73 121.82Q91.33 120.08 87.21 116.83Q83.09 113.59 80.36 108.24Q77.63 102.89 77.63 94.74Q77.63 83.25 83.41 75.65Q89.19 68.05 98.85 64.32Q108.52 60.6 120.24 60.68Q132.04 60.84 141.3 64.72Q150.57 68.6 156.83 76.01Q163.08 83.41 165.86 94.1L142.57 98.06Q141.3 92.52 137.9 88.72Q134.49 84.92 129.78 82.94Q125.07 80.96 119.92 80.8Q114.85 80.64 110.38 82.18Q105.9 83.73 103.09 86.66Q100.28 89.59 100.28 93.63Q100.28 97.35 102.58 99.69Q104.87 102.02 108.36 103.45Q111.84 104.87 115.49 105.82L135.29 111.21Q139.72 112.4 145.11 114.34Q150.49 116.28 155.44 119.72Q160.39 123.17 163.6 128.79Q166.81 134.42 166.81 143.05Q166.81 152.24 162.97 159.09Q159.12 165.94 152.63 170.41Q146.14 174.89 137.94 177.1Q129.74 179.32 121.03 179.32Z'
const wave = (y) => `M-144,${y} q17.6,-5.34 35.2,0` + ' t35.2,0'.repeat(16) + ' V340 H-144 Z'

export default function Mark({ size = 30, className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const cut = `cut${id}`, s = `s${id}`
  return (
    <svg className={`mark ${className}`} width={size} height={size} viewBox="60 36 120 168" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={cut}>
          <rect x="-100" y="-100" width="212.3" height="440" />
          <rect x="127.7" y="-100" width="440" height="440" />
          <rect x="-100" y="-100" width="440" height="155.93" />
          <rect x="-100" y="184.07" width="440" height="440" />
        </clipPath>
        <clipPath id={s}><path d={S_PATH} /></clipPath>
      </defs>
      <g clipPath={`url(#${cut})`}>
        <g clipPath={`url(#${s})`}>
          <rect className="mark-ink" x="-100" y="-100" width="440" height="440" />
          <g className="mark-water">
            <path d={wave(116.8)} fill="#B8475F">
              <animateTransform attributeName="transform" type="translate" from="-70.4 0" to="0 0" dur="3.2s" repeatCount="indefinite" />
            </path>
            <path d={wave(122.14)} fill="#8F1E3C">
              <animateTransform attributeName="transform" type="translate" from="0 0" to="-70.4 0" dur="2.2s" repeatCount="indefinite" />
            </path>
          </g>
        </g>
      </g>
      <rect className="mark-ink" x="112.3" y="39.32" width="15.4" height="16.61" />
      <rect x="112.3" y="184.07" width="15.4" height="16.61" fill="#8F1E3C" />
    </svg>
  )
}
